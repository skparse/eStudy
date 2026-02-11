---
title: P and NP Classes
lastUpdated: 2024-01-15
---

# P and NP Classes

## Introduction to Complexity Classes

**Complexity classes** categorize problems based on the computational resources (time, space) required to solve them. The most fundamental classes are P and NP.

```
Complexity Class Hierarchy:

                ALL PROBLEMS
                     |
            DECIDABLE PROBLEMS
                     |
              EXPTIME O(2^poly(n))
                     |
            +--------+--------+
            |                 |
           NP              co-NP
            |                 |
            +--------+--------+
                     |
                     P
```

## Class P (Polynomial Time)

### Definition

**P** is the class of decision problems that can be **solved** by a deterministic Turing machine in **polynomial time**.

```
P = { L : L is decided by a deterministic TM in O(n^k) time for some k }

Characteristics:
- Problems we consider "efficiently solvable"
- Solution found in polynomial time
- Examples: Sorting, Searching, Shortest Path
```

### Examples of Problems in P

```
1. SORTING
   Input: Array of n numbers
   Question: Output sorted array
   Complexity: O(n log n)

2. SHORTEST-PATH
   Input: Graph G, vertices s, t, integer k
   Question: Is there a path from s to t with length <= k?
   Complexity: O(V + E) using BFS/Dijkstra

3. 2-SAT
   Input: Boolean formula in CNF with 2 literals per clause
   Question: Is the formula satisfiable?
   Complexity: O(n + m) using implication graph

4. MAXIMUM BIPARTITE MATCHING
   Input: Bipartite graph G
   Question: Find maximum matching
   Complexity: O(V * E) using augmenting paths

5. PRIMALITY TESTING
   Input: Integer n
   Question: Is n prime?
   Complexity: O((log n)^6) using AKS algorithm
```

## Class NP (Nondeterministic Polynomial Time)

### Definition 1: Nondeterministic TM

**NP** is the class of decision problems that can be **solved** by a **nondeterministic** Turing machine in polynomial time.

```
Nondeterministic TM:
- Can "guess" the right answer
- Has multiple possible transitions from each state
- Accepts if ANY computation path accepts

NP = { L : L is decided by a nondeterministic TM in O(n^k) time }
```

### Definition 2: Verifier (Certificate-based)

**NP** is the class of decision problems for which a "yes" answer can be **verified** in polynomial time given a polynomial-size **certificate** (witness).

```
Verifier-based definition:
L is in NP if there exists:
1. Polynomial p(n)
2. Polynomial-time verifier V

Such that:
x in L <=> exists certificate c with |c| <= p(|x|) and V(x, c) accepts

Certificate = "proof" or "evidence" of solution
Verification = checking the proof
```

### Equivalence of Definitions

```
Theorem: Both definitions are equivalent

Proof idea:
- NDTM -> Verifier:
  Certificate = accepting computation path
  Verifier simulates path

- Verifier -> NDTM:
  NDTM guesses certificate
  Then runs verifier
```

## Examples of Problems in NP

```
1. SAT (Satisfiability)
   Input: Boolean formula F
   Question: Is F satisfiable?
   Certificate: Variable assignment
   Verification: Evaluate F with assignment (O(n))

2. HAMILTONIAN-PATH
   Input: Graph G
   Question: Does G have a Hamiltonian path?
   Certificate: Sequence of vertices
   Verification: Check path visits all vertices once (O(n))

3. CLIQUE
   Input: Graph G, integer k
   Question: Does G have a clique of size k?
   Certificate: Set of k vertices
   Verification: Check all pairs are connected (O(k^2))

4. SUBSET-SUM
   Input: Set S of integers, target t
   Question: Is there a subset summing to t?
   Certificate: The subset
   Verification: Sum the elements (O(n))

5. GRAPH-COLORING
   Input: Graph G, integer k
   Question: Can G be colored with k colors?
   Certificate: Color assignment
   Verification: Check no adjacent vertices same color (O(m))
```

## P vs NP

### The Central Question

```
Is P = NP?

In other words: Can every problem whose solution can be
verified quickly also be solved quickly?

Current status: UNKNOWN (Clay Millennium Prize Problem)

Most researchers believe: P != NP
- If P = NP, many "hard" problems would be easy
- No polynomial algorithm found despite decades of effort
```

### Implications

```
If P = NP:
- All NP problems solvable in polynomial time
- Cryptography would break (RSA, etc.)
- Many optimization problems become easy
- Theorem proving automated

If P != NP:
- Some problems inherently hard
- Current cryptography remains secure
- Need approximation/heuristics for NP problems
```

### Visual Representation

```
If P != NP:                  If P = NP:

    +--------+                  +--------+
    |   NP   |                  |        |
    |  +--+  |                  | P = NP |
    |  |P |  |                  |        |
    |  +--+  |                  +--------+
    +--------+
```

## Class co-NP

### Definition

**co-NP** is the class of problems whose **complement** is in NP.

```
L is in co-NP <=> complement of L is in NP

Equivalently:
co-NP = problems where "NO" answers can be verified in polynomial time
```

### Examples

```
1. TAUTOLOGY
   Input: Boolean formula F
   Question: Is F always true?
   Complement: Is F satisfiable? (SAT)
   TAUTOLOGY is in co-NP

2. UNSATISFIABILITY
   Input: Boolean formula F
   Question: Is F unsatisfiable?
   In co-NP (complement of SAT)

3. NO-HAMILTONIAN-PATH
   Input: Graph G
   Question: Does G NOT have a Hamiltonian path?
   In co-NP
```

### P, NP, and co-NP Relationships

```
Theorem: P is a subset of both NP and co-NP

Proof:
- If L in P, there's a polynomial algorithm
- Same algorithm verifies both YES and NO answers
- Therefore L in NP and L in co-NP

P subset of (NP intersection co-NP)

Open question: Is NP = co-NP?
If yes, then NP = co-NP = P (many believe)
```

## Verification vs Solving

```
Problem: CLIQUE
Instance: Graph G, k = 5

Solving (exponential):
- Try all C(n,5) subsets of 5 vertices
- Check each for clique property
- Time: O(n^5) subsets * O(k^2) checking = O(n^5)
  Still polynomial, but larger k -> exponential in k

Verification (polynomial):
- Given: Certificate (5 vertices: {v1, v2, v3, v4, v5})
- Check: All 10 pairs connected?
- Time: O(k^2) = O(25) = O(1) for fixed k
```

## Deterministic vs Nondeterministic

```
Deterministic TM:
State: q          Input: a
       |
       v
State: q'         Action: Write b, Move R/L

One possible next step

Nondeterministic TM:
State: q          Input: a
       |
    /  |  \
   v   v   v
q1    q2    q3    Multiple possible next steps

NDTM accepts if ANY path leads to accept
```

## Complexity Zoo Snippet

```
EXPTIME: Solvable in O(2^poly(n)) time
   |
PSPACE: Solvable in polynomial space
   |
NP-complete: Hardest problems in NP
   |
NP: Verifiable in polynomial time
   |
P: Solvable in polynomial time

Known: P subset NP subset PSPACE subset EXPTIME
Known: P != EXPTIME (strict inclusion)
Unknown: Any other strict inclusions
```

## Summary Table

| Property | P | NP | co-NP |
|----------|---|----|----|
| Definition | Solvable in poly time | Verifiable in poly time | "No" verifiable in poly time |
| Examples | Sorting, Shortest Path | SAT, Clique, TSP | Tautology, UNSAT |
| Certificate | Solution itself | Witness for "yes" | Witness for "no" |
| Solving | Polynomial | Possibly exponential | Possibly exponential |

## Important Points

> **P = problems efficiently solvable**

> **NP = problems efficiently verifiable (for YES instances)**

> **co-NP = problems efficiently verifiable (for NO instances)**

> **P is subset of both NP and co-NP**

> **P = NP? is the biggest open question in CS**

> **NP does NOT mean "Non-Polynomial"**

> **NP means "Nondeterministic Polynomial"**

## Common Misconceptions

```
WRONG: NP means "Not Polynomial"
RIGHT: NP means "Nondeterministic Polynomial"

WRONG: NP problems can't be solved
RIGHT: NP problems might take exponential time to SOLVE
       but polynomial time to VERIFY

WRONG: If problem is in NP, it's hard
RIGHT: P is a subset of NP, so P problems are also in NP

WRONG: We've proven P != NP
RIGHT: P vs NP is still an OPEN question
```

## Previous Year Questions

> **UGC-NET June 2023**: What is the difference between P and NP complexity classes?
>
> **Solution**: **P** contains problems solvable in polynomial time. **NP** contains problems verifiable in polynomial time. Every P problem is in NP, but whether P = NP is unknown.

> **UGC-NET Dec 2022**: What is a certificate in the context of NP?
>
> **Solution**: A **certificate** (or witness) is a polynomial-size proof that can be verified in polynomial time to confirm a "yes" answer. For example, in CLIQUE, the certificate is the set of vertices forming the clique.

> **UGC-NET June 2022**: Is every problem in P also in NP?
>
> **Solution**: **Yes**. If a problem can be solved in polynomial time, its solution can certainly be verified in polynomial time (just solve it again).

> **UGC-NET Dec 2021**: What is co-NP?
>
> **Solution**: **co-NP** is the class of problems whose complements are in NP. Equivalently, problems where "no" answers can be verified efficiently. Example: TAUTOLOGY is in co-NP.

---

*Add your own notes below:*
