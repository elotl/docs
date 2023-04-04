---
title: 'Luna: a Cluster Autoscaler'
sidebar_position: 1
sidebar_label: Introduction
description: 'Introduction to Elotl Luna: a Cluster Autoscaler'
---
# Luna: a Cluster Autoscaler

Luna is an intelligent autoscaler of Kubernetes cluster in clouds (EKS/GKE/OKE) that will provision and cleanup Kubernetes nodes as needed.

## Benefits

Luna helps you to:

- Simplify cluster operations (no need to create/maintain cluster autoscaling knobs)

- Empower DevOps to focus on building their core business (quicker go-to-market)

- Prevent wasted spend

## Supported cloud providers

- GCP (GKE)

- AWS (EKS)

- Azure (AKS)<sup>1</sup>

- Oracle (OKE)<sup>1</sup>

(1) Beta

## How Luna works

Luna watches workloads (pods) and based on their resource needs, will automatically provision compute for those workloads. Depending on the resource needs, Luna will allocate one or more nodes. In the case of pods with lower resource needs, bin-packing will be chosen where compute is allocated for multiple pods. For larger pods, bin-selection will be chosen, in this case, the right size node will be allocated for each pod. For other use-cases such as workloads with GPU requirements, bin-selection is used. As pods terminate and compute can be reclaimed, Luna will automatically clean up and remove unneeded nodes for which it is managing.

Luna chooses the most economical available node type that satisfies the bin-packing or bin-selection resource requirements.  By default, Luna chooses x86_64 nodes.  If the option includeArmInstance is enabled, Luna will also consider ARM64 nodes; in this case, the workloads to be placed by Luna must use multi-architecture images that include both x86_64 and ARM64.

### bin-packing

In this mode, Luna tries to bin-pack each pod taken into consideration on bigger nodes. Each pod will get a fixed nodeSelector: node.elotl.co/destination=bin-packing and will be scheduled on one of bigger nodes that luna starts with this label set.

### bin-selection

In this mode, each pod taken into consideration will get a nodeSelector with value for a new node, right-sized based on the pod's resource request.

:::info
**_For finding the best node, the following method is used:_**

Luna will take a list of all instance types, then that list will be narrowed down to the ones that can handle resource request. Then, Luna sorts them based on on-demand pricing (cheapest first) and Luna picks the first one (the cheapest).
:::

As compared to bin-packing, node scale down with bin-selection is more aggressive

The below diagram illustrates both bin-packing and bin-selection.

![Luna modes](assets/luna_diagram.png)

### Pods considered by Luna

By default, Luna provisions compute for pods marked with specific labels(set by the labels parameter) with the following exceptions:

1. Daemonset pods are not considered.
2. Pods in kube-system namespace are not considered.
3. Pods with preferred scheduling terms (pod.Spec.Affinity or pod.Spec.NodeSelector) are not considered.
4. Pods with bounded Persistent Volume Claims (PVC) are not considered, unless the placeBoundPVC parameter is set to true.

If a non-daemonset pod is not being considered by Luna, it won't be placed in Luna-allocated nodes.
