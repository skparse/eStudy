---
title: Number Theoretic Algorithms
lastUpdated: 2024-01-15
---

# Number Theoretic Algorithms

## Introduction

**Number theoretic algorithms** are algorithms that operate on integers and rely on properties from number theory. They are fundamental to cryptography, coding theory, and computer algebra.

```
Key Areas:
1. GCD and Extended Euclidean Algorithm
2. Modular Arithmetic
3. Primality Testing
4. Modular Exponentiation
5. RSA Cryptography
```

## Greatest Common Divisor (GCD)

### Definition

```
GCD(a, b) = largest integer d that divides both a and b

Examples:
GCD(12, 18) = 6
GCD(48, 36) = 12
GCD(17, 5) = 1 (coprime)
```

### Euclidean Algorithm

```
Based on: GCD(a, b) = GCD(b, a mod b)

Algorithm:
GCD(a, b):
    while b != 0:
        temp = b
        b = a mod b
        a = temp
    return a

Example: GCD(48, 18)
Step 1: GCD(48, 18) = GCD(18, 48 mod 18) = GCD(18, 12)
Step 2: GCD(18, 12) = GCD(12, 18 mod 12) = GCD(12, 6)
Step 3: GCD(12, 6) = GCD(6, 12 mod 6) = GCD(6, 0)
Result: GCD = 6
```

### Pseudocode

```
ALGORITHM EuclideanGCD(a, b)
    WHILE b != 0 DO
        r = a MOD b
        a = b
        b = r
    END WHILE
    RETURN a
END

Time Complexity: O(log(min(a, b)))
Space Complexity: O(1)
```

## Extended Euclidean Algorithm

### Definition

Find integers x and y such that: **ax + by = GCD(a, b)**

```
Extended GCD(a, b) returns (d, x, y) where:
- d = GCD(a, b)
- ax + by = d

Example: a = 30, b = 20
GCD(30, 20) = 10
30(1) + 20(-1) = 10
So x = 1, y = -1
```

### Algorithm

```
ALGORITHM ExtendedGCD(a, b)
    IF b == 0 THEN
        RETURN (a, 1, 0)  // a*1 + 0*0 = a
    END IF

    (d, x1, y1) = ExtendedGCD(b, a MOD b)

    // From: b*x1 + (a mod b)*y1 = d
    // Since: a mod b = a - floor(a/b)*b
    // We get: a*y1 + b*(x1 - floor(a/b)*y1) = d

    x = y1
    y = x1 - (a DIV b) * y1

    RETURN (d, x, y)
END
```

### Step-by-Step Example

```
ExtendedGCD(30, 20):

Call stack:
ExtendedGCD(30, 20)
  -> ExtendedGCD(20, 10)
       -> ExtendedGCD(10, 0)
            RETURN (10, 1, 0)

Backtrack:
ExtendedGCD(10, 0) returns (10, 1, 0)
  10 = 10*1 + 0*0 ✓

ExtendedGCD(20, 10):
  x = 0, y = 1 - (20/10)*0 = 1
  returns (10, 0, 1)
  20*0 + 10*1 = 10 ✓

ExtendedGCD(30, 20):
  x = 1, y = 0 - (30/20)*1 = -1
  returns (10, 1, -1)
  30*1 + 20*(-1) = 10 ✓
```

## Modular Arithmetic

### Basic Properties

```
(a + b) mod n = ((a mod n) + (b mod n)) mod n
(a - b) mod n = ((a mod n) - (b mod n) + n) mod n
(a * b) mod n = ((a mod n) * (b mod n)) mod n
(a^k) mod n = ((a mod n)^k) mod n

Examples:
(17 + 23) mod 10 = (7 + 3) mod 10 = 0
(17 * 23) mod 10 = (7 * 3) mod 10 = 1
```

### Modular Inverse

```
Modular inverse of a modulo n:
a^(-1) mod n = x such that (a * x) mod n = 1

Exists if and only if GCD(a, n) = 1

Finding inverse using Extended GCD:
If ax + ny = 1 (GCD = 1), then x mod n = a^(-1) mod n

Example: Find 3^(-1) mod 7
ExtendedGCD(3, 7): 3*5 + 7*(-2) = 1
So 3^(-1) mod 7 = 5
Verify: (3 * 5) mod 7 = 15 mod 7 = 1 ✓
```

## Fast Modular Exponentiation

### Problem

Compute a^b mod n efficiently for large b.

### Binary Exponentiation (Square and Multiply)

```
Based on:
a^b = a^(b/2) * a^(b/2)     if b is even
a^b = a * a^((b-1)/2) * a^((b-1)/2)  if b is odd

Time: O(log b) multiplications
```

### Algorithm

```
ALGORITHM ModularExponentiation(a, b, n)
    result = 1
    a = a MOD n

    WHILE b > 0 DO
        IF b is odd THEN
            result = (result * a) MOD n
        END IF
        b = b DIV 2
        a = (a * a) MOD n
    END WHILE

    RETURN result
END
```

### Example: 3^13 mod 7

```
b = 13 = 1101 in binary

a = 3, result = 1

Step 1: b = 13 (odd)
  result = (1 * 3) mod 7 = 3
  b = 6, a = 3^2 mod 7 = 2

Step 2: b = 6 (even)
  b = 3, a = 2^2 mod 7 = 4

Step 3: b = 3 (odd)
  result = (3 * 4) mod 7 = 5
  b = 1, a = 4^2 mod 7 = 2

Step 4: b = 1 (odd)
  result = (5 * 2) mod 7 = 3
  b = 0

Final: 3^13 mod 7 = 3
```

## Primality Testing

### Trial Division

```
ALGORITHM IsPrime_TrialDivision(n)
    IF n < 2 THEN RETURN FALSE
    IF n == 2 THEN RETURN TRUE
    IF n is even THEN RETURN FALSE

    FOR i = 3 TO sqrt(n) STEP 2 DO
        IF n MOD i == 0 THEN
            RETURN FALSE
        END IF
    END FOR

    RETURN TRUE
END

Time: O(sqrt(n))
```

### Fermat Primality Test

```
Fermat's Little Theorem:
If p is prime and GCD(a, p) = 1, then a^(p-1) mod p = 1

Test: Pick random a, check if a^(n-1) mod n = 1
- If not 1, n is definitely composite
- If 1, n is probably prime

ALGORITHM FermatTest(n, k)  // k iterations
    IF n < 4 THEN RETURN n == 2 OR n == 3

    FOR i = 1 TO k DO
        a = random(2, n-2)
        IF ModularExp(a, n-1, n) != 1 THEN
            RETURN FALSE  // Definitely composite
        END IF
    END FOR

    RETURN TRUE  // Probably prime
END

Problem: Carmichael numbers fool this test!
```

### Miller-Rabin Primality Test

```
More reliable probabilistic test

For odd n-1 = 2^r * d (d odd):
n is probably prime if for random a:
- a^d mod n = 1, OR
- a^(2^j * d) mod n = n-1 for some j in [0, r-1]

ALGORITHM MillerRabin(n, k)
    IF n < 2 THEN RETURN FALSE
    IF n == 2 OR n == 3 THEN RETURN TRUE
    IF n is even THEN RETURN FALSE

    // Write n-1 = 2^r * d
    d = n - 1
    r = 0
    WHILE d is even DO
        d = d / 2
        r = r + 1
    END WHILE

    FOR i = 1 TO k DO
        a = random(2, n-2)
        x = ModularExp(a, d, n)

        IF x == 1 OR x == n-1 THEN
            CONTINUE  // Pass this round
        END IF

        composite = TRUE
        FOR j = 1 TO r-1 DO
            x = (x * x) MOD n
            IF x == n-1 THEN
                composite = FALSE
                BREAK
            END IF
        END FOR

        IF composite THEN RETURN FALSE
    END FOR

    RETURN TRUE  // Probably prime
END

Error probability: at most (1/4)^k
```

## RSA Algorithm

### Key Generation

```
1. Choose two large primes p and q
2. Compute n = p * q
3. Compute phi(n) = (p-1) * (q-1)
4. Choose e such that GCD(e, phi(n)) = 1
5. Compute d = e^(-1) mod phi(n)

Public key: (n, e)
Private key: (n, d)
```

### Encryption and Decryption

```
Encryption: c = m^e mod n
Decryption: m = c^d mod n

Why it works:
c^d = (m^e)^d = m^(ed) mod n

Since ed = 1 mod phi(n), we have ed = 1 + k*phi(n)
By Euler's theorem: m^phi(n) = 1 mod n (when GCD(m,n)=1)
Therefore: m^(ed) = m * (m^phi(n))^k = m * 1 = m mod n
```

### Example

```
Key Generation:
p = 61, q = 53
n = 61 * 53 = 3233
phi(n) = 60 * 52 = 3120
e = 17 (GCD(17, 3120) = 1)
d = 17^(-1) mod 3120 = 2753

Public key: (3233, 17)
Private key: (3233, 2753)

Encryption (message m = 65):
c = 65^17 mod 3233 = 2790

Decryption:
m = 2790^2753 mod 3233 = 65
```

## Python Implementation

```python
def extended_gcd(a, b):
    """Extended Euclidean Algorithm"""
    if b == 0:
        return a, 1, 0
    d, x1, y1 = extended_gcd(b, a % b)
    x = y1
    y = x1 - (a // b) * y1
    return d, x, y

def mod_inverse(a, n):
    """Find modular inverse of a mod n"""
    d, x, _ = extended_gcd(a, n)
    if d != 1:
        return None  # No inverse exists
    return x % n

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

def miller_rabin(n, k=10):
    """Miller-Rabin primality test"""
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

    import random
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
            return False

    return True

# RSA Example
def generate_rsa_keys(p, q):
    n = p * q
    phi_n = (p - 1) * (q - 1)

    # Choose e
    e = 65537  # Common choice
    while extended_gcd(e, phi_n)[0] != 1:
        e += 2

    # Compute d
    d = mod_inverse(e, phi_n)

    return (n, e), (n, d)

def rsa_encrypt(m, public_key):
    n, e = public_key
    return mod_exp(m, e, n)

def rsa_decrypt(c, private_key):
    n, d = private_key
    return mod_exp(c, d, n)

# Example usage
print(f"GCD(48, 18) = {extended_gcd(48, 18)[0]}")
print(f"3^(-1) mod 7 = {mod_inverse(3, 7)}")
print(f"3^13 mod 7 = {mod_exp(3, 13, 7)}")
print(f"Is 997 prime? {miller_rabin(997)}")

# RSA
pub, priv = generate_rsa_keys(61, 53)
message = 65
encrypted = rsa_encrypt(message, pub)
decrypted = rsa_decrypt(encrypted, priv)
print(f"RSA: {message} -> {encrypted} -> {decrypted}")
```

## Complexity Summary

| Algorithm | Time Complexity | Space |
|-----------|----------------|-------|
| Euclidean GCD | O(log(min(a,b))) | O(1) |
| Extended GCD | O(log(min(a,b))) | O(log n) recursive |
| Modular Exp | O(log b) | O(1) |
| Trial Division | O(sqrt(n)) | O(1) |
| Miller-Rabin | O(k * log^3 n) | O(1) |
| RSA Encryption | O(log e * log^2 n) | O(1) |

## Important Points

> **Euclidean Algorithm: GCD(a,b) = GCD(b, a mod b)**

> **Extended GCD finds x, y such that ax + by = GCD(a,b)**

> **Modular inverse exists only if GCD(a,n) = 1**

> **Fast exponentiation: square-and-multiply in O(log b)**

> **Miller-Rabin is probabilistic but very reliable**

> **RSA security relies on difficulty of factoring large n**

## Previous Year Questions

> **UGC-NET June 2023**: What is the time complexity of Euclidean algorithm for computing GCD(a, b)?
>
> **Solution**: **O(log(min(a, b)))** - the algorithm reduces the problem size by at least half every two iterations.

> **UGC-NET Dec 2022**: When does the modular inverse of a modulo n exist?
>
> **Solution**: The modular inverse exists if and only if **GCD(a, n) = 1** (a and n are coprime).

> **UGC-NET June 2022**: What is the basis of RSA encryption security?
>
> **Solution**: RSA security is based on the **difficulty of factoring large numbers** into their prime factors.

> **UGC-NET Dec 2021**: Calculate 5^117 mod 19 using fast exponentiation.
>
> **Solution**: Use square-and-multiply. Since 117 = 64 + 32 + 16 + 4 + 1, compute successive squares of 5 mod 19 and multiply selected results. **Answer: 1** (since 5^18 = 1 mod 19 by Fermat's theorem, and 117 = 6*18 + 9).

---

*Add your own notes below:*
