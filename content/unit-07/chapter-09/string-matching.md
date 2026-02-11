---
title: String Matching Algorithms
lastUpdated: 2024-01-15
---

# String Matching Algorithms

## Introduction

**String matching** (pattern matching) is the problem of finding all occurrences of a pattern string P in a text string T.

```
Text T:    "ABABDABACDABABCABAB"
Pattern P: "ABABC"

Output: Pattern found at position 10 (0-indexed)
        "ABABDABACDABABCABAB"
                  ^^^^^
```

## Notation

```
n = length of text T
m = length of pattern P
Sigma = alphabet (set of characters)
|Sigma| = alphabet size

Typical values:
- DNA: |Sigma| = 4 (A, C, G, T)
- English: |Sigma| = 26
- ASCII: |Sigma| = 128
```

## Naive (Brute Force) Algorithm

### Algorithm

```
ALGORITHM NaiveSearch(T, P)
    n = Length(T)
    m = Length(P)

    FOR s = 0 TO n - m DO
        match = TRUE
        FOR j = 0 TO m - 1 DO
            IF T[s + j] != P[j] THEN
                match = FALSE
                BREAK
            END IF
        END FOR
        IF match THEN
            OUTPUT "Pattern found at shift s"
        END IF
    END FOR
END

Time: O((n - m + 1) * m) = O(nm) worst case
Space: O(1)
```

### Example

```
T = "AABAACAADAABAABA"
P = "AABA"

s=0:  AABA ACAADAABAABA   Match at 0? Yes
s=1:  A|ABA|CAADAABAABA   Match at 1? No (B vs A)
s=2:  AA|BAAC|AADAABAABA  Match at 2? No (A vs B)
...
s=9:  AABAACAAD|AABA|ABA  Match at 9? Yes
s=12: AABAACAADAAB|AABA   Match at 12? Yes

Output: 0, 9, 12
```

## Rabin-Karp Algorithm

### Concept

Use **hashing** to compare pattern with text windows. Only do character-by-character comparison when hashes match.

### Rolling Hash

```
Hash function for string S of length m:
h(S) = (S[0] * d^(m-1) + S[1] * d^(m-2) + ... + S[m-1]) mod q

d = radix (number of characters in alphabet)
q = prime number (to reduce hash collisions)

Rolling hash: Update hash in O(1) when sliding window

h(T[s+1..s+m]) = (d * (h(T[s..s+m-1]) - T[s] * d^(m-1)) + T[s+m]) mod q
```

### Algorithm

```
ALGORITHM RabinKarp(T, P, d, q)
    n = Length(T)
    m = Length(P)
    h = d^(m-1) mod q  // Precompute

    // Compute hash of pattern and first window
    p_hash = 0  // Pattern hash
    t_hash = 0  // Text window hash

    FOR i = 0 TO m - 1 DO
        p_hash = (d * p_hash + P[i]) MOD q
        t_hash = (d * t_hash + T[i]) MOD q
    END FOR

    // Slide pattern over text
    FOR s = 0 TO n - m DO
        IF p_hash == t_hash THEN
            // Verify character by character (spurious hit check)
            IF T[s..s+m-1] == P THEN
                OUTPUT "Pattern found at shift s"
            END IF
        END IF

        // Compute hash for next window
        IF s < n - m THEN
            t_hash = (d * (t_hash - T[s] * h) + T[s + m]) MOD q
            IF t_hash < 0 THEN
                t_hash = t_hash + q
            END IF
        END IF
    END FOR
END

Time: O(n + m) average, O(nm) worst case (many spurious hits)
Space: O(1)
```

### Example

```
T = "31415926535"
P = "26"
d = 10, q = 13

Pattern hash: (2*10 + 6) mod 13 = 26 mod 13 = 0

Window hashes:
"31": (3*10 + 1) mod 13 = 5
"14": (10*(31-3*10) + 4) mod 13 = (10*1 + 4) mod 13 = 1
"41": (10*(14-1*10) + 1) mod 13 = (10*4 + 1) mod 13 = 2
"15": (10*(41-4*10) + 5) mod 13 = (10*1 + 5) mod 13 = 2
"59": (10*(15-1*10) + 9) mod 13 = (10*5 + 9) mod 13 = 7
"92": (10*(59-5*10) + 2) mod 13 = (10*9 + 2) mod 13 = 1
"26": (10*(92-9*10) + 6) mod 13 = (10*2 + 6) mod 13 = 0 -> MATCH!

Verify "26" == "26"? Yes! Pattern found at position 6
```

## KMP (Knuth-Morris-Pratt) Algorithm

### Concept

Precompute a **failure function** (prefix table) to avoid re-comparing characters already known to match.

### Failure Function (LPS Array)

```
LPS[i] = length of longest proper prefix of P[0..i]
         that is also a suffix of P[0..i]

Example: P = "ABABCABAB"
Index:     0 1 2 3 4 5 6 7 8
Pattern:   A B A B C A B A B
LPS:       0 0 1 2 0 1 2 3 4

Explanation:
LPS[0] = 0 (no proper prefix for single char)
LPS[1] = 0 ("AB" - no prefix = suffix)
LPS[2] = 1 ("ABA" - "A" is prefix and suffix)
LPS[3] = 2 ("ABAB" - "AB" is prefix and suffix)
LPS[4] = 0 ("ABABC" - no match)
LPS[5] = 1 ("ABABCA" - "A" matches)
LPS[6] = 2 ("ABABCAB" - "AB" matches)
LPS[7] = 3 ("ABABCABA" - "ABA" matches)
LPS[8] = 4 ("ABABCABAB" - "ABAB" matches)
```

### Computing LPS Array

```
ALGORITHM ComputeLPS(P)
    m = Length(P)
    LPS = Array of size m
    LPS[0] = 0
    len = 0  // Length of previous longest prefix suffix
    i = 1

    WHILE i < m DO
        IF P[i] == P[len] THEN
            len = len + 1
            LPS[i] = len
            i = i + 1
        ELSE
            IF len != 0 THEN
                len = LPS[len - 1]  // Fall back
            ELSE
                LPS[i] = 0
                i = i + 1
            END IF
        END IF
    END WHILE

    RETURN LPS
END
```

### KMP Search Algorithm

```
ALGORITHM KMPSearch(T, P)
    n = Length(T)
    m = Length(P)
    LPS = ComputeLPS(P)

    i = 0  // Index for T
    j = 0  // Index for P

    WHILE i < n DO
        IF P[j] == T[i] THEN
            i = i + 1
            j = j + 1
        END IF

        IF j == m THEN
            OUTPUT "Pattern found at index " + (i - j)
            j = LPS[j - 1]  // Continue searching
        ELSE IF i < n AND P[j] != T[i] THEN
            IF j != 0 THEN
                j = LPS[j - 1]  // Use failure function
            ELSE
                i = i + 1
            END IF
        END IF
    END WHILE
END

Time: O(n + m)
Space: O(m) for LPS array
```

### KMP Example

```
T = "ABABDABACDABABCABAB"
P = "ABABCABAB"
LPS = [0, 0, 1, 2, 0, 1, 2, 3, 4]

i=0, j=0: T[0]=A, P[0]=A, match, i=1, j=1
i=1, j=1: T[1]=B, P[1]=B, match, i=2, j=2
i=2, j=2: T[2]=A, P[2]=A, match, i=3, j=3
i=3, j=3: T[3]=B, P[3]=B, match, i=4, j=4
i=4, j=4: T[4]=D, P[4]=C, mismatch!
          j = LPS[3] = 2, stay at i=4

i=4, j=2: T[4]=D, P[2]=A, mismatch!
          j = LPS[1] = 0

i=4, j=0: T[4]=D, P[0]=A, mismatch!
          i = 5

... continue until match found at position 10
```

## Boyer-Moore Algorithm

### Concept

Use two heuristics to skip portions of text:
1. **Bad Character Rule**: Skip based on mismatched character
2. **Good Suffix Rule**: Skip based on matched suffix

### Bad Character Rule

```
When mismatch occurs at position j in pattern:
- Let c = mismatched character in text
- Shift pattern to align rightmost occurrence of c in pattern with position

Bad Character Table:
For each character c in alphabet:
BC[c] = rightmost position of c in P, or -1 if not present

Example: P = "GCAGAGAG"
BC['G'] = 7
BC['A'] = 6
BC['C'] = 1
BC[other] = -1

Shift = j - BC[c] (or shift by j+1 if BC[c] = -1 or BC[c] > j)
```

### Good Suffix Rule

```
When mismatch occurs after matching suffix s:
- If s appears elsewhere in pattern, align it
- Otherwise, align longest prefix of pattern that is suffix of s

More complex preprocessing, but powerful skip potential
```

### Simplified Boyer-Moore (Bad Character Only)

```
ALGORITHM BoyerMooreBadChar(T, P)
    n = Length(T)
    m = Length(P)
    BC = BadCharacterTable(P)

    s = 0  // Shift
    WHILE s <= n - m DO
        j = m - 1

        WHILE j >= 0 AND P[j] == T[s + j] DO
            j = j - 1
        END WHILE

        IF j < 0 THEN
            OUTPUT "Pattern found at shift s"
            s = s + 1  // Or use good suffix shift
        ELSE
            shift = j - BC[T[s + j]]
            IF shift < 1 THEN shift = 1
            s = s + shift
        END IF
    END WHILE
END

Time: O(nm) worst case, O(n/m) best case (sublinear!)
Space: O(|Sigma| + m)
```

## Comparison of Algorithms

| Algorithm | Preprocessing | Searching | Best Case | Worst Case |
|-----------|--------------|-----------|-----------|------------|
| Naive | O(1) | O(nm) | O(n) | O(nm) |
| Rabin-Karp | O(m) | O(n) avg | O(n+m) | O(nm) |
| KMP | O(m) | O(n) | O(n) | O(n) |
| Boyer-Moore | O(m + |Sigma|) | O(n) avg | O(n/m) | O(nm) |

## Python Implementations

```python
def naive_search(text, pattern):
    """Naive string matching"""
    n, m = len(text), len(pattern)
    positions = []
    for s in range(n - m + 1):
        if text[s:s+m] == pattern:
            positions.append(s)
    return positions

def rabin_karp(text, pattern, d=256, q=101):
    """Rabin-Karp with rolling hash"""
    n, m = len(text), len(pattern)
    h = pow(d, m-1, q)  # d^(m-1) mod q
    p_hash = 0
    t_hash = 0
    positions = []

    # Initial hash values
    for i in range(m):
        p_hash = (d * p_hash + ord(pattern[i])) % q
        t_hash = (d * t_hash + ord(text[i])) % q

    # Slide pattern
    for s in range(n - m + 1):
        if p_hash == t_hash:
            if text[s:s+m] == pattern:
                positions.append(s)

        if s < n - m:
            t_hash = (d * (t_hash - ord(text[s]) * h) + ord(text[s + m])) % q
            if t_hash < 0:
                t_hash += q

    return positions

def compute_lps(pattern):
    """Compute LPS array for KMP"""
    m = len(pattern)
    lps = [0] * m
    length = 0
    i = 1

    while i < m:
        if pattern[i] == pattern[length]:
            length += 1
            lps[i] = length
            i += 1
        else:
            if length != 0:
                length = lps[length - 1]
            else:
                lps[i] = 0
                i += 1
    return lps

def kmp_search(text, pattern):
    """KMP string matching"""
    n, m = len(text), len(pattern)
    lps = compute_lps(pattern)
    positions = []

    i = j = 0
    while i < n:
        if pattern[j] == text[i]:
            i += 1
            j += 1

        if j == m:
            positions.append(i - j)
            j = lps[j - 1]
        elif i < n and pattern[j] != text[i]:
            if j != 0:
                j = lps[j - 1]
            else:
                i += 1

    return positions

# Test
text = "ABABDABACDABABCABAB"
pattern = "ABAB"
print(f"Naive: {naive_search(text, pattern)}")
print(f"Rabin-Karp: {rabin_karp(text, pattern)}")
print(f"KMP: {kmp_search(text, pattern)}")
```

## Important Points

> **Naive algorithm: O(nm) worst case, simple but slow**

> **Rabin-Karp: O(n+m) average using rolling hash**

> **KMP: O(n+m) guaranteed using failure function (LPS)**

> **Boyer-Moore: O(n/m) best case, sublinear search possible**

> **KMP is preferred when pattern changes frequently**

> **Boyer-Moore excels with long patterns and large alphabets**

## Previous Year Questions

> **UGC-NET June 2023**: What is the time complexity of KMP string matching algorithm?
>
> **Solution**: **O(n + m)** where n is text length and m is pattern length. O(m) for preprocessing LPS array, O(n) for searching.

> **UGC-NET Dec 2022**: What is the purpose of the LPS array in KMP algorithm?
>
> **Solution**: The LPS (Longest Proper Prefix which is also Suffix) array stores the length of longest prefix that is also suffix for each position. It helps **avoid re-comparing characters** that are already known to match.

> **UGC-NET June 2022**: Calculate the LPS array for pattern "AAACAAAA".
>
> **Solution**: Pattern: A A A C A A A A
                LPS:     0 1 2 0 1 2 3 3

> **UGC-NET Dec 2021**: What advantage does Boyer-Moore have over KMP?
>
> **Solution**: Boyer-Moore can achieve **sublinear time O(n/m)** in the best case by skipping portions of text, while KMP always takes O(n). Boyer-Moore is typically faster for long patterns and large alphabets.

---

*Add your own notes below:*
