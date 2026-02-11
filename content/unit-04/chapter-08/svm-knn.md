---
title: SVM and KNN
lastUpdated: 2024-01-15
---

# SVM and KNN

## Introduction

**SVM (Support Vector Machine)** and **KNN (K-Nearest Neighbors)** are popular machine learning algorithms used for classification and regression tasks.

---

## K-Nearest Neighbors (KNN)

### KNN Concept

KNN is an instance-based, lazy learning algorithm that classifies a data point based on the majority class of its K nearest neighbors.

```
KNN Classification:
Query point (?) needs to be classified

       o   o            Class: circle (o)
    o     ?   x   x     Class: cross (x)
       o      x
           x

K=3: 2 circles, 1 cross -> Classify as circle
K=5: 3 circles, 2 cross -> Classify as circle
```

### KNN Algorithm

```
Algorithm KNN Classification:
Input: Training data D, query point q, K
Output: Class label for q

1. Calculate distance from q to all training points

2. Select K nearest neighbors of q

3. Return majority class among K neighbors

For Regression:
   Return average value of K neighbors
```

### Distance Metrics

| Metric | Formula | Use Case |
|--------|---------|----------|
| **Euclidean** | sqrt(sum((xi - yi)^2)) | General purpose |
| **Manhattan** | sum(abs(xi - yi)) | Grid-like paths |
| **Minkowski** | (sum(abs(xi - yi)^p))^(1/p) | Generalized |
| **Cosine** | 1 - (x.y / (norm(x)*norm(y))) | Text similarity |

### Euclidean Distance Example

```
Point A = (1, 2)
Point B = (4, 6)

Euclidean Distance = sqrt((4-1)^2 + (6-2)^2)
                   = sqrt(9 + 16)
                   = sqrt(25)
                   = 5
```

### KNN Example

```
Training Data:
+-------+-------+-------+
| X1    | X2    | Class |
+-------+-------+-------+
| 1     | 1     | A     |
| 2     | 1     | A     |
| 1     | 2     | A     |
| 5     | 5     | B     |
| 6     | 5     | B     |
| 5     | 6     | B     |
+-------+-------+-------+

Query Point: (3, 3)

Distances:
d(query, (1,1)) = sqrt(8) = 2.83
d(query, (2,1)) = sqrt(5) = 2.24
d(query, (1,2)) = sqrt(5) = 2.24
d(query, (5,5)) = sqrt(8) = 2.83
d(query, (6,5)) = sqrt(13) = 3.61
d(query, (5,6)) = sqrt(13) = 3.61

K=3 neighbors: (2,1), (1,2), (1,1) or (5,5)
Classes: A, A, A -> Classify as A
```

### Choosing K

```
Effect of K:

Small K (K=1):        Large K (K=n):
- Very sensitive      - Very smooth
- Noisy boundary      - Ignores local structure
- Overfitting         - Underfitting

        Error
          |
          | \
          |  \
          |   \___
          |       \___
          |           \___
          +-----------------> K

Optimal K: Where validation error is minimum
(Use cross-validation to find best K)
```

### KNN Characteristics

| Aspect | Description |
|--------|-------------|
| **Learning Type** | Lazy learning (no training phase) |
| **Time Complexity** | O(n*d) per prediction |
| **Space Complexity** | O(n*d) to store all training data |
| **Pros** | Simple, no training, works with multi-class |
| **Cons** | Slow prediction, sensitive to scale |

### Feature Scaling for KNN

```
Problem: Features have different scales
X1: 0-1 (normalized)
X2: 0-10000 (salary)

Distance dominated by larger feature

Solution: Normalize features
- Min-Max Scaling: x' = (x - min) / (max - min)
- Z-Score: x' = (x - mean) / std
```

---

## Support Vector Machine (SVM)

### SVM Concept

SVM finds the optimal hyperplane that separates classes with maximum margin.

```
Linear SVM:

       o   o   o
    o    o      |          w.x + b = 1 (margin)
       o     |  |
   -------[  |  ]-------   w.x + b = 0 (hyperplane)
             |  |    x
          |     x   x  x
          |        x

       Class 1    Class 2
       (circles)  (crosses)

       [Support Vectors]
```

### Mathematical Formulation

```
Hyperplane: w.x + b = 0

Classification:
- w.x + b >= +1 for class +1
- w.x + b <= -1 for class -1

Margin = 2 / ||w||

Objective: Maximize margin = Minimize ||w||^2

Optimization Problem (Primal):
minimize: (1/2)||w||^2
subject to: yi(w.xi + b) >= 1 for all i

Support Vectors: Points where yi(w.xi + b) = 1
```

### SVM Example

```
Training Data:
Point (1, 1): Class +1
Point (2, 2): Class +1
Point (4, 4): Class -1
Point (5, 5): Class -1

Optimal Hyperplane: x1 + x2 - 6 = 0
                    (or w = [1, 1], b = -6)

Margin boundaries:
x1 + x2 - 5 = 0  (Class +1 side)
x1 + x2 - 7 = 0  (Class -1 side)

Support Vectors: (2, 2) and (4, 4)
```

### Soft Margin SVM

For non-linearly separable data, allow some misclassification.

```
Hard Margin:              Soft Margin:
(No errors allowed)       (Some errors allowed)

    o    |    x               o   | x  x
  o   o  |  x   x           o  o  |    x
    o    |    x               o   | x
                                     ^
                              slack variable (xi)

Soft Margin Objective:
minimize: (1/2)||w||^2 + C * sum(xi)

C = regularization parameter
- Large C: Less tolerance for errors
- Small C: More tolerance for errors
```

### Kernel Trick

Transform data to higher dimensions where it becomes linearly separable.

```
Original Space (2D):          Feature Space (3D):
Cannot separate linearly      Linearly separable

       x x x                       +
    x       x                    + + +
    x   o   x                  /       \
    x       x                +     o     +
       x x x                   \       /
                                 + + +

Kernel Function: K(xi, xj) = phi(xi).phi(xj)
(Compute dot product in high-dim space without explicit transformation)
```

### Common Kernels

| Kernel | Formula | Use Case |
|--------|---------|----------|
| **Linear** | K(x,y) = x.y | Linearly separable |
| **Polynomial** | K(x,y) = (x.y + c)^d | Polynomial boundaries |
| **RBF (Gaussian)** | K(x,y) = exp(-gamma*\|\|x-y\|\|^2) | Complex boundaries |
| **Sigmoid** | K(x,y) = tanh(alpha*x.y + c) | Neural network-like |

### RBF Kernel

```
RBF Kernel: K(x, y) = exp(-gamma * ||x - y||^2)

gamma controls the influence radius:
- Large gamma: Points must be very close
- Small gamma: Points can be farther apart

Example:
gamma = 0.5, x = (1, 1), y = (2, 2)
||x - y||^2 = 2
K(x, y) = exp(-0.5 * 2) = exp(-1) = 0.368
```

### SVM Visualization

```
Different Kernels on Same Data:

Linear:                 Polynomial (d=2):
  o o|x x                  o o  ----
  o o|x x                  o o (    ) x x
  o o|x x                       ---- x x
     |                               x x

RBF:
     +---+
  o o|   |x x
  o o| o |x x
     +---+
```

---

## SVM vs KNN Comparison

| Aspect | KNN | SVM |
|--------|-----|-----|
| **Type** | Instance-based | Model-based |
| **Training** | None (lazy) | Required |
| **Prediction** | Slow (O(n)) | Fast (O(sv)) |
| **Memory** | Store all data | Store support vectors |
| **Parameters** | K | C, kernel, gamma |
| **Interpretability** | Easy | Harder |
| **High Dimensions** | Poor (curse) | Good (kernel trick) |

---

## SVM for Multi-Class

### One-vs-All (OvA)

```
3 Classes: A, B, C

Train 3 binary classifiers:
Classifier 1: A vs (B, C)
Classifier 2: B vs (A, C)
Classifier 3: C vs (A, B)

Prediction: Class with highest confidence
```

### One-vs-One (OvO)

```
3 Classes: A, B, C

Train 3 binary classifiers:
Classifier 1: A vs B
Classifier 2: A vs C
Classifier 3: B vs C

Prediction: Majority voting

For n classes: n*(n-1)/2 classifiers
```

---

## SVM Regression (SVR)

```
SVM Regression:

       *
    *     *
  *    -------  <- epsilon tube
 *   /         \
*   /    line   \  *
   /             \
  -----------------

Goal: Fit data within epsilon tube
Points outside tube penalized
```

---

## Implementation Example

```python
# KNN Implementation
from sklearn.neighbors import KNeighborsClassifier
from sklearn.preprocessing import StandardScaler

# Prepare data
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

# Train KNN
knn = KNeighborsClassifier(n_neighbors=5, metric='euclidean')
knn.fit(X_train_scaled, y_train)
predictions = knn.predict(X_test_scaled)

# SVM Implementation
from sklearn.svm import SVC

# Linear SVM
svm_linear = SVC(kernel='linear', C=1.0)
svm_linear.fit(X_train, y_train)

# RBF SVM
svm_rbf = SVC(kernel='rbf', C=1.0, gamma='scale')
svm_rbf.fit(X_train, y_train)

# Get support vectors
support_vectors = svm_rbf.support_vectors_
```

---

## Hyperparameter Tuning

### KNN: Choosing K

```python
# Cross-validation to find best K
from sklearn.model_selection import cross_val_score

k_range = range(1, 31)
k_scores = []
for k in k_range:
    knn = KNeighborsClassifier(n_neighbors=k)
    scores = cross_val_score(knn, X, y, cv=10)
    k_scores.append(scores.mean())

# Plot k vs accuracy to find elbow
```

### SVM: Grid Search

```python
from sklearn.model_selection import GridSearchCV

# Parameter grid
param_grid = {
    'C': [0.1, 1, 10, 100],
    'gamma': [1, 0.1, 0.01, 0.001],
    'kernel': ['rbf', 'linear', 'poly']
}

# Grid search
grid = GridSearchCV(SVC(), param_grid, cv=5)
grid.fit(X_train, y_train)

best_params = grid.best_params_
```

---

## Advantages and Disadvantages

### KNN

| Advantages | Disadvantages |
|------------|---------------|
| Simple to implement | Slow prediction |
| No training phase | Memory intensive |
| Naturally handles multi-class | Sensitive to irrelevant features |
| Non-parametric | Curse of dimensionality |

### SVM

| Advantages | Disadvantages |
|------------|---------------|
| Effective in high dimensions | Slow training for large data |
| Memory efficient (support vectors) | Sensitive to feature scaling |
| Versatile (kernel trick) | Black box model |
| Works well with clear margins | Choosing kernel is difficult |

---

## Practical Tips

```
+--------------------------------------------------+
|              KNN Best Practices                   |
+--------------------------------------------------+
| 1. Always normalize/standardize features         |
| 2. Use odd K for binary classification           |
| 3. Start with K = sqrt(n) as initial guess       |
| 4. Use cross-validation to tune K                |
| 5. Consider weighted KNN for imbalanced data     |
+--------------------------------------------------+

+--------------------------------------------------+
|              SVM Best Practices                   |
+--------------------------------------------------+
| 1. Normalize features before training            |
| 2. Start with RBF kernel                         |
| 3. Use grid search for C and gamma               |
| 4. For large datasets, consider LinearSVC        |
| 5. Check class balance and use class weights     |
+--------------------------------------------------+
```

---

## Previous Year Questions

> **UGC-NET 2023**: In KNN, the classification is based on:
>
> **Answer**: Majority voting among K nearest neighbors

> **UGC-NET 2022**: Support vectors in SVM are:
>
> **Answer**: Data points closest to the decision boundary (on the margin)

> **GATE 2021**: The kernel trick in SVM is used to:
>
> **Answer**: Map data to higher dimensional space for linear separation

> **UGC-NET 2020**: In SVM, the parameter C controls:
>
> **Answer**: Trade-off between margin width and misclassification penalty

> **UGC-NET 2019**: KNN is called a lazy learner because:
>
> **Answer**: It doesn't build a model during training, stores all data

---

## Key Points to Remember

1. **KNN** = classify based on K nearest neighbors
2. **KNN** is lazy learning (no training)
3. **Feature scaling** is essential for KNN
4. **SVM** finds maximum margin hyperplane
5. **Support vectors** define the decision boundary
6. **Kernel trick** handles non-linear data
7. **RBF kernel** is most commonly used
8. **C parameter** controls regularization
9. **gamma** controls RBF kernel radius
10. **Soft margin** allows misclassification

---

*Add your own notes below:*

