# Well-Known Labels and Annotations

Nova automatically sets a bunch of labels and annotations, which can be used in SchedulePolicies etc.

## Labels

### Cluster Custom Resource labels

Cluster labels can be used in SchedulePolicy spec.clusterSelector to select a subset of all clusters.

- `nova.elotl.co/cluster.provider` Cluster cloud provider, like `aws`, `gce`, etc. Nova sets this label automatically.
- `nova.elotl.co/cluster.region` Cluster cloud region, like `us-east-1`, `us-central1`, etc.  Nova sets this label automatically.
- `nova.elotl.co/cluster.version` Cluster Kubernetes version, for example `v1.23.1`. Nova sets this label automatically.
- `nova.elotl.co/cluster.zone` Cluster cloud provider zone, like `us-east-1a` or `us-central1-c`. Nova sets this label automatically.

### ScheduleGroup Custom Resource labels

- `nova.elotl.co/matching-policy` Set by Nova on the ScheduleGroup CR. Value is a name of the SchedulePolicy which is managing this ScheduleGroup.


### On other objects

- `nova.elotl.co/backpropagated` Set on object not directly scheduled by Nova, but owned by object scheduled by Nova (e.g. on Pods owned by Replicaset scheduled by Nova).
- `nova.elotl.co/backpropagated.origin` Set on object not directly scheduled by Nova, but owned by object scheduled by Nova (e.g. on Pods owned by Replicaset scheduled by Nova). Label value is Cluster name.
- `nova.elotl.co/target-cluster` Set by Nova on scheduled object. This is used to help user verify to which cluster Nova scheduled a given object.

## Annotations

- `nova.elotl.co/cluster` Setting this on any Kubernetes object will make Nova to schedule this object to the cluster which name equals to this annotation value. 
- `nova.elotl.co/cluster.original-name` Set by Nova on a special namespace where Schedule objects reside. For cluster `my-cluster`, Nova will create namespace `elotl-cluster-<hash>` and will set `my-cluster` as a value of this annotation.
