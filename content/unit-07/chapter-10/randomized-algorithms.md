---
title: Randomized Algorithms
lastUpdated: 2024-01-15
---

# Randomized Algorithms

## Introduction

**Randomized algorithms** use random choices during execution. They can be faster, simpler, or solve problems that deterministic algorithms cannot efficiently handle.

```
Randomized Algorithm:
- Makes random decisions (coin flips, random sampling)
- Output or runtime may vary across runs
- Performance analyzed in expectation

Types:
1. Las Vegas: Always correct, expected runtime bound
2. Monte Carlo: May be incorrect, guaranteed runtime
```

## Las Vegas vs Monte Carlo

### Las Vegas Algorithms

```
Properties:
- Output is ALWAYS correct
- Runtime is random variable
- Expected runtime is bounded

Example: Randomized QuickSort
- Always produces sorted output
- Expected time: O(n log n)
- Worst case (unlikely): O(n^2)

Las Vegas = "Always right, sometimes slow"
```

### Monte Carlo Algorithms

```
Properties:
- Runtime is deterministic (or bounded)
- Output may be incorrect with small probability
- Error probability can be reduced by repetition

Example: Miller-Rabin Primality Test
- Runs in polynomial time
- May incorrectly say "prime" for composite
- Error probability <= (1/4)^k with k iterations

Monte Carlo = "Always fast, sometimes wrong"
```

### Comparison

| Property | Las Vegas | Monte Carlo |
|----------|-----------|-------------|
| Correctness | Always | Probably |
| Runtime | Random | Deterministic |
| Example | Randomized QuickSort | Primality Testing |
| Repetition | Reduces expected time | Reduces error |

## Randomized QuickSort

### Algorithm

```
ALGORITHM RandomizedQuickSort(A, lo, hi)
    IF lo < hi THEN
        // Random pivot selection
        pivotIndex = Random(lo, hi)
        SWAP(A[pivotIndex], A[hi])

        p = Partition(A, lo, hi)

        RandomizedQuickSort(A, lo, p - 1)
        RandomizedQuickSort(A, p + 1, hi)
    END IF
END

FUNCTION Partition(A, lo, hi)
    pivot = A[hi]
    i = lo - 1

    FOR j = lo TO hi - 1 DO
        IF A[j] <= pivot THEN
            i = i + 1
            SWAP(A[i], A[j])
        END IF
    END FOR

    SWAP(A[i + 1], A[hi])
    RETURN i + 1
END
```

### Analysis

```
Expected Comparisons:
E[C] = sum over all pairs (i,j) of P[i and j are compared]

Two elements are compared only when one is chosen as pivot
before any element between them is chosen.

P[i and j compared] = 2 / (j - i + 1)

E[C] = sum_{i<j} 2/(j-i+1) = sum_{k=1}^{n-1} (n-k) * 2/(k+1)
     = O(n log n)

Expected time: O(n log n)
Worst case: O(n^2) but very unlikely
```

### Why Randomization Helps

```
Deterministic QuickSort:
- Worst case on already-sorted input
- Adversary can construct bad input

Randomized QuickSort:
- No bad input exists (adversary doesn't know random choices)
- Expected O(n log n) for ALL inputs
- Worst case still possible but extremely unlikely
```

## Randomized Selection (QuickSelect)

### Problem

Find the k-th smallest element in unsorted array.

### Algorithm

```
ALGORITHM RandomizedSelect(A, lo, hi, k)
    IF lo == hi THEN
        RETURN A[lo]
    END IF

    // Random pivot
    pivotIndex = Random(lo, hi)
    SWAP(A[pivotIndex], A[hi])
    p = Partition(A, lo, hi)

    // Number of elements in left partition including pivot
    leftSize = p - lo + 1

    IF k == leftSize THEN
        RETURN A[p]  // Pivot is the answer
    ELSE IF k < leftSize THEN
        RETURN RandomizedSelect(A, lo, p - 1, k)
    ELSE
        RETURN RandomizedSelect(A, p + 1, hi, k - leftSize)
    END IF
END

Expected time: O(n) - only recurse on one side!
Worst case: O(n^2)
```

## Miller-Rabin Primality Test

### Fermat's Little Theorem Basis

```
If n is prime and gcd(a, n) = 1:
a^(n-1) = 1 (mod n)

If a^(n-1) != 1 (mod n), then n is DEFINITELY composite.
But some composites also pass (Carmichael numbers).
```

### Miller-Rabin Strengthening

```
For odd n, write n - 1 = 2^r * d where d is odd.

n is probably prime if for random a in [2, n-2]:
1. a^d = 1 (mod n), OR
2. a^(2^j * d) = -1 (mod n) for some j in [0, r-1]

ALGORITHM MillerRabin(n, k)
    IF n < 2 THEN RETURN "Composite"
    IF n == 2 OR n == 3 THEN RETURN "Prime"
    IF n is even THEN RETURN "Composite"

    // Write n-1 = 2^r * d
    d = n - 1
    r = 0
    WHILE d is even DO
        d = d / 2
        r = r + 1
    END WHILE

    // k iterations for error probability (1/4)^k
    FOR i = 1 TO k DO
        a = Random(2, n - 2)
        x = ModExp(a, d, n)

        IF x == 1 OR x == n - 1 THEN
            CONTINUE  // Probably prime for this a
        END IF

        FOR j = 1 TO r - 1 DO
            x = (x * x) MOD n
            IF x == n - 1 THEN
                BREAK  // Probably prime for this a
            END IF
        END FOR

        IF x != n - 1 THEN
            RETURN "Composite"  // Definitely composite
        END IF
    END FOR

    RETURN "Probably Prime"
END

Error probability: <= (1/4)^k
For k = 40: Error < 10^(-24)
```

## Randomized Min-Cut (Karger's Algorithm)

### Problem

Find the minimum cut in an undirected graph.

### Contraction Algorithm

```
ALGORITHM KargerMinCut(G)
    WHILE G has more than 2 vertices DO
        // Pick random edge (u, v)
        e = RandomEdge(G)

        // Contract edge: merge u and v into single vertex
        Contract(G, e)
        // Remove self-loops but keep parallel edges
    END WHILE

    // Two vertices remain; edges between them form a cut
    RETURN number of edges between remaining vertices
END

Single run success probability: >= 2/n^2
```

### Boosting Success Probability

```
Run algorithm n^2 * ln(n) times, return minimum cut found.

Probability of failure in one run: <= 1 - 2/n^2
Probability of failure in all runs: <= (1 - 2/n^2)^(n^2 ln n)
                                   <= e^(-2 ln n)
                                   = 1/n^2

Success probability: >= 1 - 1/n^2

Time: O(n^4 log n) - can be improved to O(n^2 log^3 n)
```

## Skip Lists

### Randomized Data Structure

```
Skip List: Randomized alternative to balanced trees

Structure:
Level 3:       1 -----------------> 9
Level 2:       1 ------> 5 -------> 9
Level 1:       1 -> 3 -> 5 -> 7 -> 9
Level 0:  NULL -> 1 -> 3 -> 5 -> 7 -> 9 -> NULL

Each element promoted to level i+1 with probability 1/2

Expected height: O(log n)
Expected search time: O(log n)
Expected insertion time: O(log n)
```

### Operations

```
FUNCTION SkipListSearch(list, key)
    current = header
    FOR level = maxLevel DOWNTO 0 DO
        WHILE current.forward[level].key < key DO
            current = current.forward[level]
        END WHILE
    END FOR
    current = current.forward[0]
    IF current.key == key THEN
        RETURN current
    ELSE
        RETURN NULL
    END IF
END

FUNCTION SkipListInsert(list, key)
    // Find insert position at each level
    update = array of size maxLevel + 1
    current = header

    FOR level = maxLevel DOWNTO 0 DO
        WHILE current.forward[level].key < key DO
            current = current.forward[level]
        END WHILE
        update[level] = current
    END FOR

    // Determine level for new node (flip coins)
    newLevel = 0
    WHILE Random() < 0.5 AND newLevel < maxLevel DO
        newLevel = newLevel + 1
    END WHILE

    // Create and link new node
    newNode = CreateNode(key, newLevel)
    FOR level = 0 TO newLevel DO
        newNode.forward[level] = update[level].forward[level]
        update[level].forward[level] = newNode
    END FOR
END
```

## Hashing

### Universal Hashing

```
Universal hash family H:
For any x != y in universe U:
P_{h in H}[h(x) == h(y)] <= 1/m

where m = table size

Example family:
h_{a,b}(x) = ((ax + b) mod p) mod m

where p is prime > |U|, a in {1,...,p-1}, b in {0,...,p-1}

Guarantees:
- Expected collisions per key: < n/m (load factor)
- Expected lookup time: O(1 + n/m)
```

### Perfect Hashing

```
Two-level hashing for static dictionary:

Level 1: n keys into n buckets using universal hash
Level 2: For bucket with k_i keys, use table of size k_i^2

Expected space: O(n)
Worst-case lookup: O(1)
```

## Python Implementations

```python
import random

def randomized_quicksort(arr, lo=0, hi=None):
    """Las Vegas randomized QuickSort"""
    if hi is None:
        hi = len(arr) - 1

    if lo < hi:
        # Random pivot
        pivot_idx = random.randint(lo, hi)
        arr[pivot_idx], arr[hi] = arr[hi], arr[pivot_idx]

        # Partition
        pivot = arr[hi]
        i = lo - 1
        for j in range(lo, hi):
            if arr[j] <= pivot:
                i += 1
                arr[i], arr[j] = arr[j], arr[i]
        arr[i + 1], arr[hi] = arr[hi], arr[i + 1]
        p = i + 1

        randomized_quicksort(arr, lo, p - 1)
        randomized_quicksort(arr, p + 1, hi)

    return arr

def mod_exp(base, exp, mod):
    """Fast modular exponentiation"""
    result = 1
    base = base % mod
    while exp > 0:
        if exp % 2 == 1:
            result = (result * base) % mod
        exp = exp >> 1
        base = (base * base) % mod
    return result

def miller_rabin(n, k=40):
    """Monte Carlo primality test"""
    if n < 2:
        return False
    if n == 2 or n == 3:
        return True
    if n % 2 == 0:
        return False

    # Write n-1 = 2^r * d
    d = n - 1
    r = 0
    while d % 2 == 0:
        d //= 2
        r += 1

    # k iterations
    for _ in range(k):
        a = random.randrange(2, n - 1)
        x = mod_exp(a, d, n)

        if x == 1 or x == n - 1:
            continue

        for _ in range(r - 1):
            x = mod_exp(x, 2, n)
            if x == n - 1:
                break
        else:
            return False  # Composite

    return True  # Probably prime

def randomized_select(arr, k):
    """Find k-th smallest element"""
    arr = arr.copy()

    def select(lo, hi, k):
        if lo == hi:
            return arr[lo]

        # Random pivot
        pivot_idx = random.randint(lo, hi)
        arr[pivot_idx], arr[hi] = arr[hi], arr[pivot_idx]

        # Partition
        pivot = arr[hi]
        i = lo - 1
        for j in range(lo, hi):
            if arr[j] <= pivot:
                i += 1
                arr[i], arr[j] = arr[j], arr[i]
        arr[i + 1], arr[hi] = arr[hi], arr[i + 1]
        p = i + 1

        left_size = p - lo + 1

        if k == left_size:
            return arr[p]
        elif k < left_size:
            return select(lo, p - 1, k)
        else:
            return select(p + 1, hi, k - left_size)

    return select(0, len(arr) - 1, k)

# Examples
arr = [3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5]
print(f"QuickSort: {randomized_quicksort(arr.copy())}")
print(f"5th smallest: {randomized_select(arr, 5)}")
print(f"Is 997 prime? {miller_rabin(997)}")
print(f"Is 561 prime? {miller_rabin(561)}")  # Carmichael number
```

## Complexity Summary

| Algorithm | Type | Expected Time | Error/Variance |
|-----------|------|---------------|----------------|
| Randomized QuickSort | Las Vegas | O(n log n) | Worst: O(n^2) rare |
| Randomized Select | Las Vegas | O(n) | Worst: O(n^2) rare |
| Miller-Rabin | Monte Carlo | O(k log^3 n) | Error: (1/4)^k |
| Karger's Min-Cut | Monte Carlo | O(n^2) | Success: 2/n^2 |
| Skip List Operations | Las Vegas | O(log n) | Worst: O(n) rare |

## Important Points

> **Las Vegas: Always correct, random runtime**

> **Monte Carlo: Bounded runtime, may be incorrect**

> **Randomization defeats adversarial input**

> **Error probability can be reduced by repetition**

> **Expected analysis often easier than worst-case**

> **Randomized algorithms often simpler than deterministic counterparts**

## Previous Year Questions

> **UGC-NET June 2023**: What is the difference between Las Vegas and Monte Carlo algorithms?
>
> **Solution**: **Las Vegas** always produces correct output but has random runtime. **Monte Carlo** has guaranteed runtime but may produce incorrect output with bounded probability.

> **UGC-NET Dec 2022**: What is the expected time complexity of Randomized QuickSort?
>
> **Solution**: **O(n log n)**. Random pivot selection ensures balanced partitions on average, avoiding the O(n^2) worst case of deterministic QuickSort.

> **UGC-NET June 2022**: What is the error probability of Miller-Rabin primality test with k iterations?
>
> **Solution**: At most **(1/4)^k**. Each iteration reduces error by factor of 4. With k=40, error < 10^(-24).

> **UGC-NET Dec 2021**: Why does randomization help in algorithm design?
>
> **Solution**: 1) Defeats adversarial input. 2) Often simpler algorithms. 3) Good expected performance for all inputs. 4) Breaks ties without deterministic rules.

---

*Add your own notes below:*
