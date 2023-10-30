---
sidebar_position: 3
description: Policy-based Scheduling with Elotl Nova
---
# Policy-based Scheduling

## Overview

Nova currently supports three ways to schedule a workload - annotation-based scheduling, policy based scheduling, and smart scheduling based on resource availability

### Policy Based Scheduling Testing Example

Policy based scheduling is done via scheduling is through Nova's SchedulePolicy CRD. A schedule policy contains one or more resource selectors, and a placement to tell how the scheduling should happen for matching resources.

Both workload clusters are connected to the Nova Control Plane. We will use the names of those clusters in the SchedulePolicy.
You can check how your clusters are named in the Nova Control Plane:
```shell
kubectl --context=nova get clusters
```

```shell
NAME                    K8S-VERSION   K8S-CLUSTER   REGION   ZONE   READY   IDLE   STANDBY
my-workload-cluster-1   1.22          workload-1                    True    True   False
my-workload-cluster-2   1.22          workload-2                    True    True   False
```

Manifests used in this tutorial can be found in examples directory in [try-nova repository](https://github.com/elotl/try-nova/tree/main/examples). If you installed Nova from release tarball, you should have those manifests already.

1. Open `examples/sample-policy/policy.yaml` in text editor and edit line:
```yaml
  clusterSelector:
    matchLabels:
      kubernetes.io/metadata.name: my-workload-cluster-1 # change it to the name of one of your workload clusters
```
2. `kubectl --context=nova apply -f examples/sample-policy/policy.yaml`. This policy is saying, for any objects with label `app: redis` or `app: guestbook`, schedule them to cluster `my-workload-cluster-1` (in your case, workload cluster name will be likely different).
3. `kubectl --context=nova apply -f examples/sample-policy/guestbook-all-in-one.yaml -n guestbook`. This schedules the guestbook stateless application into `my-workload-cluster-1`.
4. `kubectl --context=nova get all -n guestbook`. You should be able to see something like the following:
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

The external-ip of the frontend service should lead you to the main page of the guestbook application.

### Workload migration

Now let's say your `my-workload-cluster-1` will go through some maintenance and you want to migrate your guestbook application to `my-workload-cluster-2`.
You can achieve this by editing the schedulePolicy:

1. `kubectl --context=nova edit schedulepolicy app-guestbook -n guestbook`. Update `my-workload-cluster-1` to `my-workload-cluster-2`.
2. You should be able to see your workload deleted from `my-workload-cluster-1` and recreated in`my-workload-cluster-2`.

### Cleanup
Delete guestbook workloads:
```shell
kubectl --context=nova delete -f examples/sample-policy-guestbook-all-in-one.yaml -n guestbook
```

and then delete schedule policy:
```shell
kubectl --context=nova delete -f examples/sample-policy/policy.yaml
```