---
title: Subgroups and Semi Groups
lastUpdated: 2024-02-10
---

# Subgroups and Semi Groups

## Algebraic Structures Hierarchy

Understanding the hierarchy of algebraic structures is essential for UGC-NET:

```
Most General                                      Most Specific
     |                                                 |
     v                                                 v

Groupoid --> Semigroup --> Monoid --> Group --> Abelian Group
 (closure)   (+ assoc)    (+ identity) (+ inverse) (+ commutative)
```

## Semigroup

### Definition

A **semigroup** is an algebraic structure (S, *) where:
1. **Closure**: For all a, b in S, a * b is in S
2. **Associativity**: For all a, b, c in S, (a * b) * c = a * (b * c)

### Examples of Semigroups

| Structure | Operation | Semigroup? | Reason |
|-----------|-----------|------------|--------|
| (N, +) | Addition | Yes | Closed, associative |
| (N, *) | Multiplication | Yes | Closed, associative |
| (Z, -) | Subtraction | No | Not associative: (5-3)-2 != 5-(3-2) |
| (N, max) | Maximum | Yes | Closed, associative |
| Strings | Concatenation | Yes | Closed, associative |

### Properties of Semigroups

- May or may not have an identity element
- May or may not have inverses
- The operation need not be commutative

## Monoid

### Definition

A **monoid** is a semigroup (M, *) with an **identity element** e:
- For all a in M: e * a = a * e = a

### Examples of Monoids

| Structure | Operation | Identity | Monoid? |
|-----------|-----------|----------|---------|
| (N, +) | Addition | 0 | Yes |
| (N, *) | Multiplication | 1 | Yes |
| (Z, +) | Addition | 0 | Yes |
| Strings | Concatenation | "" (empty) | Yes |
| (N, max) | Maximum | No identity | No (semigroup only) |

### Free Monoid

The set of all strings over an alphabet with concatenation forms a **free monoid**.

## Group (Review)

A **group** is a monoid where every element has an inverse:
- For all a in G, there exists a^(-1) such that a * a^(-1) = a^(-1) * a = e

## Subgroups

### Definition

A subset H of a group (G, *) is a **subgroup** if (H, *) is itself a group under the same operation.

### Notation

H <= G means H is a subgroup of G
H < G means H is a proper subgroup of G

### Subgroup Test (Two-Step)

H is a subgroup of G if and only if:
1. H is non-empty
2. For all a, b in H: a * b^(-1) is in H

### One-Step Subgroup Test

For **finite** groups: H is a subgroup if H is non-empty and closed under the operation.

### Trivial Subgroups

Every group G has two trivial subgroups:
1. {e} - the trivial subgroup containing only identity
2. G itself

Any other subgroup is called a **proper subgroup**.

## Examples of Subgroups

### Example 1: Integer Addition

Group: (Z, +)
Subgroups: (nZ, +) for any integer n
- 2Z = {..., -4, -2, 0, 2, 4, ...} (even integers)
- 3Z = {..., -6, -3, 0, 3, 6, ...}

```
Subgroup Lattice of (Z, +):

        Z
       /|\
      / | \
    2Z 3Z 5Z ...
     |   |
    4Z  6Z ...
     |   |
    8Z  12Z ...
     .   .
     .   .
     {0}
```

### Example 2: Symmetry Groups

Group: S_3 (symmetric group on 3 elements, order 6)
Subgroups:
- {e} (order 1)
- {e, (12)}, {e, (13)}, {e, (23)} (order 2 each)
- {e, (123), (132)} = A_3 (alternating group, order 3)
- S_3 itself (order 6)

## Cosets

### Definition

For H <= G and g in G:
- **Left coset**: gH = {gh : h in H}
- **Right coset**: Hg = {hg : h in H}

### Properties of Cosets

1. |gH| = |H| for all g (all cosets have same size)
2. Cosets partition the group G
3. gH = H if and only if g in H
4. Two cosets are either identical or disjoint

### Example

G = Z_6 = {0, 1, 2, 3, 4, 5}
H = {0, 3}

Left cosets:
- 0 + H = {0, 3}
- 1 + H = {1, 4}
- 2 + H = {2, 5}

## Lagrange's Theorem

### Statement

> If H is a subgroup of finite group G, then |H| divides |G|.

### Index of a Subgroup

The **index** of H in G is [G:H] = |G|/|H| = number of distinct cosets

### Consequences

1. The order of any element divides the order of the group
2. Groups of prime order have no proper subgroups
3. If |G| = p (prime), then G is cyclic

## Normal Subgroups

### Definition

A subgroup N of G is **normal** (written N triangleleft G) if:
gN = Ng for all g in G

Equivalently: gNg^(-1) = N for all g in G

### Properties

| Property | Normal Subgroup | General Subgroup |
|----------|-----------------|------------------|
| Left = Right cosets | Yes | Not necessarily |
| Forms quotient group | Yes | No |
| Kernel of homomorphism | Always | Only if normal |

### Examples

1. Every subgroup of an abelian group is normal
2. {e} and G are always normal in G
3. A_n (alternating group) is normal in S_n

## Center of a Group

The **center** Z(G) of a group G is:
Z(G) = {z in G : zg = gz for all g in G}

Properties:
- Z(G) is always a normal subgroup
- Z(G) = G if and only if G is abelian

## Quick Reference: Algebraic Structures

| Structure | Closure | Associative | Identity | Inverse | Commutative |
|-----------|---------|-------------|----------|---------|-------------|
| Groupoid | Yes | - | - | - | - |
| Semigroup | Yes | Yes | - | - | - |
| Monoid | Yes | Yes | Yes | - | - |
| Group | Yes | Yes | Yes | Yes | - |
| Abelian Group | Yes | Yes | Yes | Yes | Yes |

## Exam Tips

1. **Subgroup verification checklist:**
   - Non-empty (contains identity)
   - Closed under operation
   - Closed under inverses

2. **Quick subgroup test:** For finite sets, just check closure!

3. **Lagrange's Theorem applications:**
   - |H| must divide |G|
   - Order of element must divide |G|
   - Groups of prime order are cyclic with no proper subgroups

4. **Normal subgroups:**
   - All subgroups of abelian groups are normal
   - Check if gNg^(-1) = N for all g

5. **Common structures to remember:**

| Structure | Type |
|-----------|------|
| (Z, +) | Abelian group |
| (Q*, *) | Abelian group |
| (Z_n, +) | Cyclic group |
| (Strings, concat) | Monoid (not group) |
| (N, +) | Monoid (not group) |

6. **Index formula:** [G:H] = |G|/|H|

7. **For proofs about semigroups:**
   - Only need to verify closure and associativity
   - Don't look for identity or inverses

## Common Exam Question Patterns

**Type 1:** Determine if a structure is semigroup/monoid/group
- Check properties systematically

**Type 2:** Find all subgroups of a given group
- Divisors of |G| give possible subgroup orders
- Use Lagrange's theorem

**Type 3:** Verify if H is a normal subgroup
- Check gHg^(-1) = H for generators of G

**Type 4:** Find cosets of a subgroup
- List gH for each g in G
- Remove duplicates
