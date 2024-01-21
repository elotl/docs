# Percona PostgreSQL Operator Disaster Recovery

## Prerequisites

* kubectl
* Nova Control Plane installed with 3 workload clusters connected

## Setting Up S3 Access for Backups
Our first step involves setting up an S3 bucket for backups. Follow these commands to create a bucket and configure access:

1. Create S3 bucket

```sh
aws s3api create-bucket \
    --bucket nova-postgresql-backup \
    --region eu-west-2 \
    --create-bucket-configuration LocationConstraint=eu-west-2
```

2. Create IAM Policy:

```sh
aws iam create-policy \
    --policy-name read-write-list-s3-nova-postgresql-backup \
    --policy-document file://s3-policy.json
```

3. List Policies to Verify:

```sh
aws iam list-policies --query 'Policies[?PolicyName==`read-write-list-s3-nova-postgresql-backup`].Arn' --output text
```

4. Create User and Attach Policy:


```sh
aws iam create-user --no-cli-pager --user-name s3-backup-service-account

aws iam attach-user-policy \
    --policy-arn arn:aws:iam::689494258501:policy/read-write-list-s3-nova-postgresql-backup \
    --user-name s3-backup-service-account

aws iam create-access-key --user-name s3-backup-service-account
```

Before installing percona clusters drop S3 bucket or use different repo in `cluster_1_cr.yaml`, `cluster_2_cr.yaml` and `s3-access-secret.yaml` before encoding.

```sh
{
    "AccessKey": {
        "UserName": "s3-maciek-service-account",
        "AccessKeyId": "AKIA2BCIPONCQ5GCXFUB",
        "Status": "Active",
        "SecretAccessKey": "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",
        "CreateDate": "2023-12-13T13:59:34+00:00"
    }
}
```

Note down the AccessKeyId and SecretAccessKey values and substitute in `s3-access-template.conf`


```sh
base64 -i template_s3_bucket_access_key_secret.txt
```

Place output in `s3-access-secret.yaml`

## Installing Percona PostgreSQL Operator

Now let's install the Percona PostgreSQL Operator and set up the clusters:

1. Create Schedule Policies:

```sh { name=install-percona-operator-in-nova cwd=../../../try-nova-public-dir category=step-1 }
kubectl --context nova create -f examples/percona-disaster-recovery/schedule-policies.yaml
```

2. Clone Percona PostgreSQL Repository:

```sh { name=clone-psql-repository cwd=../../../try-nova-public-dir category=step-1 }
REPO_DIR="percona-postgresql-operator"
REPO_URL="https://github.com/percona/percona-postgresql-operator"
REPO_BRANCH="v2.1.0"

if [ -d "$REPO_DIR" ]; then
    rm -rf $REPO_DIR
fi

git clone -b $REPO_BRANCH $REPO_URL
```

After that we'll proceed with installing Percona PostgreSQL Operator

```sh { name=install-psql-cluster-1 cwd=../../../try-nova-public-dir category=step-1 }
echo "Creating operator namespace"
kubectl --context nova create ns psql-operator --dry-run=client -o yaml | yq e ".metadata.labels.psql-cluster = \"all\"" | kubectl --context nova apply -f -

echo "Installing operator to cluster all"
cat percona-postgresql-operator/deploy/bundle.yaml | python3 add_labels.py namespace psql-cluster all | python3 add_labels.py cluster psql-cluster all | kubectl --context nova create -f -

# echo "Settting up s3 access"
cat examples/percona-disaster-recovery/s3-access-secret.yaml | python3 add_labels.py namespace psql-cluster all | kubectl --context nova create -f -
```

and 2 PostgreSQL clusters

```sh { name=install-psql-cluster-1 cwd=../../../try-nova-public-dir category=step-1 }
cat examples/percona-disaster-recovery/cluster_1_cr.yaml | python3 add_labels.py namespace psql-cluster cluster-1 | kubectl --context nova create -f -
```

```sh { name=install-psql-cluster-2 cwd=../../../try-nova-public-dir category=step-1 }
cat examples/percona-disaster-recovery/cluster_2_cr.yaml | python3 add_labels.py namespace psql-cluster cluster-2 | kubectl --context nova create -f -
```

Now we'll setup some loadbalancer in front of our databases - for our example we'll use HAProxy. We'll need address of our active PostgreSQL cluster. To get it, you can run

```sh
kubectl get perconapgcluster
```

Then substitute address for server db1 in HAProxy config:

```ini
defaults
  mode tcp
  timeout connect 5000ms
  timeout client 50000ms
  timeout server 50000ms

frontend fe_main
  bind *:5432
  default_backend be_db_1

backend be_db_1
  server db1 <address>:<port> check
```

Save this config as `haproxy.cfg` file and run following command to create ConfigMap.

```sh { name=create-haproxy-config cwd=../../../try-nova-public-dir category=step-1 }
kubectl --context nova create configmap haproxy-config --from-file=haproxy.cfg=examples/percona-disaster-recovery/haproxy.cfg --dry-run=client -o yaml | python3 add_labels.py namespace psql-cluster cluster-3 | kubectl --context nova apply -f -
```

And then apply actual HAProxy deployment and service

```sh { name=install-haproxy cwd=../../../try-nova-public-dir category=step-1 }
kubectl --context nova create -f examples/percona-disaster-recovery/haproxy.yaml
```

Once this is done we can start setting up our RecoveryPlan.

```yaml
apiVersion: recovery.elotl.co/v1alpha1
kind: RecoveryPlan
metadata:
  name: psql-primary-failover-plan
spec:
  alertLabels:
    app: percona-postgresql-cluster-1
  steps:
    - type: patch
      patch:
        apiVersion: "pg.percona.com/v2beta1"
        resource: "perconapgclusters"
        namespace: "psql-operator"
        name: "cluster1"
        override:
          fieldPath: "spec.standby.enabled"
          value:
            raw: true
        patchType: "application/merge-patch+json"
    - type: patch
      patch:
        apiVersion: "pg.percona.com/v2beta1"
        resource: "perconapgclusters"
        namespace: "psql-operator"
        name: "cluster2"
        override:
          fieldPath: "spec.standby.enabled"
          value:
            raw: false
        patchType: "application/merge-patch+json"
    - type: readField
      readField:
        apiVersion: "pg.percona.com/v2beta1"
        resource: "perconapgclusters"
        namespace: "psql-operator"
        name: "cluster2"
        fieldPath: "status.host"
        outputKey: "Cluster2IP"
    - type: patch
      patch:
        apiVersion: "v1"
        resource: "configmaps"
        namespace: "psql-operator"
        name: "haproxy-config"
        override:
          fieldPath: "data"
          value:
            raw: {"haproxy.cfg": "defaults\n    mode tcp\n    timeout connect 5000ms\n    timeout client 50000ms\n    timeout server 50000ms\n\nfrontend fe_main\n    bind *:5432\n    default_backend be_db_2\n\nbackend be_db_2\n    server db2 {{ .Values.Cluster2IP }}:5432 check"}
        patchType: "application/merge-patch+json"

```

Let's run:

```sh { name=create-recovery-plan cwd=../../../try-nova-public-dir category=step-1 }
kubectl --context nova create -f examples/percona-disaster-recovery/recovery-plan.yaml
```

```sh { name=create-received-alert cwd=../../../try-nova-public-dir category=step-1 }
kubectl --context nova create -f examples/percona-disaster-recovery/received-alert.yaml
```
