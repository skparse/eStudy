---
title: Partial Ordering
lastUpdated: 2024-02-10
---

# Partial Ordering

## Introduction

A **partial order** is a binary relation that describes a way of ordering elements where not every pair of elements needs to be comparable. Unlike equivalence relations that group elements, partial orders arrange elements in a hierarchy.

## Definition

A relation R on a set A is called a **partial order** (or **partial ordering**) if it satisfies:

| Property | Definition | Notation |
|----------|------------|----------|
| **Reflexive** | Every element is related to itself | For all a in A: a R a |
| **Antisymmetric** | If a R b and b R a, then a = b | If a R b and b R a, then a = b |
| **Transitive** | If a R b and b R c, then a R c | If a R b and b R c, then a R c |

**Note:** The key difference from equivalence relations is **antisymmetric** instead of symmetric.

## Partially Ordered Set (Poset)

A **partially ordered set** or **poset** is a pair (A, <=) where:
- A is a set
- <= is a partial order on A

### Notation

We typically use symbols like <=, <, or the symbol for "precedes" to denote partial orders.

## Types of Orderings

### Partial Order vs Total Order

| Partial Order | Total Order (Linear Order) |
|---------------|---------------------------|
| Not all pairs comparable | Every pair is comparable |
| Some elements incomparable | a <= b or b <= a for all a, b |
| Example: Subset relation | Example: <= on real numbers |

### Strict Partial Order

A **strict partial order** (<) satisfies:
- **Irreflexive**: a < a is never true
- **Asymmetric**: If a < b, then b < a is false
- **Transitive**: If a < b and b < c, then a < c

## Hasse Diagrams

A **Hasse diagram** is a visual representation of a partial order that shows only the essential ordering relationships.

### Rules for Drawing Hasse Diagrams

1. Elements are represented as points/nodes
2. If a < b with no element c such that a < c < b, draw a line from a to b
3. Position smaller elements lower than larger elements
4. Omit loops (reflexive arrows) and transitive edges

### Example: Divisibility on {1, 2, 3, 4, 6, 12}

```
           12
          / | \
         /  |  \
        6   4   |
       /|   |   |
      / |   |   |
     3  2---+---+
      \ | /
       \|/
        1

Reading: 1 divides everything, 2 divides 4,6,12, etc.
```

### Example: Power Set P({a,b}) with subset relation

```
        {a,b}
        /   \
       /     \
     {a}     {b}
       \     /
        \   /
          {}

Four elements: {}, {a}, {b}, {a,b}
```

## Special Elements in Posets

| Element Type | Definition | Symbol |
|--------------|------------|--------|
| **Greatest/Maximum** | a is greatest if x <= a for all x | max or 1 |
| **Least/Minimum** | a is least if a <= x for all x | min or 0 |
| **Maximal** | a is maximal if a <= x implies a = x | - |
| **Minimal** | a is minimal if x <= a implies x = a | - |
| **Upper Bound** | u is UB of S if x <= u for all x in S | UB(S) |
| **Lower Bound** | l is LB of S if l <= x for all x in S | LB(S) |
| **Least Upper Bound (LUB)** | Smallest upper bound | sup, lub, join |
| **Greatest Lower Bound (GLB)** | Largest lower bound | inf, glb, meet |

### Important Distinction

```
Greatest Element vs Maximal Element:

     c       d          In this poset:
      \     /           - c and d are MAXIMAL (nothing above them)
       \   /            - There is NO GREATEST element
        \ /             - a is both MINIMAL and LEAST
         b
         |              A greatest element must be comparable
         |              to ALL other elements
         a
```

## Chains and Antichains

| Concept | Definition | Example in divisibility |
|---------|------------|------------------------|
| **Chain** | Totally ordered subset | {1, 2, 4, 8} |
| **Antichain** | No two elements comparable | {2, 3, 5} (primes) |

### Important Properties

- **Length of chain**: Number of elements minus 1
- **Width of poset**: Size of largest antichain
- **Height of poset**: Length of longest chain

## Lattices

A **lattice** is a poset in which every two elements have:
- A least upper bound (join, denoted a v b)
- A greatest lower bound (meet, denoted a ^ b)

### Types of Lattices

| Type | Definition |
|------|------------|
| **Bounded Lattice** | Has both greatest (1) and least (0) elements |
| **Complete Lattice** | Every subset has LUB and GLB |
| **Distributive Lattice** | a ^ (b v c) = (a ^ b) v (a ^ c) |
| **Boolean Lattice** | Distributive + complemented |

### Example: Lattice Structure

```
Power set P({a,b,c}) forms a Boolean lattice:

            {a,b,c}         (greatest element)
           /   |   \
          /    |    \
       {a,b} {a,c} {b,c}
         |  X  |  X  |
         | / \ | / \ |
        {a}  {b}  {c}
          \   |   /
           \  |  /
              {}            (least element)
```

## Well-Ordering

A **well-ordering** is a total order where every non-empty subset has a least element.

### Well-Ordering Theorem

Every set can be well-ordered (requires Axiom of Choice).

### Examples

| Set | Well-ordered? |
|-----|--------------|
| Natural numbers (N) | Yes |
| Integers (Z) with usual <= | No (no least element) |
| Positive rationals | No (no least in (0,1)) |

## Quick Reference Table

| Property | Equivalence | Partial Order | Total Order |
|----------|-------------|---------------|-------------|
| Reflexive | Yes | Yes | Yes |
| Symmetric | Yes | No | No |
| Antisymmetric | No | Yes | Yes |
| Transitive | Yes | Yes | Yes |
| Comparable pairs | Grouped | Some | All |

## Exam Tips

1. **Remember RST vs RAT:**
   - Equivalence: Reflexive, Symmetric, Transitive
   - Partial Order: Reflexive, Antisymmetric, Transitive

2. **Hasse Diagram tips:**
   - Start from bottom (minimal elements)
   - Connect only immediate successors
   - Never draw transitive edges
   - Never draw self-loops

3. **Maximal vs Greatest:**
   - Greatest must be unique and comparable to ALL
   - Maximal need not be unique, just has nothing above it

4. **Common partial orders to know:**
   - Divisibility on positive integers
   - Subset relation on power sets
   - "Divides" notation: a | b means a divides b

5. **Lattice identification:**
   - Check if every pair has BOTH LUB and GLB
   - Power sets always form Boolean lattices

6. **For proofs involving partial orders:**
   - To prove antisymmetry: Show a <= b and b <= a forces a = b
   - To disprove: Find a, b where a <= b and b <= a but a != b

## Common Exam Question Types

**Type 1:** Draw Hasse diagram for divisibility relation
- List elements, find divisibility pairs, draw bottom-up

**Type 2:** Find maximal/minimal/greatest/least elements
- Maximal: Top elements with no edges going up
- Minimal: Bottom elements with no edges coming in

**Type 3:** Determine if poset is a lattice
- Check LUB and GLB for every pair

**Type 4:** Find chains and antichains
- Chain: Path from bottom to top
- Antichain: Incomparable elements at same "level"

**Type 5:** Count elements in power set lattice
- |P(A)| = 2^|A|
