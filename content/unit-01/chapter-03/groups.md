---
title: Groups
lastUpdated: 2024-01-15
---

# Groups

## Algebraic Structures Overview

| Structure | Closure | Associative | Identity | Inverse | Commutative |
|-----------|---------|-------------|----------|---------|-------------|
| Groupoid | Yes | - | - | - | - |
| Semigroup | Yes | Yes | - | - | - |
| Monoid | Yes | Yes | Yes | - | - |
| Group | Yes | Yes | Yes | Yes | - |
| Abelian Group | Yes | Yes | Yes | Yes | Yes |

## Binary Operation

A **binary operation** * on set S is a function *: S x S -> S

**Properties:**
- **Closure:** a * b is in S for all a, b in S
- **Associativity:** (a * b) * c = a * (b * c)
- **Commutativity:** a * b = b * a

## Group Definition

A **group** (G, *) is a set G with binary operation * satisfying:

1. **Closure:** For all a, b in G: a * b is in G
2. **Associativity:** For all a, b, c in G: (a * b) * c = a * (b * c)
3. **Identity:** There exists e in G such that a * e = e * a = a for all a
4. **Inverse:** For each a in G, exists a^(-1) such that a * a^(-1) = a^(-1) * a = e

If also **commutative** (a * b = b * a), it's an **Abelian group**.

## Examples of Groups

### 1. Integers under Addition (Z, +)
```
- Closure: a + b is integer
- Associativity: (a + b) + c = a + (b + c)
- Identity: 0 (a + 0 = a)
- Inverse: -a (a + (-a) = 0)
- Abelian: Yes (a + b = b + a)
```

### 2. Non-zero Rationals under Multiplication (Q*, x)
```
- Closure: Product of non-zero rationals is non-zero rational
- Identity: 1
- Inverse: 1/a
- Abelian: Yes
```

### 3. Integers Modulo n under Addition (Z_n, +)
```
Z_4 = {0, 1, 2, 3}
- Identity: 0
- Inverse of 1: 3 (since 1 + 3 = 0 mod 4)
- Inverse of 2: 2 (since 2 + 2 = 0 mod 4)
```

### 4. Permutation Group (S_n)
Set of all permutations of n elements under composition.
- |S_n| = n!
- S_3 = 6 elements (all permutations of 3 items)

## Cayley Table (Group Table)

For Z_4 under addition mod 4:

```
 + | 0  1  2  3
---+------------
 0 | 0  1  2  3
 1 | 1  2  3  0
 2 | 2  3  0  1
 3 | 3  0  1  2
```

**Properties to verify from table:**
- Closure: All entries are in the set
- Identity: Row/column unchanged
- Inverse: Each row/column has identity exactly once
- Abelian: Table is symmetric about diagonal

## Order of Elements

The **order** of element a (written ord(a) or |a|) is the smallest positive integer n such that a^n = e.

**Example in Z_6:**
```
ord(1) = 6  (1+1+1+1+1+1 = 0)
ord(2) = 3  (2+2+2 = 0)
ord(3) = 2  (3+3 = 0)
ord(4) = 3  (4+4+4 = 0)
ord(5) = 6  (5+5+5+5+5+5 = 0)
```

**Theorem:** ord(a) divides |G| (Lagrange's theorem consequence)

## Subgroups

A subset H of group G is a **subgroup** if H is a group under the same operation.

**Notation:** H <= G (H is subgroup of G)

### Subgroup Test
H is a subgroup of G if and only if:
1. H is non-empty
2. For all a, b in H: a * b^(-1) is in H

**Or equivalently:**
1. Identity e is in H
2. H is closed under operation
3. H is closed under inverses

### Trivial Subgroups
- {e} is always a subgroup
- G is always a subgroup of G

### Example
Subgroups of (Z_6, +):
```
{0}           - order 1
{0, 3}        - order 2
{0, 2, 4}     - order 3
{0, 1, 2, 3, 4, 5} - order 6
```

## Cyclic Groups

A group G is **cyclic** if G = <a> = {a^n | n in Z} for some element a.

The element a is called a **generator**.

### Properties of Cyclic Groups
- Every cyclic group is Abelian
- Z_n is cyclic with generator 1
- (Z, +) is infinite cyclic group
- Subgroups of cyclic groups are cyclic

### Finding Generators
In Z_n, element a is a generator if and only if gcd(a, n) = 1

**Example:** Generators of Z_8:
```
gcd(1, 8) = 1  -> 1 is generator
gcd(3, 8) = 1  -> 3 is generator
gcd(5, 8) = 1  -> 5 is generator
gcd(7, 8) = 1  -> 7 is generator
Number of generators = phi(8) = 4
```

## Important Theorems

### Lagrange's Theorem
If H is a subgroup of finite group G, then |H| divides |G|.

**Consequences:**
- Order of any element divides |G|
- Groups of prime order are cyclic
- a^|G| = e for all a in G

### Euler's Theorem
If gcd(a, n) = 1, then a^phi(n) = 1 (mod n)

### Fermat's Little Theorem
If p is prime and gcd(a, p) = 1, then a^(p-1) = 1 (mod p)

## Cosets

For subgroup H of G and element a in G:

- **Left coset:** aH = {ah | h in H}
- **Right coset:** Ha = {ha | h in H}

### Properties
- All cosets have same size as H
- Cosets partition G
- Number of cosets = |G|/|H| (index of H in G)

### Example
G = Z_6, H = {0, 3}
```
Cosets:
0 + H = {0, 3}
1 + H = {1, 4}
2 + H = {2, 5}
```

## Normal Subgroups and Quotient Groups

### Normal Subgroup
H is **normal** in G (written H <| G) if aH = Ha for all a in G.

**Every subgroup of Abelian group is normal.**

### Quotient Group
If H <| G, then G/H = {aH | a in G} is a group under coset multiplication.

## Homomorphisms

A function f: G -> H is a **homomorphism** if:
```
f(a * b) = f(a) * f(b)
```

### Types
- **Monomorphism:** Injective homomorphism
- **Epimorphism:** Surjective homomorphism
- **Isomorphism:** Bijective homomorphism
- **Automorphism:** Isomorphism from G to G

### Kernel and Image
- **Kernel:** ker(f) = {a in G | f(a) = e_H}
- **Image:** Im(f) = {f(a) | a in G}

**First Isomorphism Theorem:** G/ker(f) is isomorphic to Im(f)

## Exam Tips

1. **Verify group:** Check all four axioms systematically
2. **Find order:** Keep applying operation until you get identity
3. **Subgroup problems:** Use Lagrange's theorem - order must divide |G|
4. **Cyclic group generators:** Use gcd test
5. **Cayley table:** Symmetric = Abelian; each element appears once per row/column

## Quick Formulas

| Formula | Description |
|---------|-------------|
| |G| = [G:H] * |H| | Lagrange's theorem |
| phi(n) | Number of generators of Z_n |
| ord(a) divides |G| | Order divides group size |
| |S_n| = n! | Size of symmetric group |

## Practice Problems

> **Problem 1:** Find all subgroups of Z_12.
>
> **Solution:** By Lagrange, subgroup orders must divide 12.
> Divisors: 1, 2, 3, 4, 6, 12
> - Order 1: {0}
> - Order 2: {0, 6}
> - Order 3: {0, 4, 8}
> - Order 4: {0, 3, 6, 9}
> - Order 6: {0, 2, 4, 6, 8, 10}
> - Order 12: Z_12

> **Problem 2:** Is (Z_5 - {0}, x) a group?
>
> **Solution:** Z_5* = {1, 2, 3, 4} under multiplication mod 5
> - Closure: Products mod 5 are in set
> - Identity: 1
> - Inverses: 1*1=1, 2*3=6=1, 4*4=16=1
> - **Yes, it's a group** (cyclic with generator 2 or 3)

---

*Add your own notes below:*
