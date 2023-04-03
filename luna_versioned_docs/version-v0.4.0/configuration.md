---
title: Luna Configuration 
sidebar_position: 3
sidebar_label: Configure
description: Configure Elotl Luna autoscaler
---
# Luna Configuration 

## Labels, Annotations, and Exclusions

### Labels

In order for Luna Manager to manage the pods scheduling, the following label must be applied:

```
metadata:
  labels:
    elotl-luna: "true"
```

### Instance family exclusion(s)

It’s possible to instruct Luna to avoid starting a given instance family node for a given workload. Luna will look for a following annotation in the pod:

```
metadata:
  annotations:
    node.elotl.co/instance-family-exclusions: "t3,t3a"
```

This will prevent Luna from starting any t3.* or t3a.* instance type for this pod.

### Instance family inclusion(s)

It’s also possible to instruct Luna to only use specific nodes from a given instance family for a given workload. Luna will look for a following annotation in the pod:

```
metadata:
  annotations:
    node.elotl.co/instance-family-inclusions: "c6g,c6gd,c6gn,g5g"
```

This will restrict Luna to using choosing from the following c6g.*,c6gd.*,c6gn.*,g5g.* instance types for this pod.

**_NOTE:_**  Pods with either of these annotations will be bin-selected, regardless of the pod’s resource requirements.

### GPU SKU annotation

It’s possible to instruct Luna to start an instance with a specific graphic card.
```
metadata:
  annotations:
    node.elotl.co/instance-gpu-skus: “v100”
```

This will start a node with a V100 GPU card.

**_NOTE:_**  Each pod with this annotation will be bin-selected, regardless of the pod’s resource requirements.

## Additional Helm Values

In most cases these do not need to be changed.

| Key              | Default Value   | Description                                                                                                                                                    |
|------------------|-----------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------|
| labels           | elotl-luna=true | labels is a list of comma separated key value pairs: key1=value1\,key2=value2pods with any of the labels will be considered by Luna                            |
| threshold.cpu    | 2.0             | threshold.cpu and threshold.memory specify thresholds for bin-selection (pod with resource request below threshold values will be co-located on bin-packed nodes)                  |
| threshold.memory | 2Gi             | threshold.cpu and threshold.memory specify thresholds for bin-selection (pod with resource request below threshold values will be co-located on bin-packed nodes)                  |
| clusterGPULimit  | 10              | clusterGPULimit is an integer that specifies the GPU limit of the cluster if gpu count in the cluster reaches this number, luna will stop scaling up GPU nodes |

These keys and values are passed to the deploy script as the follows:

```
./deploy.sh <cluster-name> <cluster-region> \
--set threshold.cpu=2.0 \
--set threshold.memory=2Gi \
--set labels="key=value"
```

## Bin-packing configuration

A pod will be marked for bin-packing by Luna if its specified requested
resources are lower than the configured thresholds.

There are 2 thresholds for bin-packing: `cpuThreshold` and `memoryThreshold`,
if a pod’s requirements are lower than both of these thresholds it will
be bin-packed with other pods on a dedicated node.

### Node configuration

The bin-packing node’s configuration is done via the `binPacking` mapping:

```
binPacking:
    vcpu: "7.2"
    memory: "13G"
    podCount: 40,
    typeRegexp: "t3a\..*",
```

`vcpu` and `memory` allows you to configure the node’s requirements. You
want to set these a bit lower than the type of nodes you are targetting,
because of the kubelet and kube-proxy overhead. For example if you would
like to have a 8 VCPU node with 32 GB of memory, set `vcpu` to "7.5" and
`memory` to "31G".

If a pod’s requirements are too much for bin-packing nodes, an oversized
node will be provisioned to handle this pod. For example if configured
bin-packing typically have 1 VCPU, and a bin-packed pod needs 1.5 VCPU,
a node with 1.5 VCPU will be provisioned by Luna to accomodate this pod.
