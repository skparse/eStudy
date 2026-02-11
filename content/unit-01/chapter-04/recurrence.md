---
title: Recurrence Relations
lastUpdated: 2024-01-15
---

# Recurrence Relations

## Definition

A **recurrence relation** defines a sequence where each term is expressed as a function of previous terms.

**General form:** a_n = f(a_{n-1}, a_{n-2}, ..., a_{n-k})

**Example:** Fibonacci sequence
```
F(n) = F(n-1) + F(n-2)
F(0) = 0, F(1) = 1
Sequence: 0, 1, 1, 2, 3, 5, 8, 13, 21, ...
```

## Types of Recurrence Relations

| Type | Form | Example |
|------|------|---------|
| Linear | a_n = c1*a_{n-1} + c2*a_{n-2} + ... | Fibonacci |
| Homogeneous | No constant term | a_n = 2a_{n-1} |
| Non-homogeneous | Has constant/function term | a_n = 2a_{n-1} + 3 |
| First-order | Depends on a_{n-1} only | a_n = 3a_{n-1} + 1 |
| Second-order | Depends on a_{n-1} and a_{n-2} | Fibonacci |

## Solving First-Order Linear Recurrences

### Form: a_n = c * a_{n-1} (Homogeneous)

**Solution:** a_n = c^n * a_0

**Example:**
```
a_n = 2a_{n-1}, a_0 = 3
Solution: a_n = 2^n * 3
```

### Form: a_n = c * a_{n-1} + d (Non-homogeneous)

**Method 1: Find particular solution**
```
General solution = Homogeneous solution + Particular solution
a_n = A*c^n + d/(1-c)  [when c != 1]
```

**Method 2: Iteration**
```
a_n = c*a_{n-1} + d
    = c(c*a_{n-2} + d) + d
    = c^2*a_{n-2} + cd + d
    ...
    = c^n*a_0 + d(c^{n-1} + c^{n-2} + ... + 1)
    = c^n*a_0 + d(c^n - 1)/(c - 1)
```

**Example:**
```
a_n = 3a_{n-1} + 2, a_0 = 1
Solution: a_n = 3^n * 1 + 2(3^n - 1)/(3-1)
        = 3^n + (3^n - 1)
        = 2*3^n - 1
Verify: a_1 = 3(1) + 2 = 5, and 2*3 - 1 = 5 ✓
```

## Solving Second-Order Linear Homogeneous Recurrences

### Form: a_n = c1*a_{n-1} + c2*a_{n-2}

**Step 1:** Write characteristic equation
```
r^2 = c1*r + c2
r^2 - c1*r - c2 = 0
```

**Step 2:** Find roots r1 and r2

**Step 3:** Write general solution based on roots

| Root Type | General Solution |
|-----------|-----------------|
| Distinct real roots (r1 != r2) | a_n = A*r1^n + B*r2^n |
| Repeated root (r1 = r2 = r) | a_n = (A + Bn)*r^n |
| Complex roots (r = a +/- bi) | a_n = s^n(A*cos(n*theta) + B*sin(n*theta)) |

where s = |r| and theta = arctan(b/a)

**Step 4:** Use initial conditions to find A and B

### Example: Fibonacci Numbers

```
F(n) = F(n-1) + F(n-2), F(0) = 0, F(1) = 1

Characteristic equation: r^2 = r + 1
r^2 - r - 1 = 0

Roots: r = (1 +/- sqrt(5))/2
r1 = (1 + sqrt(5))/2 = phi (golden ratio) ≈ 1.618
r2 = (1 - sqrt(5))/2 = psi ≈ -0.618

General solution: F(n) = A*phi^n + B*psi^n

Using F(0) = 0: A + B = 0, so B = -A
Using F(1) = 1: A*phi - A*psi = 1
                A(phi - psi) = 1
                A*sqrt(5) = 1
                A = 1/sqrt(5)

Final: F(n) = (phi^n - psi^n)/sqrt(5)
           = ((1+sqrt(5))^n - (1-sqrt(5))^n)/(2^n * sqrt(5))
```

### Example: Repeated Root

```
a_n = 4a_{n-1} - 4a_{n-2}, a_0 = 1, a_1 = 4

Characteristic: r^2 - 4r + 4 = 0
(r - 2)^2 = 0
Repeated root: r = 2

General solution: a_n = (A + Bn)*2^n

Using a_0 = 1: A = 1
Using a_1 = 4: (1 + B)*2 = 4, so B = 1

Solution: a_n = (1 + n)*2^n
```

## Solving Non-Homogeneous Recurrences

### Form: a_n = c1*a_{n-1} + c2*a_{n-2} + f(n)

**Solution = Homogeneous solution + Particular solution**

### Finding Particular Solutions

| f(n) | Try p_n = |
|------|-----------|
| Constant d | A (constant) |
| n | An + B |
| n^2 | An^2 + Bn + C |
| r^n | A*r^n |
| r^n * n | (An + B)*r^n |

**Note:** If f(n) is solution of homogeneous, multiply by n.

### Example

```
a_n = 2a_{n-1} + 3^n, a_0 = 1

Homogeneous: a_n^(h) = A*2^n

Particular: Try p_n = B*3^n
B*3^n = 2*B*3^{n-1} + 3^n
B*3^n = (2B/3)*3^n + 3^n
B = 2B/3 + 1
B/3 = 1
B = 3

So p_n = 3*3^n = 3^{n+1}

General: a_n = A*2^n + 3^{n+1}
Using a_0 = 1: A + 3 = 1, A = -2

Solution: a_n = -2*2^n + 3^{n+1} = 3^{n+1} - 2^{n+1}
```

## Generating Functions Method

A **generating function** for sequence {a_n} is:
```
G(x) = Sum from n=0 to infinity of a_n * x^n
     = a_0 + a_1*x + a_2*x^2 + ...
```

### Common Generating Functions

| Sequence | Generating Function |
|----------|---------------------|
| 1, 1, 1, 1, ... | 1/(1-x) |
| 1, 2, 3, 4, ... | 1/(1-x)^2 |
| 1, r, r^2, r^3, ... | 1/(1-rx) |
| C(n,0), C(n,1), ... | (1+x)^n |
| 0!, 1!, 2!, ... | Sum n!*x^n (no closed form) |

### Solving Recurrence Using Generating Functions

**Example:** a_n = 2a_{n-1} + 1, a_0 = 0

```
Multiply by x^n and sum:
Sum a_n*x^n = 2*Sum a_{n-1}*x^n + Sum x^n

G(x) - a_0 = 2x*G(x) + x/(1-x)
G(x) = 2x*G(x) + x/(1-x)
G(x)(1 - 2x) = x/(1-x)
G(x) = x/((1-x)(1-2x))

Partial fractions:
G(x) = -1/(1-x) + 1/(1-2x) + 1
     = -Sum x^n + Sum 2^n*x^n

So: a_n = 2^n - 1
```

## Master Theorem (Divide and Conquer)

For recurrence: T(n) = a*T(n/b) + f(n) where a >= 1, b > 1

Compare f(n) with n^(log_b(a)):

| Case | Condition | Solution |
|------|-----------|----------|
| 1 | f(n) = O(n^(log_b(a) - epsilon)) | T(n) = Theta(n^(log_b(a))) |
| 2 | f(n) = Theta(n^(log_b(a))) | T(n) = Theta(n^(log_b(a)) * log n) |
| 3 | f(n) = Omega(n^(log_b(a) + epsilon)) | T(n) = Theta(f(n)) |

### Examples

**Binary Search:** T(n) = T(n/2) + O(1)
```
a = 1, b = 2, f(n) = 1
n^(log_2(1)) = n^0 = 1
Case 2: T(n) = Theta(log n)
```

**Merge Sort:** T(n) = 2T(n/2) + O(n)
```
a = 2, b = 2, f(n) = n
n^(log_2(2)) = n^1 = n
Case 2: T(n) = Theta(n log n)
```

**Strassen's Matrix:** T(n) = 7T(n/2) + O(n^2)
```
a = 7, b = 2, f(n) = n^2
n^(log_2(7)) = n^2.807
Case 1: T(n) = Theta(n^2.807)
```

## Common Recurrence Solutions

| Recurrence | Solution |
|------------|----------|
| T(n) = T(n-1) + 1 | Theta(n) |
| T(n) = T(n-1) + n | Theta(n^2) |
| T(n) = 2T(n-1) | Theta(2^n) |
| T(n) = T(n/2) + 1 | Theta(log n) |
| T(n) = T(n/2) + n | Theta(n) |
| T(n) = 2T(n/2) + 1 | Theta(n) |
| T(n) = 2T(n/2) + n | Theta(n log n) |

## Exam Tips

1. **Identify type first:** Homogeneous vs non-homogeneous
2. **Characteristic equation:** Essential for second-order
3. **Check roots:** Distinct, repeated, or complex
4. **Verify solution:** Plug back into recurrence
5. **Master theorem:** Know the three cases well
6. **Initial conditions:** Always use to find constants

## Practice Problems

> **Problem 1:** Solve a_n = 5a_{n-1} - 6a_{n-2}, a_0 = 2, a_1 = 5
>
> **Solution:**
> Characteristic: r^2 - 5r + 6 = 0 -> (r-2)(r-3) = 0
> Roots: r1 = 2, r2 = 3
> General: a_n = A*2^n + B*3^n
> Using a_0 = 2: A + B = 2
> Using a_1 = 5: 2A + 3B = 5
> Solving: A = 1, B = 1
> **Solution: a_n = 2^n + 3^n**

> **Problem 2:** T(n) = 4T(n/2) + n. Find T(n).
>
> **Solution:**
> a = 4, b = 2, f(n) = n
> n^(log_2(4)) = n^2
> f(n) = n = O(n^(2-1)), epsilon = 1
> Case 1: **T(n) = Theta(n^2)**

---

*Add your own notes below:*
