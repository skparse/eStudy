---
title: Isomorphism and Homomorphism
lastUpdated: 2024-02-10
---

# Isomorphism and Homomorphism

## Introduction

Homomorphisms and isomorphisms are structure-preserving maps between algebraic structures. They allow us to compare and classify groups by their essential properties.

## Homomorphism

### Definition

A function f: G -> H between groups (G, *) and (H, o) is a **homomorphism** if:

> f(a * b) = f(a) o f(b) for all a, b in G

The operation is **preserved** by the mapping.

### Visual Representation

```
    Group G                    Group H
    -------                    -------
      a                         f(a)
      |                          |
      * (with b)      f         o (with f(b))
      |          -------->       |
      v                          v
     a*b                      f(a*b) = f(a) o f(b)
```

### Properties of Homomorphisms

If f: G -> H is a homomorphism:

| Property | Statement |
|----------|-----------|
| Identity maps to identity | f(e_G) = e_H |
| Inverses map to inverses | f(a^(-1)) = [f(a)]^(-1) |
| Powers preserved | f(a^n) = [f(a)]^n |
| Subgroups map to subgroups | If S <= G, then f(S) <= H |

## Types of Homomorphisms

| Type | Definition | Mnemonic |
|------|------------|----------|
| **Monomorphism** | Injective (one-to-one) homomorphism | "Mono" = one |
| **Epimorphism** | Surjective (onto) homomorphism | "Epi" = upon/over |
| **Isomorphism** | Bijective homomorphism | "Iso" = equal |
| **Endomorphism** | Homomorphism from G to itself | "Endo" = within |
| **Automorphism** | Isomorphism from G to itself | "Auto" = self |

```
Relationship Diagram:

                    Homomorphism
                    /          \
                   /            \
        Monomorphism          Epimorphism
        (injective)           (surjective)
                   \            /
                    \          /
                    Isomorphism
                    (bijective)
                        |
                        v
                   Automorphism
                   (G -> G, bijective)
```

## Kernel and Image

### Kernel

The **kernel** of a homomorphism f: G -> H is:
ker(f) = {g in G : f(g) = e_H}

Properties:
- ker(f) is always a **normal subgroup** of G
- f is injective if and only if ker(f) = {e_G}

### Image

The **image** of f is:
Im(f) = f(G) = {f(g) : g in G}

Properties:
- Im(f) is always a subgroup of H
- f is surjective if and only if Im(f) = H

### Visual Representation

```
    G                           H
   +---------+              +---------+
   |         |              |         |
   | ker(f)  |   f          |  Im(f)  |
   |  {...}  | --------->   |  {...}  |
   |    |    |              |         |
   +----|----+              +---------+
        |
        v
       e_H
```

## First Isomorphism Theorem

> If f: G -> H is a homomorphism, then:
> G/ker(f) is isomorphic to Im(f)

This is one of the most important theorems in group theory.

```
         f
    G ---------> H
    |            ^
    | quotient   | isomorphism
    v            |
  G/ker(f) ------+
```

## Isomorphism

### Definition

An **isomorphism** is a bijective homomorphism. Two groups G and H are **isomorphic** (written G ≅ H) if there exists an isomorphism between them.

### Isomorphism Invariants

If G ≅ H, then:

| Property | Preserved? |
|----------|------------|
| Order of group | Yes |
| Order of elements | Yes |
| Number of subgroups | Yes |
| Abelian property | Yes |
| Cyclic property | Yes |
| Number of elements of each order | Yes |

### How to Prove Groups are Isomorphic

1. Define a function f: G -> H
2. Prove f is a homomorphism: f(ab) = f(a)f(b)
3. Prove f is injective: ker(f) = {e} or f(a) = f(b) implies a = b
4. Prove f is surjective: every element of H has a preimage

### How to Prove Groups are NOT Isomorphic

Show they differ in any invariant property:
- Different orders
- Different number of elements of order k
- One is abelian, other is not
- One is cyclic, other is not

## Examples

### Example 1: Exponential Function

f: (R, +) -> (R+, *)
f(x) = e^x

- Homomorphism: f(x + y) = e^(x+y) = e^x * e^y = f(x) * f(y)
- Injective: e^x = e^y implies x = y
- Surjective: Every positive real is e^x for some x
- Therefore: (R, +) ≅ (R+, *)

### Example 2: Modular Arithmetic

f: (Z, +) -> (Z_n, +_n)
f(x) = x mod n

- Homomorphism: f(x + y) = (x + y) mod n = (x mod n) +_n (y mod n)
- ker(f) = nZ (multiples of n)
- Im(f) = Z_n
- By First Isomorphism Theorem: Z/nZ ≅ Z_n

### Example 3: Non-Isomorphic Groups

(Z_4, +) and (Z_2 x Z_2, +):
- Both have order 4
- Z_4 is cyclic (generator: 1)
- Z_2 x Z_2 is not cyclic (every non-identity element has order 2)
- Therefore: NOT isomorphic

```
Z_4 elements and orders:        Z_2 x Z_2 elements and orders:
0: order 1                      (0,0): order 1
1: order 4                      (1,0): order 2
2: order 2                      (0,1): order 2
3: order 4                      (1,1): order 2
```

## Cayley's Theorem

> Every group G is isomorphic to a subgroup of some symmetric group.

Specifically, G is isomorphic to a subgroup of S_|G|.

## Classification of Cyclic Groups

| Group Type | Isomorphic To |
|------------|---------------|
| Infinite cyclic group | (Z, +) |
| Finite cyclic group of order n | (Z_n, +) |

## Important Isomorphisms to Know

| Statement | Groups |
|-----------|--------|
| Z/nZ ≅ Z_n | Integers mod n |
| Z_mn ≅ Z_m x Z_n | When gcd(m,n) = 1 |
| (R, +) ≅ (R+, *) | Via exponential |
| S_3 ≅ D_3 | Symmetric and dihedral |
| Z_2 x Z_2 ≅ V_4 | Klein four-group |

## Automorphisms

### Definition

An **automorphism** is an isomorphism from a group to itself.

### Inner Automorphisms

For any g in G, the map:
phi_g(x) = gxg^(-1)

is an automorphism called an **inner automorphism**.

### Automorphism Group

Aut(G) = set of all automorphisms of G, forms a group under composition.

| Group G | Aut(G) |
|---------|--------|
| Z_n | Z_n* (units mod n) |
| Z | Z_2 = {1, -1} |
| Z_p (p prime) | Z_(p-1) |

## Exam Tips

1. **To verify homomorphism:** Only check f(ab) = f(a)f(b)

2. **To check isomorphism:**
   - First check orders match
   - Check element orders match
   - Then find the explicit bijection

3. **Quick non-isomorphism checks:**
   - Different orders -> Not isomorphic
   - Different number of elements of order k -> Not isomorphic
   - One cyclic, other not -> Not isomorphic
   - One abelian, other not -> Not isomorphic

4. **Kernel facts:**
   - ker(f) is always normal
   - ker(f) = {e} iff f is injective
   - If ker(f) = G, then f maps everything to identity

5. **First Isomorphism Theorem applications:**
   - G/ker(f) ≅ Im(f)
   - Useful for constructing new groups

6. **Remember:** Isomorphic groups are "essentially the same" - they have identical algebraic structure

## Common Exam Question Patterns

**Type 1:** Prove f is a homomorphism
- Show f(ab) = f(a)f(b)

**Type 2:** Find the kernel of a homomorphism
- Find all elements that map to identity

**Type 3:** Determine if groups are isomorphic
- Check invariants, construct bijection if possible

**Type 4:** Find all automorphisms of a group
- For Z_n: automorphisms are multiplication by units

**Type 5:** Apply First Isomorphism Theorem
- Identify kernel, identify image, conclude isomorphism
