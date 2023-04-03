---
title: Elastic Kubernetes Service (EKS) Installation
sidebar_label: EKS
description: Install EKS for Elotl
---
# Elastic Kubernetes Service (EKS) Installation

## Prerequisites

0. [aws cli][0]
1. [kubectl][1] with correct context selected: pointing to the cluster you want
   to deploy Luna on.
2. [helm](https://helm.sh/docs/intro/install/): the package manager for
   Kubernetes
3. [eksctl](https://github.com/weaveworks/eksctl#installation) >= 0.104.0: to
   manage the EKS OpenID connect provider.
4. An existing EKS cluster. If you don't have one, you can create a new one
   with [eksctl](https://eksctl.io/):
   `eksctl --region=... create cluster --name=...`

[0]: https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html
[1]: https://kubernetes.io/docs/tasks/tools/#kubectl

## Step 1(optional): Install Nvidia gpu driver for gpu workload

    $ kubectl apply -f https://raw.githubusercontent.com/NVIDIA/k8s-device-plugin/v0.12.0/nvidia-device-plugin.yml

## Step 2: Deploy Luna
Luna needs cert-manager running in the cluster. Deploy script tries to detect cert-manager in the cluster and installs cert-manager to cert-manager namespace otherwise

    $ ./deploy.sh <eks-cluster-name> <aws-region> <additional-helm-values(optional)>

## Step 3: Verify Luna

    $ kubectl get all -n elotl
```
NAME                                READY   STATUS    RESTARTS   AGE
pod/luna-manager-5d8578565d-86jwc   1/1     Running   0          56s
pod/luna-webhook-58b7b5dcfb-dwpcb   1/1     Running   0          56s
pod/luna-webhook-58b7b5dcfb-xmlds   1/1     Running   0          56s

NAME                   TYPE        CLUSTER-IP       EXTERNAL-IP   PORT(S)    AGE
service/luna-webhook   ClusterIP   x.x.x.x          <none>        8443/TCP   57s

NAME                           READY   UP-TO-DATE   AVAILABLE   AGE
deployment.apps/luna-manager   1/1     1            1           57s
deployment.apps/luna-webhook   2/2     2            2           57s

NAME                                      DESIRED   CURRENT   READY   AGE
replicaset.apps/luna-manager-5d8578565d   1         1         1       57s
replicaset.apps/luna-webhook-58b7b5dcfb   2         2         2       57s
```

## Step 4: Testing

Follow our [tutorial](../Tutorials/eks-poc-testing.md) to understand value provided by Luna.

## Step 5: Verify test pod launch and dynamic worker node addition/removal (while testing)

    $ kubectl get pods --selector=elotl-luna=true -o wide -w
    $ kubectl get nodes -w

## Cleanup

    $ helm uninstall elotl-luna --namespace=elotl
    $ kubectl delete namespace elotl
