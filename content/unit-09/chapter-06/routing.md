---
title: Routing Algorithms
lastUpdated: 2024-01-15
---

# Routing Algorithms

## Overview

**Routing** selects paths in a network to send data from source to destination.

---

## Classification

| Type | Algorithm | Example |
|------|-----------|---------|
| Distance Vector | Bellman-Ford | RIP |
| Link State | Dijkstra | OSPF |
| Path Vector | Best Path | BGP |

---

## Distance Vector Routing

Each router maintains distance table, shares with neighbors.

**RIP (Routing Information Protocol)**:
- Metric: Hop count (max 15)
- Updates: Every 30 seconds

**Problem**: Count-to-Infinity

**Solutions**: Split Horizon, Poison Reverse

---

## Link State Routing

Each router learns complete topology, calculates shortest paths.

**OSPF (Open Shortest Path First)**:
- Metric: Cost (bandwidth)
- Algorithm: Dijkstra
- Areas: Hierarchical (Area 0 = backbone)

---

## Path Vector Routing

**BGP (Border Gateway Protocol)**:
- Inter-domain routing
- Port: TCP 179
- Attributes: AS-Path, Next-Hop

---

## Comparison

| Feature | RIP | OSPF | BGP |
|---------|-----|------|-----|
| Type | Distance Vector | Link State | Path Vector |
| Metric | Hop count | Cost | AS-Path |
| Max Hops | 15 | Unlimited | Unlimited |
| Convergence | Slow | Fast | Slow |

---

## Administrative Distance

| Protocol | Distance |
|----------|----------|
| Connected | 0 |
| Static | 1 |
| OSPF | 110 |
| RIP | 120 |

---

## Previous Year Questions

> **UGC-NET 2023**: Dijkstra used in:
>
> **Answer**: **OSPF**

> **GATE 2023**: RIP max hop count:
>
> **Answer**: **15**

---

*Add your own notes below:*
