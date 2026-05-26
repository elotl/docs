---
title: Supported API Resources
sidebar_label: Supported API Resources
description: 'Kubernetes API Resources Supported by Nova'
---
# Supported API Resources

Nova supports scheduling the following standard Kubernetes objects:

* configmaps
* namespaces
* persistentvolumeclaims
* pods
* secrets
* serviceaccounts
* services
* daemonsets
* deployments
* replicasets
* statefulsets
* horizontalpodautoscalers
* cronjobs
* jobs
* ingressclasses
* ingresses
* networkpolicies
* clusterrolebindings
* clusterroles
* rolebindings
* roles
* mutatingwebhookconfigurations
* validatingwebhookconfigurations
* priorityclasses
* resourceclaimtemplates
* resourceclaims
* customresourcedefinitions

Note that Nova also supports scheduling custom resource objects defined by CRDs.  If a custom resource object uses compute resources, Nova needs to be able to determine the object's resource requirements to perform efficient capacity-aware placement.  Nova currently recognizes the resource requirements for the following AI-related custom resource objects: NIMCaches, NIMServices, RayClusters, RayServices, and RayJobs.
