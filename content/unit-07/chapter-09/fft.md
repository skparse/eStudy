---
title: Fast Fourier Transform
lastUpdated: 2024-01-15
---

# Fast Fourier Transform (FFT)

## Introduction

The **Fast Fourier Transform (FFT)** is an efficient algorithm to compute the Discrete Fourier Transform (DFT) and its inverse. It reduces the complexity from O(n^2) to O(n log n).

```
Applications:
1. Signal processing
2. Polynomial multiplication
3. Large integer multiplication
4. Image processing
5. Data compression
6. Solving differential equations
```

## Discrete Fourier Transform (DFT)

### Definition

```
Given a sequence x = (x_0, x_1, ..., x_{n-1})

DFT produces X = (X_0, X_1, ..., X_{n-1}) where:

X_k = sum_{j=0}^{n-1} x_j * omega_n^{jk}

omega_n = e^{-2*pi*i/n} = cos(2*pi/n) - i*sin(2*pi/n)

omega_n is the nth root of unity (omega_n^n = 1)
```

### Properties of Roots of Unity

```
1. omega_n^n = 1 (nth root of unity)
2. omega_n^{n/2} = -1 (for even n)
3. omega_{2n}^{2k} = omega_n^k (halving property)
4. omega_n^{j+n/2} = -omega_n^j (cancellation)

n = 8 roots of unity (unit circle):
        omega_8^0 = 1
              *
         *         *
            omega_8^2
    *                  *
                 omega_8^1
         *         *
              *
        omega_8^4 = -1
```

### Matrix Form

```
DFT can be written as matrix multiplication:
X = F_n * x

where F_n is the DFT matrix:
F_n[j,k] = omega_n^{jk}

Example for n = 4:
omega_4 = e^{-2*pi*i/4} = e^{-pi*i/2} = -i

F_4 = | 1   1    1    1  |
      | 1  -i   -1    i  |
      | 1  -1    1   -1  |
      | 1   i   -1   -i  |

Direct computation: O(n^2) operations
```

## Inverse DFT

```
x_j = (1/n) * sum_{k=0}^{n-1} X_k * omega_n^{-jk}

Or in matrix form:
x = (1/n) * F_n^{-1} * X

where F_n^{-1}[j,k] = omega_n^{-jk}

Property: F_n^{-1} = (1/n) * conjugate(F_n)
```

## Cooley-Tukey FFT Algorithm

### Divide and Conquer Approach

```
Key insight: Split DFT of size n into two DFTs of size n/2

For even n, split x into:
- Even indices: x_even = (x_0, x_2, x_4, ...)
- Odd indices:  x_odd  = (x_1, x_3, x_5, ...)

X_k = sum_{j=0}^{n/2-1} x_{2j} * omega_n^{2jk}
    + sum_{j=0}^{n/2-1} x_{2j+1} * omega_n^{(2j+1)k}

    = sum_{j=0}^{n/2-1} x_{2j} * omega_{n/2}^{jk}
    + omega_n^k * sum_{j=0}^{n/2-1} x_{2j+1} * omega_{n/2}^{jk}

    = DFT_{n/2}(x_even)_k + omega_n^k * DFT_{n/2}(x_odd)_k
```

### Butterfly Operation

```
For k = 0 to n/2 - 1:
X_k       = E_k + omega_n^k * O_k
X_{k+n/2} = E_k - omega_n^k * O_k

where E = DFT(x_even), O = DFT(x_odd)

Butterfly diagram:
     E_k ----+---------> X_k
             |  omega_n^k
             X
     O_k ----+---------> X_{k+n/2}
                -omega_n^k
```

### Algorithm

```
ALGORITHM FFT(x, n)
    // Base case
    IF n == 1 THEN
        RETURN x
    END IF

    // Split into even and odd
    x_even = (x_0, x_2, ..., x_{n-2})
    x_odd  = (x_1, x_3, ..., x_{n-1})

    // Recursive calls
    E = FFT(x_even, n/2)
    O = FFT(x_odd, n/2)

    // Combine using butterfly
    omega = e^{-2*pi*i/n}
    X = array of size n

    FOR k = 0 TO n/2 - 1 DO
        t = omega^k * O[k]
        X[k] = E[k] + t
        X[k + n/2] = E[k] - t
    END FOR

    RETURN X
END

Time: T(n) = 2T(n/2) + O(n) = O(n log n)
Space: O(n)
```

## Polynomial Multiplication using FFT

### Problem

```
Multiply two polynomials:
A(x) = a_0 + a_1*x + a_2*x^2 + ... + a_{n-1}*x^{n-1}
B(x) = b_0 + b_1*x + b_2*x^2 + ... + b_{n-1}*x^{n-1}

Result: C(x) = A(x) * B(x) has degree 2n-2

Naive: O(n^2) coefficient multiplications
FFT: O(n log n)
```

### FFT-based Multiplication

```
Algorithm:
1. Pad A and B to length 2n (next power of 2)
2. Compute A' = FFT(A) and B' = FFT(B)
3. Point-wise multiply: C'[k] = A'[k] * B'[k] for all k
4. Compute C = IFFT(C')
5. C contains coefficients of product polynomial

Why it works:
- FFT evaluates polynomial at n roots of unity
- Multiplication at evaluation points is O(n)
- IFFT interpolates back to coefficients

Total: O(n log n) + O(n) + O(n log n) = O(n log n)
```

### Example

```
A(x) = 1 + 2x       (coefficients: [1, 2])
B(x) = 3 + 4x       (coefficients: [3, 4])
Expected: (1+2x)(3+4x) = 3 + 10x + 8x^2

Step 1: Pad to length 4
A = [1, 2, 0, 0]
B = [3, 4, 0, 0]

Step 2: FFT(A), FFT(B)
omega_4 = -i
A' = FFT([1,2,0,0]) = [3, 1-2i, -1, 1+2i]
B' = FFT([3,4,0,0]) = [7, 3-4i, -1, 3+4i]

Step 3: Point-wise multiply
C' = A' * B'
C'[0] = 3 * 7 = 21
C'[1] = (1-2i)(3-4i) = 3-4i-6i+8i^2 = 3-10i-8 = -5-10i
C'[2] = (-1)(-1) = 1
C'[3] = (1+2i)(3+4i) = 3+4i+6i+8i^2 = 3+10i-8 = -5+10i

Step 4: IFFT(C')
C = IFFT([-5-10i, 1, -5+10i]) / 4
C = [3, 10, 8, 0]

Result: C(x) = 3 + 10x + 8x^2 ✓
```

## Iterative FFT (In-Place)

### Bit-Reversal Permutation

```
Before iterative FFT, reorder input using bit-reversal:

For n = 8:
Index:    0   1   2   3   4   5   6   7
Binary:  000 001 010 011 100 101 110 111
Reversed:000 100 010 110 001 101 011 111
New idx:  0   4   2   6   1   5   3   7

x[0] x[1] x[2] x[3] x[4] x[5] x[6] x[7]
  |    |    |    |    |    |    |    |
  v    v    v    v    v    v    v    v
x[0] x[4] x[2] x[6] x[1] x[5] x[3] x[7]
```

### Iterative Algorithm

```
ALGORITHM IterativeFFT(x, n)
    // Bit-reversal permutation
    x = BitReverseCopy(x)

    // Log n stages
    FOR s = 1 TO log(n) DO
        m = 2^s
        omega_m = e^{-2*pi*i/m}

        FOR k = 0 TO n-1 STEP m DO
            omega = 1
            FOR j = 0 TO m/2 - 1 DO
                t = omega * x[k + j + m/2]
                u = x[k + j]
                x[k + j] = u + t
                x[k + j + m/2] = u - t
                omega = omega * omega_m
            END FOR
        END FOR
    END FOR

    RETURN x
END

Time: O(n log n)
Space: O(1) extra (in-place)
```

### Visual Representation for n = 8

```
Input after bit-reversal: x[0] x[4] x[2] x[6] x[1] x[5] x[3] x[7]

Stage 1 (m=2):
[x0]--+-->[  ]      [x4]--+-->[  ]      ...
      X                   X
[x4]--+-->[  ]      [x1]--+-->[  ]

Stage 2 (m=4):
[  ]--+-->[  ]
      X
[  ]--+-->[  ]
[  ]--+-->[  ]
      X
[  ]--+-->[  ]

Stage 3 (m=8):
4 butterfly pairs spanning full array

Output: X[0] X[1] X[2] X[3] X[4] X[5] X[6] X[7]
```

## Python Implementation

```python
import cmath
import math

def fft_recursive(x):
    """Recursive FFT implementation"""
    n = len(x)
    if n == 1:
        return x

    # Split into even and odd
    even = fft_recursive(x[0::2])
    odd = fft_recursive(x[1::2])

    # Combine
    omega_n = cmath.exp(-2j * cmath.pi / n)
    omega = 1
    result = [0] * n

    for k in range(n // 2):
        t = omega * odd[k]
        result[k] = even[k] + t
        result[k + n // 2] = even[k] - t
        omega *= omega_n

    return result

def ifft_recursive(X):
    """Inverse FFT"""
    n = len(X)
    # Conjugate, apply FFT, conjugate, divide by n
    x = fft_recursive([complex(z).conjugate() for z in X])
    return [z.conjugate() / n for z in x]

def bit_reverse(n, bits):
    """Reverse bits of n"""
    result = 0
    for _ in range(bits):
        result = (result << 1) | (n & 1)
        n >>= 1
    return result

def fft_iterative(x):
    """Iterative FFT with bit-reversal"""
    n = len(x)
    bits = int(math.log2(n))

    # Bit-reversal permutation
    result = [0] * n
    for i in range(n):
        result[bit_reverse(i, bits)] = x[i]

    # FFT stages
    length = 2
    while length <= n:
        omega_n = cmath.exp(-2j * cmath.pi / length)
        for start in range(0, n, length):
            omega = 1
            for j in range(length // 2):
                t = omega * result[start + j + length // 2]
                u = result[start + j]
                result[start + j] = u + t
                result[start + j + length // 2] = u - t
                omega *= omega_n
        length *= 2

    return result

def multiply_polynomials(a, b):
    """Multiply polynomials using FFT"""
    # Pad to next power of 2 >= len(a) + len(b)
    n = 1
    while n < len(a) + len(b):
        n *= 2

    # Pad with zeros
    a_padded = a + [0] * (n - len(a))
    b_padded = b + [0] * (n - len(b))

    # FFT
    a_fft = fft_iterative(a_padded)
    b_fft = fft_iterative(b_padded)

    # Point-wise multiply
    c_fft = [a_fft[i] * b_fft[i] for i in range(n)]

    # IFFT
    c = ifft_recursive(c_fft)

    # Extract real parts (round to integers if needed)
    return [round(z.real) for z in c[:len(a) + len(b) - 1]]

# Examples
print("FFT Example:")
x = [1, 2, 3, 4]
X = fft_recursive(x)
print(f"x = {x}")
print(f"FFT(x) = {[f'{z:.2f}' for z in X]}")

x_back = ifft_recursive(X)
print(f"IFFT(FFT(x)) = {[f'{z.real:.2f}' for z in x_back]}")

print("\nPolynomial Multiplication:")
# (1 + 2x) * (3 + 4x) = 3 + 10x + 8x^2
a = [1, 2]  # 1 + 2x
b = [3, 4]  # 3 + 4x
c = multiply_polynomials(a, b)
print(f"({a}) * ({b}) = {c}")  # [3, 10, 8]
```

## Complexity Analysis

| Operation | Time | Space |
|-----------|------|-------|
| Naive DFT | O(n^2) | O(n) |
| FFT (recursive) | O(n log n) | O(n log n) |
| FFT (iterative) | O(n log n) | O(1) extra |
| IFFT | O(n log n) | Same as FFT |
| Polynomial multiply | O(n log n) | O(n) |

## Applications

### 1. Signal Processing

```
- Audio/video compression
- Noise filtering
- Spectrum analysis
```

### 2. Large Integer Multiplication

```
Multiply two n-digit numbers in O(n log n):
- Treat digits as polynomial coefficients
- Use FFT-based polynomial multiplication
- Handle carries

Example: Schonhage-Strassen algorithm
```

### 3. Pattern Matching

```
Find pattern P in text T using convolution:
- O(n log n) instead of O(nm)
```

## Important Points

> **FFT reduces DFT from O(n^2) to O(n log n)**

> **Based on divide-and-conquer using roots of unity**

> **n must be power of 2 (pad if necessary)**

> **Butterfly operation combines subproblems**

> **Enables O(n log n) polynomial multiplication**

> **Cooley-Tukey is the most common FFT algorithm**

## Previous Year Questions

> **UGC-NET June 2023**: What is the time complexity of Fast Fourier Transform?
>
> **Solution**: **O(n log n)**, compared to O(n^2) for naive DFT. This is achieved through divide-and-conquer.

> **UGC-NET Dec 2022**: What is the primary application of FFT in algorithm design?
>
> **Solution**: **Polynomial multiplication** in O(n log n) time, which enables fast multiplication of large integers and convolution operations.

> **UGC-NET June 2022**: What are the roots of unity used in FFT?
>
> **Solution**: **omega_n = e^(-2*pi*i/n)** are the nth roots of unity. They satisfy omega_n^n = 1 and have special properties that enable the divide-and-conquer approach.

> **UGC-NET Dec 2021**: Why must n be a power of 2 in the standard FFT algorithm?
>
> **Solution**: The Cooley-Tukey FFT requires **splitting the input in half recursively**. Power of 2 ensures we can always split evenly until base case of size 1.

---

*Add your own notes below:*
