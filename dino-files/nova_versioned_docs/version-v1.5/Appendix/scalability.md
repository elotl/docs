---
title: Scalability
sidebar_label: Scalability
description: 'Nova Control Plane Scalability Tests'
---
# Scalability

To demonstrate Nova Control Plane's scalability, we perform stress tests measuring the Control Plane's (API Server, etcd, Scheduler, Controller Manager) resource usage across varying fleet sizes.

## Test Environment
* **Infrastructure:** Nova control plane deployed on a dedicated Kubernetes hosting cluster. The hosting cluster provides the API server, etcd, scheduler, and controller manager components that are monitored during the tests.
* **Workload Clusters:** Simulated using `vclusters` on a dedicated worker node on a separate cluster. This approach allows us to scale the number of virtual clusters without requiring physical cluster infrastructure for each test scenario.
* **Workload:** [Retail Store Application](https://github.com/selvik/retail-store) (Microservices) distributed via Nova **Spread Duplicate Policy**. The workload consists of:
  * ServiceAccount: 5
  * Secret: 4
  * ConfigMap: 5
  * Service: 10
  * Deployment: 7 (1 pod each, all with replicas: 1)
  * StatefulSet: 3 (1 pod each, all with replicas: 1)
* **Measurement**: Resource consumption was measured using `kubectl top pod -n elotl --sum=true` command in the hosting cluster after scaling to each cluster count.

```mermaid
---
config:
  layout: elk
---
graph TB
    subgraph gke["GKE (us-central1-a)"]
        subgraph cp["Nova Hosting Cluster (scale-nova-cp)"]
            cpnodes["node"]
            novacp["Nova Control Plane<br/>• Kubernetes API Server<br/>• etcd<br/>• Nova Scheduler<br/>• kube-controller-manager"]
            cpnodes --> novacp
        end
        
        subgraph wl["Nova workload clusters (scale-nova-workload)"]
            wlnodes["N nodes<br/>e2-standard-16<br/>max-pods-per-node=256"]
            
            subgraph node1["Node 1"]
                vc01["vc-01<br/>vcluster"]
                agent01["Nova agent"]
                vc01 --> agent01
                
                vc02["vc-02<br/>vcluster"]
                agent02["Nova agent"]
                vc02 --> agent02
                
                vc15["vc-15<br/>vcluster"]
                agent15["Nova agent"]
                vc15 --> agent15
            end
            
            subgraph node2["Node 2"]
                vc16["vc-16<br/>vcluster"]
                agent16["Nova agent"]
                vc16 --> agent16
                
                vc17["vc-17<br/>vcluster"]
                agent17["Nova agent"]
                vc17 --> agent17
                
                vc30["vc-30<br/>vcluster"]
                agent30["Nova agent"]
                vc30 --> agent30
            end
            
            nodeN["Node N<br/>..."]
            
            wlnodes --> node1
            wlnodes --> node2
            wlnodes --> nodeN
        end
        
        novacp -->|K8s API| wlnodes
    end
    
    classDef clusterStyle stroke:#818cf8,fill:#eef2ff,color:#1e1b4b
    classDef nodeStyle stroke:#2dd4bf,fill:#f0fdfa,color:#1e1b4b
    classDef componentStyle stroke:#a78bfa,fill:#f5f3ff,color:#1e1b4b
    classDef agentStyle stroke:#4ade80,fill:#f0fdf4,color:#1e1b4b
    
    class gke,cp,wl clusterStyle
    class node1,node2,nodeN nodeStyle
    class novacp,cpnodes,wlnodes componentStyle
    class agent01,agent02,agent15,agent16,agent17,agent30 agentStyle
```

## Scenario 1: Idle Fleet Connectivity
This test measures the resource footprint of the Nova Control Plane while maintaining connections to idle workload clusters.

| Active Clusters | CPU Usage (cores) | Memory Usage (bytes) |
| :--- | :--- | :--- |
| **10** | `81m` | `358Mi` |
| **100** | `120m` | `386Mi` |
| **500** | **`118m`** | **`432Mi`** |

## Scenario 2: Active Workload Orchestration
This test evaluates Nova's resource usage while actively managing an application across the fleet. We used a Spread Duplicate Policy to deploy one instance of the Retail Store Application to every cluster.

| Active Clusters | CPU Usage (cores) | Memory Usage (bytes) |
| :--- | :--- | :--- |
| **10** | `71m` | `486Mi` |
| **20** | `134m` | `588Mi` |
| **100** | `557m` | `1100Mi` |
| **200** | **`1516m`** | **`1689Mi`** |
