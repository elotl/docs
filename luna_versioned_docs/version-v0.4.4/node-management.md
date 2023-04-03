---
title: Luna Node Management
sidebar_label: Node Management
sidebar_position: 3
description: Managing Elotl Luna nodes
---
# Luna Node Management

## Luna Node Management

Luna does not manage all nodes in your cluster: there is a subset of nodes in the cluster needed before deploying Luna (so it can run somewhere). A minimum of one non-managed Luna node is needed in a cluster that can be used to deploy Luna to.

**_NOTE:_**  Luna will only scale down nodes which are started and managed by Luna.

Luna is only interested in the nodes label with:

```yaml
"node.elotl.co/managed-by": "<luna-release-name>"
```

```yaml
"node.elotl.co/created-by": "<luna-release-name>"
```

Luna adds these labels to all nodes which it starts.
