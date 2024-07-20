---
sidebar_position: 3
description: Policy-based Scheduling with Elotl Nova
---
# Policy-based Scheduling

## Overview

Nova currently supports two ways to schedule a workload - annotation-based scheduling and policy-based scheduling. Under policy-based scheduling, Nova provides capacity-based scheduling policies (or resource-aware scheduling) and spread scheduling policies.

### Policy Based Scheduling Testing Example

Policy-based scheduling is done via Nova's `SchedulePolicy` Custom Resource. A schedule policy contains one or more resource selectors, and a placement to tell how the scheduling should happen for matching resources.

We will first export these environment variables so that subsequent steps in this tutorial can be easily followed.

```sh { name=init_variables category=ignore }
export NOVA_NAMESPACE=elotl
export NOVA_CONTROLPLANE_CONTEXT=nova
export NOVA_WORKLOAD_CLUSTER_1=wlc-1
export NOVA_WORKLOAD_CLUSTER_2=wlc-2
```

Export these additional environment variable values if you installed Nova using the tarball.

```sh { name=init_variables category=ignore }
export K8S_HOSTING_CLUSTER_CONTEXT=k8s-cluster-hosting-cp
export NOVA_WORKLOAD_CLUSTER_1=wlc-1
export NOVA_WORKLOAD_CLUSTER_2=wlc-2
```
 
Alternatively export these environment variables if you installed Nova using setup scripts provided in the [try-nova repository](https://github.com/elotl/try-nova).

```sh { name=init_variables category=ignore }
export K8S_HOSTING_CLUSTER_CONTEXT=kind-hosting-cluster
export K8S_CLUSTER_CONTEXT_1=kind-wlc-1
export K8S_CLUSTER_CONTEXT_2=kind-wlc-2
```

Both workload clusters are connected to the Nova Control Plane. We will use the names of those clusters in the SchedulePolicy.
You can check how your clusters are named in the Nova Control Plane:
```shell { category=step-1 name=nova-get-clusters }
kubectl --context=${NOVA_CONTROLPLANE_CONTEXT} get clusters
```

```sh { category=output }
NAME    K8S-VERSION   K8S-CLUSTER   REGION   ZONE   READY   IDLE   STANDBY
wlc-1   1.28          wlc-1                         True    True   False
wlc-2   1.28          wlc-2                         True    True   False
```

Manifests used in this tutorial can be found in examples directory in [try-nova repository](https://github.com/elotl/try-nova/tree/main/examples). If you installed Nova from release tarball, you should have those manifests already.

1. Open `examples/sample-policy/policy.yaml` in text editor and edit line:
```yaml
  clusterSelector:
    matchLabels:
      kubernetes.io/metadata.name: ${NOVA_WORKLOAD_CLUSTER_1} # change it to the name of one of your workload clusters
```
2. Create a policy that will schedule any object with label `app: redis` or `app: guestbook`, schedule them to cluster `${NOVA_WORKLOAD_CLUSTER_1}` (in your case, workload cluster name will be likely different).

```sh { category=step-1 cwd=../../../try-nova-public-dir name=create-schedule-policy }
envsubst < "examples/sample-policy/policy.yaml" > "./policy.yaml"
kubectl --context=${NOVA_CONTROLPLANE_CONTEXT} apply -f ./policy.yaml
```

3. This schedules the guestbook stateless application into `${NOVA_WORKLOAD_CLUSTER_1}`.

```sh {category=step-1 cwd=../../../try-nova-public-dir name=create-guestbook-app waitAfter=10s }
kubectl --context=${NOVA_CONTROLPLANE_CONTEXT} apply -f examples/sample-policy/guestbook-all-in-one.yaml -n guestbook
```

4. `kubectl --context=${NOVA_CONTROLPLANE_CONTEXT} get all -n guestbook`. You should be able to see something like the following:
    ```
    NAME                     TYPE           CLUSTER-IP     EXTERNAL-IP    PORT(S)        AGE
    service/frontend         LoadBalancer   10.96.25.97    35.223.90.60   80:31528/TCP   82s
    service/redis-follower   ClusterIP      10.96.251.47   <none>         6379/TCP       83s
    service/redis-leader     ClusterIP      10.96.27.169   <none>         6379/TCP       83s

    NAME                             READY   UP-TO-DATE   AVAILABLE   AGE
    deployment.apps/frontend         3/3     3            3           83s
    deployment.apps/redis-follower   2/2     2            2           83s
    deployment.apps/redis-leader     1/1     1            1           83s
    ```

It may take a while until service `frontend` will get external-ip allocated. You can use `kubectl wait` to wait for:
Deployment `frontend` being available:
```sh { category=step-1 name=wait-for-frontend-being-available }
kubectl --context=${NOVA_CONTROLPLANE_CONTEXT} wait --for=condition=available -n guestbook deployment frontend --timeout=240s
```

Deployment redis-leader being available:
```sh { category=step-1 name=wait-for-redis-leader-being-available }
kubectl --context=${NOVA_CONTROLPLANE_CONTEXT} wait --for=condition=available -n guestbook deployment redis-leader --timeout=240s
```

Deployment redis-follower being available:
```sh { category=step-1 name=wait-for-redis-follower-being-available }
kubectl --context=${NOVA_CONTROLPLANE_CONTEXT} wait --for=condition=available -n guestbook deployment redis-follower --timeout=240s
```

External IP of the `frontend` service LoadBalancer being accessible:
```sh { category=step-1 name=wait-for-frontend-external-ip }
kubectl wait -n guestbook service/frontend --for=jsonpath='{.status.loadBalancer.ingress[0].ip}' --timeout=240s
```

The external-ip of the frontend service should lead you to the main page of the guestbook application.

### Workload migration

Now let's say your `${NOVA_WORKLOAD_CLUSTER_1}` will go through some maintenance and you want to migrate your guestbook application to `${NOVA_WORKLOAD_CLUSTER_2}`.
You can achieve this by editing the schedulePolicy:

1. Open `examples/sample-policy/policy_updated.yaml` in text editor and edit line:
```yaml
  clusterSelector:
     matchLabels:
        kubernetes.io/metadata.name: ${NOVA_WORKLOAD_CLUSTER_2} # change it to the name of one of your workload clusters
```
Update `${NOVA_WORKLOAD_CLUSTER_1}` to `${NOVA_WORKLOAD_CLUSTER_2}` (in your case, workload cluster name will be likely different).
Then, apply edited policy to the Nova Control Plane:
```sh { category=step-1 cwd=../../../try-nova-public-dir waitAfter=10s }
envsubst < "examples/sample-policy/policy_updated.yaml" > "./policy_updated.yaml"
kubectl --context=${NOVA_CONTROLPLANE_CONTEXT} apply -f ./policy_updated.yaml
```
2. You should be able to see your workload deleted from `${NOVA_WORKLOAD_CLUSTER_1}` and recreated in `${NOVA_WORKLOAD_CLUSTER_2}`.

### Cleanup
Delete guestbook workloads:
```sh { category=cleanup cwd=../../../try-nova-public-dir waitAfter=20s }
kubectl --context=${NOVA_CONTROLPLANE_CONTEXT} delete -f examples/sample-policy/guestbook-all-in-one.yaml -n guestbook
```

and then delete schedule policy:
```sh { category=cleanup cwd=../../../try-nova-public-dir }
kubectl --context=${NOVA_CONTROLPLANE_CONTEXT} delete -f ./policy.yaml
rm -f ./policy.yaml
rm -f ./policy_updated.yaml
```
