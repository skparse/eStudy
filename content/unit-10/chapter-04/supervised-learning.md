---
title: "Supervised Learning"
lastUpdated: "2026-02-10"
---

# Supervised Learning

## Introduction

**Supervised learning** is a type of machine learning where the algorithm learns from labeled training data to make predictions on new, unseen data.

```
Supervised Learning Process:

Training Phase:
+----------+     +----------+     +---------+
|  Input   | ──▶ | Learning | ──▶ | Trained |
|  (X, y)  |     | Algorithm|     |  Model  |
+----------+     +----------+     +---------+

Prediction Phase:
+----------+     +---------+     +------------+
|  New X   | ──▶ | Trained | ──▶ | Prediction |
|          |     |  Model  |     |     ŷ      |
+----------+     +---------+     +------------+
```

## Classification vs Regression

```
+----------------+------------------+------------------+
|                | Classification   | Regression       |
+----------------+------------------+------------------+
| Output         | Discrete class   | Continuous value |
| Example        | Spam/Not Spam    | House price      |
| Metrics        | Accuracy, F1     | RMSE, MAE        |
+----------------+------------------+------------------+
```

## Linear Regression

### Concept

Linear regression models the relationship between input features and a continuous output using a linear function.

### Simple Linear Regression

```
Model: y = wx + b

Where:
  y = predicted output
  x = input feature
  w = weight (slope)
  b = bias (intercept)

    y ▲
      │            ●
      │          ●  ╱
      │        ●  ╱
      │      ●  ╱    ● ← y = wx + b
      │    ●  ╱
      │  ●  ╱
      │●  ╱
      │ ╱
      └──────────────────▶ x
```

### Multiple Linear Regression

```
Model: y = w₁x₁ + w₂x₂ + ... + wₙxₙ + b

Vector form: y = w·x + b = wᵀx + b

Where:
  x = [x₁, x₂, ..., xₙ] feature vector
  w = [w₁, w₂, ..., wₙ] weight vector
  b = bias term
```

### Cost Function (Mean Squared Error)

```
J(w, b) = (1/2m) Σᵢ₌₁ᵐ (ŷ⁽ⁱ⁾ - y⁽ⁱ⁾)²
        = (1/2m) Σᵢ₌₁ᵐ (wx⁽ⁱ⁾ + b - y⁽ⁱ⁾)²

Goal: Find w, b that minimize J(w, b)

Cost Function Visualization:

    J(w)
      ▲
      │ ╲               ╱
      │  ╲             ╱
      │   ╲           ╱
      │    ╲    ●    ╱    ← Global minimum
      │     ╲  ╱╲  ╱
      │      ╲╱  ╲╱
      └───────────────────▶ w
            w*
```

### Gradient Descent

```
Algorithm to minimize cost function:

repeat until convergence {
    w := w - α × ∂J/∂w
    b := b - α × ∂J/∂b
}

Where α = learning rate

Partial derivatives:
∂J/∂w = (1/m) Σᵢ (ŷ⁽ⁱ⁾ - y⁽ⁱ⁾) × x⁽ⁱ⁾
∂J/∂b = (1/m) Σᵢ (ŷ⁽ⁱ⁾ - y⁽ⁱ⁾)


Gradient Descent Steps:

    J(w)
      ▲
      │ ●─╲               Start
      │    ╲
      │     ●─╲           Step 1
      │        ╲
      │         ●─╲       Step 2
      │            ╲
      │             ●     Minimum
      └───────────────────▶ w
```

### Closed-Form Solution (Normal Equation)

```
For linear regression, optimal weights can be found directly:

w = (XᵀX)⁻¹Xᵀy

Where:
  X = design matrix (m × n)
  y = target vector (m × 1)

Advantages: No iterations, exact solution
Disadvantages: O(n³) complexity, may be slow for large n
```

## Logistic Regression

### Concept

Logistic regression is used for binary classification by modeling the probability of the positive class.

### Sigmoid Function

```
σ(z) = 1 / (1 + e⁻ᶻ)

Properties:
• Output range: (0, 1)
• σ(0) = 0.5
• σ(z) → 1 as z → ∞
• σ(z) → 0 as z → -∞

Graph:
    σ(z)
    1 ┼─────────────────────╮
      │                    ╱│
  0.5 ┼─ ─ ─ ─ ─ ─ ─ ─ ● ─ ─│
      │              ╱     │
    0 ┼─────────────╱──────┼─▶ z
     -5           0        5
```

### Model

```
P(y=1|x) = σ(wᵀx + b) = 1 / (1 + e⁻⁽ʷᵀˣ⁺ᵇ⁾)

Decision boundary:
  If P(y=1|x) ≥ 0.5 → predict class 1
  If P(y=1|x) < 0.5  → predict class 0

Equivalent to: wᵀx + b ≥ 0 → predict class 1
```

### Cost Function (Binary Cross-Entropy)

```
J(w, b) = -(1/m) Σᵢ [y⁽ⁱ⁾ log(ŷ⁽ⁱ⁾) + (1-y⁽ⁱ⁾) log(1-ŷ⁽ⁱ⁾)]

Where ŷ⁽ⁱ⁾ = σ(wᵀx⁽ⁱ⁾ + b)

Why not use MSE?
• MSE with sigmoid is non-convex
• Cross-entropy is convex (single minimum)
```

### Decision Boundary Example

```
                 ▲ x₂
                 │
                 │    ● ● ●     Class 1
                 │  ● ● ●
                 │ ●────────    Decision boundary:
                 │   ╲          w₁x₁ + w₂x₂ + b = 0
                 │    ╲
                 │ ○ ○ ○╲
                 │○ ○ ○ ○ ╲    Class 0
                 │○ ○ ○    ╲
                 └──────────────▶ x₁
```

## Decision Trees

### Concept

Decision trees make predictions by learning a series of if-then rules from the data.

### Tree Structure

```
                    [Root Node]
                   Outlook = ?
                  /     |     \
                 /      |      \
            Sunny    Overcast   Rain
               /        |        \
              /         |         \
        [Humidity]    [Yes]     [Wind]
        High  Normal           Strong  Weak
          /      \               /       \
        [No]    [Yes]         [No]      [Yes]

Each node: Test on a feature
Each branch: Outcome of test
Each leaf: Class prediction
```

### Splitting Criteria

#### Information Gain (Entropy-based)

```
Entropy: H(S) = -Σᵢ pᵢ log₂(pᵢ)

Where pᵢ = proportion of class i in set S

Information Gain: IG(S, A) = H(S) - Σᵥ (|Sᵥ|/|S|) × H(Sᵥ)

Example:
Set S: 9 Yes, 5 No (total 14)
H(S) = -(9/14)log₂(9/14) - (5/14)log₂(5/14)
     = -0.643 × (-0.637) - 0.357 × (-1.485)
     = 0.410 + 0.530
     = 0.940 bits
```

#### Gini Impurity

```
Gini(S) = 1 - Σᵢ pᵢ²

Example:
Set S: 9 Yes, 5 No
Gini(S) = 1 - (9/14)² - (5/14)²
        = 1 - 0.413 - 0.128
        = 0.459
```

### Decision Tree Algorithm (ID3)

```
function ID3(S, Attributes)
    if all examples in S are positive then
        return leaf node "Yes"
    if all examples in S are negative then
        return leaf node "No"
    if Attributes is empty then
        return leaf with majority class

    A ← attribute with highest Information Gain
    root ← new node with test on A

    for each value v of A do
        Sᵥ ← subset of S where A = v
        if Sᵥ is empty then
            add leaf with majority class of S
        else
            add subtree ID3(Sᵥ, Attributes - {A})

    return root
```

### Example: Play Tennis Decision Tree

```
Data:
+----------+----------+----------+------+-------+
| Outlook  | Temp     | Humidity | Wind | Play? |
+----------+----------+----------+------+-------+
| Sunny    | Hot      | High     | Weak | No    |
| Sunny    | Hot      | High     | Strong| No   |
| Overcast | Hot      | High     | Weak | Yes   |
| Rain     | Mild     | High     | Weak | Yes   |
| Rain     | Cool     | Normal   | Weak | Yes   |
| Rain     | Cool     | Normal   | Strong| No   |
| Overcast | Cool     | Normal   | Strong| Yes  |
| Sunny    | Mild     | High     | Weak | No    |
| Sunny    | Cool     | Normal   | Weak | Yes   |
| Rain     | Mild     | Normal   | Weak | Yes   |
| Sunny    | Mild     | Normal   | Strong| Yes  |
| Overcast | Mild     | High     | Strong| Yes  |
| Overcast | Hot      | Normal   | Weak | Yes   |
| Rain     | Mild     | High     | Strong| No   |
+----------+----------+----------+------+-------+

Information Gain Calculation for Outlook:

H(Play) = -9/14 log₂(9/14) - 5/14 log₂(5/14) = 0.940

Sunny: 2 Yes, 3 No → H = 0.971
Overcast: 4 Yes, 0 No → H = 0
Rain: 3 Yes, 2 No → H = 0.971

IG(Outlook) = 0.940 - (5/14)(0.971) - (4/14)(0) - (5/14)(0.971)
            = 0.940 - 0.347 - 0 - 0.347
            = 0.246 bits
```

### Pruning

```
Pruning reduces overfitting by removing branches.

Pre-pruning (Early stopping):
• Maximum depth
• Minimum samples per leaf
• Minimum samples for split

Post-pruning:
• Grow full tree, then remove branches
• Use validation set to decide what to prune

         Before Pruning             After Pruning
              A                          A
            / | \                      / | \
           B  C  D                    B [Y]  D
          /|     |                   /|
         E F     G                  E F
        /|                         Prune if accuracy improves
       H I
```

## K-Nearest Neighbors (KNN)

### Concept

KNN classifies new instances based on the majority class of their k nearest neighbors.

### Algorithm

```
function KNN(x_new, Training_Data, k)
    distances ← []
    for each (xᵢ, yᵢ) in Training_Data do
        d ← distance(x_new, xᵢ)
        distances.append((d, yᵢ))

    neighbors ← k smallest distances
    prediction ← majority_vote(neighbors)
    return prediction
```

### Distance Metrics

```
Euclidean Distance:
d(x, y) = √(Σᵢ (xᵢ - yᵢ)²)

Manhattan Distance:
d(x, y) = Σᵢ |xᵢ - yᵢ|

Minkowski Distance:
d(x, y) = (Σᵢ |xᵢ - yᵢ|ᵖ)^(1/p)

Example (2D):
Point A: (1, 2)
Point B: (4, 6)

Euclidean: √((4-1)² + (6-2)²) = √(9 + 16) = 5
Manhattan: |4-1| + |6-2| = 3 + 4 = 7
```

### KNN Visualization

```
     ▲ Feature 2
     │
     │    ●        ●           k=3: 2 circles, 1 triangle
     │          ⬡──────────▶   Predict: Circle
     │      ●╱  │ △
     │     ╱    │
     │    ╱   ● │    △
     │   △      │  △
     │          │
     └──────────────────────▶ Feature 1

⬡ = new point to classify
─── = k=3 nearest neighbors
```

### Choosing K

```
K too small:
• Sensitive to noise
• Overfitting

K too large:
• Smooths decision boundary too much
• May include points from other classes

Rule of thumb: k = √n (where n = training samples)

Use cross-validation to find optimal k.
```

## Support Vector Machines (SVM)

### Concept

SVM finds the optimal hyperplane that maximizes the margin between classes.

### Linear SVM

```
Find hyperplane: w·x + b = 0

That maximizes margin: 2/||w||

Subject to: yᵢ(w·xᵢ + b) ≥ 1 for all i

     ▲
     │     ●  ●
     │   ●      ●
     │ ●   ╱────────  w·x + b = 1  (support vector)
     │    ╱    ← Margin
     │   ╱─────────  w·x + b = 0  (decision boundary)
     │  ╱      ← Margin
     │ ╱──────────  w·x + b = -1 (support vector)
     │    ○  ○
     │ ○   ○   ○
     └─────────────────────▶

Support vectors: Points on the margin boundaries
```

### Soft Margin SVM

```
Allow some misclassification with slack variables ξᵢ:

Minimize: (1/2)||w||² + C Σᵢ ξᵢ

Subject to: yᵢ(w·xᵢ + b) ≥ 1 - ξᵢ
           ξᵢ ≥ 0

C = regularization parameter
  Large C: Small margin, few misclassifications
  Small C: Large margin, more misclassifications allowed
```

### Kernel Trick

```
For non-linearly separable data, map to higher dimension:

Original space:              Feature space:
     ●●○○                      ●
    ●●  ○○                    ● ●
   ●●    ○○      ──Kernel──▶    ●    ○
    ●●  ○○       Transform        ○ ○
     ●●○○                          ○

Common Kernels:

Linear:      K(x, y) = x·y
Polynomial:  K(x, y) = (x·y + c)^d
RBF (Gaussian): K(x, y) = exp(-γ||x-y||²)
Sigmoid:     K(x, y) = tanh(αx·y + c)
```

### RBF Kernel Visualization

```
     ▲                           ▲
     │    ○ ○ ○                  │        ○ ○ ○
     │  ○ ● ● ● ○                │      ○       ○
     │  ○ ● ● ● ○   ──RBF──▶    │    ○   ●●●    ○
     │  ○ ● ● ● ○                │    ○   ●●●    ○
     │    ○ ○ ○                  │      ○       ○
     └─────────────▶             │        ○ ○ ○
    Not linearly                 └─────────────▶
    separable                   Linearly separable
                                in higher dimension
```

## Naive Bayes Classifier

### Concept

Based on Bayes' theorem with the "naive" assumption of feature independence.

### Formula

```
P(y|x₁,...,xₙ) = P(y) × ∏ᵢ P(xᵢ|y) / P(x₁,...,xₙ)

Predict class: ŷ = argmax P(y) × ∏ᵢ P(xᵢ|y)
                    y

Naive assumption: Features are conditionally independent given class
P(x₁, x₂|y) = P(x₁|y) × P(x₂|y)
```

### Example: Spam Classification

```
Training Data:
+------------------+-------+
| Email contains   | Spam? |
+------------------+-------+
| "free", "win"    | Yes   |
| "meeting", "doc" | No    |
| "free", "money"  | Yes   |
| "report", "doc"  | No    |
+------------------+-------+

Calculate probabilities:
P(Spam) = 2/4 = 0.5
P(Not Spam) = 2/4 = 0.5

P("free"|Spam) = 2/4 = 0.5
P("free"|Not Spam) = 0/4 = 0 (use Laplace smoothing → 1/6)

New email: "free money"
P(Spam|"free","money") ∝ P(Spam) × P("free"|Spam) × P("money"|Spam)
                       = 0.5 × 0.5 × 0.5 = 0.125
```

### Types of Naive Bayes

| Type | Feature Distribution | Use Case |
|------|---------------------|----------|
| Gaussian | Normal distribution | Continuous features |
| Multinomial | Multinomial | Word counts (text) |
| Bernoulli | Binary | Binary features |

## Ensemble Methods

### Bagging (Bootstrap Aggregating)

```
Original Dataset → Bootstrap Samples → Train Models → Aggregate

    Dataset               Models              Prediction
   ┌───────┐          ┌─────────┐
   │ 1 2 3 │ Sample1  │ Model 1 │───┐
   │ 4 5 6 │───────▶  └─────────┘   │
   │ 7 8 9 │                        │    ┌──────────┐
   └───────┘          ┌─────────┐   ├───▶│ Majority │
       │    Sample2   │ Model 2 │───┤    │   Vote   │
       ├────────────▶ └─────────┘   │    └──────────┘
       │              ┌─────────┐   │
       │    Sample3   │ Model 3 │───┘
       └────────────▶ └─────────┘

Example: Random Forest = Bagging + Decision Trees
```

### Boosting

```
Train models sequentially, focusing on errors:

    Round 1          Round 2          Round 3
   ┌───────┐        ┌───────┐        ┌───────┐
   │Model 1│───▶    │Model 2│───▶    │Model 3│
   └───────┘        └───────┘        └───────┘
       │                │                │
   Errors from M1   Errors from M2   Final Model
   get higher       get higher
   weights          weights

Final: Weighted combination of all models

Examples: AdaBoost, Gradient Boosting, XGBoost
```

### Comparison

| Aspect | Bagging | Boosting |
|--------|---------|----------|
| Training | Parallel | Sequential |
| Focus | Reduce variance | Reduce bias |
| Weights | Equal | Adaptive |
| Overfitting | Less prone | More prone |

## Summary

| Algorithm | Type | Key Features |
|-----------|------|--------------|
| Linear Regression | Regression | Linear relationship, MSE loss |
| Logistic Regression | Classification | Sigmoid, cross-entropy |
| Decision Trees | Both | Interpretable, rule-based |
| KNN | Both | Instance-based, no training |
| SVM | Both | Maximum margin, kernels |
| Naive Bayes | Classification | Probabilistic, feature independence |
| Random Forest | Both | Ensemble of trees, bagging |
| Gradient Boosting | Both | Sequential ensemble, boosting |

## Key Formulas

```
Linear Regression:
y = wᵀx + b
J = (1/2m)Σ(ŷ - y)²

Logistic Regression:
σ(z) = 1/(1 + e⁻ᶻ)
J = -(1/m)Σ[y log(ŷ) + (1-y)log(1-ŷ)]

Entropy:
H(S) = -Σ pᵢ log₂(pᵢ)

Gini:
G(S) = 1 - Σ pᵢ²

Euclidean Distance:
d = √(Σ(xᵢ - yᵢ)²)

SVM Margin:
margin = 2/||w||
```

## Practice Questions

1. **Derive the gradient** of the MSE cost function for linear regression.

2. **Build a decision tree** for the XOR problem. What do you observe?

3. **Calculate Information Gain** for a split that separates 10 examples into:
   - Left: 6 positive, 2 negative
   - Right: 1 positive, 1 negative

4. **Explain why** feature scaling is important for KNN but not for decision trees.

5. **Compare SVM and Logistic Regression** for binary classification. When would you prefer one over the other?

6. **Design a Naive Bayes classifier** for sentiment analysis. What assumptions does it make?
