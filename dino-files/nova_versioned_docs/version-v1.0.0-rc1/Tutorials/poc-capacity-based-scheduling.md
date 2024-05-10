---
sidebar_position: 2
description: Capacity-based Scheduling with Elotl Nova
---
# Capacity-based Scheduling 

```sh { name=init_variables category=ignore }
export NOVA_NAMESPACE=elotl
export NOVA_CONTROLPLANE_CONTEXT=nova
export K8S_CLUSTER_CONTEXT_1=k8s-cluster-1
export K8S_CLUSTER_CONTEXT_2=k8s-cluster-2
export K8S_HOSTING_CLUSTER_CONTEXT=k8s-cluster-hosting-cp
export NOVA_WORKLOAD_CLUSTER_1=wlc-1
export NOVA_WORKLOAD_CLUSTER_2=wlc-2
```

## Overview

Using the policy-based scheduling mechanism, Nova provides for the capability to schedule a workload based on resource availability in a workload cluster.
This means that a single Kubernetes resource or a group of Kubernetes resources will be placed on a target cluster that has sufficient capacity to host it.

### Group Scheduling Based on Resource Availability Testing Example

In this example we will see how Nova groups k8s objects into a ScheduleGroup and finds a workload cluster for the whole group.
Let's say you have a group of microservices, which combine into an application. 
We will try to create two versions of the same application: microservices labeled `color: blue` and the same set of microservices labeled `color: green`.
By adding `.groupBy.labelKey` to the SchedulePolicy spec, Nova will create two ScheduleGroups: one with all objects with `color: blue` and another one with `color: green` label.
```yaml { category=output }
apiVersion: policy.elotl.co/v1alpha1
kind: SchedulePolicy
metadata:
   ...
spec:
  groupBy:
    labelKey: color
  ...
```
Each group will be considered separately by Nova, and it is guaranteed that all objects in the group will run in the same workload cluster.
In this tutorial, we will let Nova figure out which workload cluster has enough resources to host each group. This can be done by not setting `.spec.clusterSelector`.
We will use [GCP Microservice Demo App](https://github.com/GoogleCloudPlatform/microservices-demo) which includes 10 different microservices.
Total resources requested in this app is 1570 millicores of CPU and 1368 Mi of memory.
Manifests used in this tutorial can be found in examples directory in [try-nova repository](https://github.com/elotl/try-nova/tree/main/examples). If you installed Nova from release tarball, you should have those manifests already.

In this tutorial we assume that your Nova Control Plane kube config context is named nova. To follow this tutorial, either replace "--context=${NOVA_CONTROLPLANE_CONTEXT}" in each command with your Nova Control Plane kube context name, or rename this context, using following command:

```shell { category=output }
kubectl config rename-context [yourname] nova
```

Let's start with checking the status of workload cluster connected to the Nova Control Plane:
```shell { category=input name=show-clusters }
kubectl --context=${NOVA_CONTROLPLANE_CONTEXT} get clusters
```

alternatively, you can look up available resources in cluster nodes, using our CLI:

```shell { category=input name=show-clusters-novacli }
kubectl nova --context=${NOVA_CONTROLPLANE_CONTEXT} get clusters
```

```shell { category=output }
NAME                    K8S-VERSION   K8S-CLUSTER   REGION   ZONE   READY   IDLE   STANDBY
my-workload-cluster-1   1.22          workload-1                    True    True   False
my-workload-cluster-2   1.22          workload-2                    True    True   False
```

and then create a namespace that we will use:

***NOTE***: If your workload clusters are not named `${NOVA_WORKLOAD_CLUSTER_1}` & `${NOVA_WORKLOAD_CLUSTER_2}` please open `examples/sample-group-scheduling/nginx-group-demo-ns.yaml`
in the text editor and edit them accordingly to the instructions in the files.

1. Create the namespace used in this example.
```shell { category=input cwd=../../../try-nova-public-dir name=create-namespace }
envsubst < "examples/sample-group-scheduling/nginx-group-demo-ns.yaml" > "./nginx-group-demo-ns.yaml"
kubectl --context=${NOVA_CONTROLPLANE_CONTEXT} apply -f ./nginx-group-demo-ns.yaml
rm -f ./nginx-group-demo-ns.yaml
```
2. This policy is scheduling all objects with label `microServicesDemo: "yes"`, and grouping them based on the *value of the "color" label* and scheduling the group to any cluster which has enough resources to run them.

```shell { category=input cwd=../../../try-nova-public-dir name=create-policy }
kubectl --context=${NOVA_CONTROLPLANE_CONTEXT} apply -f examples/sample-group-scheduling/policy.yaml
```

3. Now, let's create green and blue instances of our app:
```shell { category=input cwd=../../../try-nova-public-dir name=create-blue-app }
kubectl --context=${NOVA_CONTROLPLANE_CONTEXT} apply -f examples/sample-group-scheduling/blue-app.yaml -n nginx-group-demo
```
```shell { category=input cwd=../../../try-nova-public-dir name=create-green-app waitAfter=45s }
kubectl --context=${NOVA_CONTROLPLANE_CONTEXT} apply -f examples/sample-group-scheduling/green-app.yaml -n nginx-group-demo
```
4. Verifying whether the objects were assigned to the correct ScheduleGroup can be done by describing a corresponding Schedule object and looking at OwnerReferences. Schedule name for Deployment `blue-nginx-deployment` in `nginx-group-demo` namespace is: `deployment-nginx-group-demo-blue-nginx-deployment` (kind-namespace-name)
```shell { category=input name=describe-blue-deployment }
kubectl --context=${NOVA_CONTROLPLANE_CONTEXT} describe schedule deployment-nginx-group-demo-blue-nginx-deployment
```

```shell { category=output }
Name:         deployment-nginx-group-demo-blue-nginx-deployment
Namespace:    
Labels:       app.kubernetes.io/instance=blue
              app.kubernetes.io/managed-by=kubernetes
              app.kubernetes.io/name=nginx
              app.kubernetes.io/part-of=blue
              app.kubernetes.io/version=1.7.9
              color=blue
              nginxGroupScheduleDemo=yes
Annotations:  <none>
API Version:  policy.elotl.co/v1alpha1
Kind:         Schedule
Metadata:
  Creation Timestamp:  2024-05-01T18:43:46Z
  Finalizers:
    nova.elotl.co/wlc-2
  Generation:  3
  Owner References:
    API Version:           policy.elotl.co/v1alpha1
    Block Owner Deletion:  true
    Controller:            true
    Kind:                  ScheduleGroup
    Name:                  demo-policy-69894944
    UID:                   4c387e2e-2524-407f-a6e0-fa8c91ef243d
  Resource Version:        1731
  UID:                     5d687943-1542-4183-8a37-e559e8c455ce

```
5. You can check if two ScheduleGroups were created:
```shell { category=input name=get-schedulegroups }
kubectl --context=${NOVA_CONTROLPLANE_CONTEXT} get schedulegroups
```

```shell { category=output }
NAME                   AGE
demo-policy-1be06c9f   9m17s
demo-policy-69894944   6m15s
```
6. `novactl` CLI provides a bit more context about Schedule Groups:
```shell { category=input name=get-nova-schedulegroups }
kubectl nova --context=${NOVA_CONTROLPLANE_CONTEXT} get schedulegroups
```

```shell { category=output }
 NAME                 NOVA WORKLOAD CLUSTER(S)                NOVA POLICY NAME    
------------------  --------------------------------------  --------------------------------------
 demo-policy-1be06c9f  wlc-2                           demo-policy         
 demo-policy-69894944  wlc-2                           demo-policy         
------------------  --------------------------------------  --------------------------------------
```
7. From the output above, we can see which workload cluster is hosting each ScheduleGroup.
8. Now, imagine you need to increase resource request or replica count on one of the microservices in the second app. In the meantime, there was other activity in the cluster and after your update there won't be enough resources in the cluster to satisfy your update.
   You can simulate this scenario using `examples/sample-group-scheduling/hog-pod.yaml` manifest. You should edit it, so the hog-pod will take almost all resources in your cluster.
   Now, you can apply it to the same cluster where `demo-policy-69894944` schedule group was scheduled (`${NOVA_WORKLOAD_CLUSTER_2}` in my case).
```shell { category=input cwd=../../../try-nova-public-dir name=create-hog-pod }
envsubst < "examples/sample-group-scheduling/hog-pod.yaml" > "./hog-pod.yaml"
kubectl --context=${NOVA_CONTROLPLANE_CONTEXT} apply -f ./hog-pod.yaml
cluster_name=$(kubectl --context=${NOVA_CONTROLPLANE_CONTEXT} get deployment -n nginx-group-demo green-nginx-deployment -o jsonpath='{.metadata.labels.nova\.elotl\.co/target-cluster}'); kubectl annotate pods --context=${NOVA_CONTROLPLANE_CONTEXT} -n default hog-pod nova.elotl.co/cluster=$cluster_name --overwrite
```
9. Now let's increase replica count in green-app in the Nova control plane:
```shell { category=input name=scale-green-deployment waitAfter=15s }
kubectl --context=${NOVA_CONTROLPLANE_CONTEXT} scale deploy/green-nginx-deployment --replicas=3 -n nginx-group-demo
```
10. If there is enough resources to satisfy new schedule group requirements (existing resource request for 2 nginx + increased replica count of `green deployment`), watching schedule group will show you schedule group being rescheduled to another cluster:
```shell { category=input name=get-schedulegroups-nova }
kubectl nova --context=${NOVA_CONTROLPLANE_CONTEXT} get schedulegroups
```

```shell { category=output }
 NAME                 NOVA WORKLOAD CLUSTER(S)                NOVA POLICY NAME    
------------------  --------------------------------------  --------------------------------------
 demo-policy-1be06c9f  wlc-1                           demo-policy         
 demo-policy-69894944  wlc-2                           demo-policy         
------------------  --------------------------------------  --------------------------------------
```
11. We can wait for green app being available:
```shell { category=input name=wait-for-green-app-available }
kubectl --context=${NOVA_CONTROLPLANE_CONTEXT} wait --for='jsonpath={.status.conditions[?(@.type=="Available")].status}=True' deployment -n nginx-group-demo green-nginx-deployment --timeout=90s
```
12. To understand why the ScheduleGroup was rescheduled, we can use:
```shell { category=input name=describe-schedulegroups }
kubectl --context=${NOVA_CONTROLPLANE_CONTEXT} describe schedulegroups -l color=green
```
and look at the "Status.Conditions" section:
```shell { category=output }
Name:         demo-policy-1be06c9f
Namespace:    
Labels:       color=green
              nova.elotl.co/matching-policy=demo-policy
Annotations:  <none>
API Version:  policy.elotl.co/v1alpha1
Kind:         ScheduleGroup
Metadata:
  ...
Spec:
  Object Refs:
    Group:      
    Kind:       ServiceAccount
    Name:       green-serviceaccount
    Namespace:  nginx-group-demo
    Version:    v1
    Group:      apps
    Kind:       Deployment
    Name:       green-nginx-deployment
    Namespace:  nginx-group-demo
    Version:    v1
    Group:      
    Kind:       Service
    Name:       green-nginx-service
    Namespace:  nginx-group-demo
    Version:    v1
  Policy:
    Name:  demo-policy
Status:
  Conditions:
    Last Update Time:  2024-05-01T18:44:56Z
    Message:           ScheduleGroup will be scheduled to one of the clusters: wlc-1
    Reason:            TargetClustersAssigned
    Status:            True
    Type:              TargetClustersAssigned
    Last Update Time:  2024-05-01T18:44:39Z
    Message:           workload (apps/v1, Kind=Deployment) nginx-group-demo/green-nginx-deployment failed in cluster: wlc-2
    Reason:            wlc-2
    Status:            True
    Type:              ReschedulingProgressing
  Matching Clusters:
    Name:  wlc-1
Events:    <none>


```
13. You can verify that green app is running by listing deployment in Nova Control Plane:
```shell { category=input name=get-green-deployment }
kubectl --context=${NOVA_CONTROLPLANE_CONTEXT} get deployments -n nginx-group-demo -l color=green
```

```shell { category=output }
NAME                     READY   UP-TO-DATE   AVAILABLE   AGE
green-nginx-deployment   3/3     3            3           24m
```

14. To remove all objects created for this demo, remove `nginx-group-demo` namespace:
```shell { category=cleanup name=delete-namespace waitAfter=25s }
kubectl --context=${NOVA_CONTROLPLANE_CONTEXT} delete ns nginx-group-demo
```

```shell { category=cleanup name=delete-policy cwd=../../../try-nova-public-dir }
kubectl --context=${NOVA_CONTROLPLANE_CONTEXT} delete -f examples/sample-group-scheduling/policy.yaml
```

```shell { category=cleanup name=delete-hog-pod cwd=../../../try-nova-public-dir }
kubectl --context=${NOVA_CONTROLPLANE_CONTEXT} delete -f ./hog-pod.yaml
rm -f ./hog-pod.yaml
```
