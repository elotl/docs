---
title: Luna GKE Testing Examples
sidebar_label: GKE Examples
description: Google Kubernetes Engine for Elotl Luna
---
# Luna GKE Testing Examples

A few very basic text examples can be used to validate the functionally and operation of Luna.

## ML Use-Cases /w NVIDIA gpu

Please check if NVIDIA t4 GPU is supported in your cluster zone:
  
```
  $ gcloud compute accelerator-types list --filter="zone:( $COMPUTE_REGION )" | grep t4
```

By default, Luna will autoscale pods with the label elotl-luna=true. Please kubectl -f apply the following yaml; 
you should be able to see the pod run and complete on a n1 instance (which has nvidia t4 GPU).

After the pod has completed, the node should automatically be terminated.

```
apiVersion: v1
kind: Pod
metadata:
  name: gpu-test
  annotations:
    node.elotl.co/instance-gpu-skus: "t4"
  labels:
    elotl-luna: "true"
spec:
  restartPolicy: OnFailure
  containers:
    - name: cuda-vector-add
      image: "k8s.gcr.io/cuda-vector-add:v0.1"
      resources:
        limits:
          nvidia.com/gpu: 1
```

## General Testing (non-ML)

Luna will try to fit multiple smaller pods on a newly deployed node or in the case of a larger pod, will dedicate the pod to a new node as happens with the bin-selection packingMode.

One can do some simple testing with different size busybox or other pods. The below yamls can be used and the number of pods can be scaled to see how Luna dynamically reacts.

**Small busybox deployment**
Several busybox pods will be co-located within a single node
```
apiVersion: apps/v1
kind: Deployment
metadata:
  name: busybox
spec:
  replicas: 6
  selector:
    matchLabels:
      app: busybox
  template:
    metadata:
      labels:
        app: busybox
        elotl-luna: "true"
    spec:
      containers:
        - name: busybox
          image: busybox
          resources:
            requests:
              cpu: 200m
              memory: 128Mi
            limits:
              cpu: 300m
              memory: 256Mi
          command:
            - sleep
            - "3600"
```

**Larger busybox deployment**
A single busybox pod will hit the threshold for bin-selection and be located on it's own node
```
apiVersion: apps/v1
kind: Deployment
metadata:
  name: busybox-large
spec:
  replicas: 1
  selector:
    matchLabels:
      app: busybox-large
  template:
    metadata:
      labels:
        app: busybox-large
        elotl-luna: "true"
    spec:
      containers:
        - name: busybox-large
          image: busybox
          resources:
            requests:
              cpu: 4
              memory: 256Mi
            limits:
              cpu: 6
              memory: 512Mi
          command:
            - sleep
            - "3600"
```
