---
title: Association Rules and Classification
lastUpdated: 2024-01-15
---

# Association Rules and Classification

## Introduction to Data Mining

**Data Mining** is the process of discovering patterns, correlations, anomalies, and trends from large datasets using statistical, mathematical, and computational techniques.

### Data Mining Tasks

```
+--------------------------------------------------+
|             Data Mining Tasks                     |
+--------------------------------------------------+
|                                                   |
|  Descriptive Tasks:                              |
|    - Association Rules                           |
|    - Clustering                                  |
|    - Summarization                               |
|                                                   |
|  Predictive Tasks:                               |
|    - Classification                              |
|    - Regression                                  |
|    - Time Series Analysis                        |
|                                                   |
+--------------------------------------------------+
```

---

## Association Rule Mining

### What are Association Rules?

Association rules discover interesting relationships between variables in large databases. The classic example is **Market Basket Analysis**.

```
Transaction Database:
+-----+--------------------------------+
| TID | Items                          |
+-----+--------------------------------+
| 1   | {Bread, Milk, Eggs}           |
| 2   | {Bread, Butter}               |
| 3   | {Milk, Eggs, Butter}          |
| 4   | {Bread, Milk, Eggs, Butter}   |
| 5   | {Bread, Milk}                 |
+-----+--------------------------------+

Association Rule: {Bread, Milk} -> {Eggs}
"Customers who buy Bread and Milk often buy Eggs"
```

### Key Metrics

| Metric | Formula | Description |
|--------|---------|-------------|
| **Support** | P(A ∪ B) = Count(A ∪ B) / Total | Frequency of itemset |
| **Confidence** | P(B\|A) = Support(A ∪ B) / Support(A) | Reliability of rule |
| **Lift** | Confidence / Support(B) | Correlation strength |

### Calculating Metrics Example

```
Database: 5 transactions
Itemset {Bread, Milk}: appears in TID 1, 4, 5 = 3 times
Itemset {Bread, Milk, Eggs}: appears in TID 1, 4 = 2 times
{Bread}: appears in TID 1, 2, 4, 5 = 4 times
{Eggs}: appears in TID 1, 3, 4 = 3 times

Rule: {Bread, Milk} -> {Eggs}

Support = 2/5 = 0.4 (40%)
Confidence = 2/3 = 0.67 (67%)
Lift = 0.67 / (3/5) = 0.67 / 0.6 = 1.11

Interpretation:
- 40% of transactions contain Bread, Milk, and Eggs
- 67% of transactions with Bread & Milk also have Eggs
- Lift > 1 means positive correlation
```

---

## Apriori Algorithm

### Apriori Principle

> **Apriori Principle**: If an itemset is infrequent, all its supersets must be infrequent.

```
If {A, B} is infrequent:
  Then {A, B, C}, {A, B, D}, {A, B, C, D}... are all infrequent
  (No need to check these - PRUNING)
```

### Apriori Algorithm Steps

```
Algorithm Apriori:
Input: Transaction database D, minimum support threshold
Output: Frequent itemsets L

1. L1 = {frequent 1-itemsets}    // Scan DB, count items

2. For k = 2 to max_size:
   a. Ck = Generate candidates from Lk-1  // Join step
   b. Prune Ck using Apriori principle    // Prune step
   c. Scan D to count support of each candidate
   d. Lk = {c ∈ Ck | support(c) >= min_support}

3. Return L = L1 ∪ L2 ∪ ... ∪ Lk
```

### Apriori Example

```
Transactions:
T1: {A, B, C}
T2: {A, B}
T3: {A, C}
T4: {B, C}
T5: {A, B, C}

Minimum Support = 40% (2 transactions)

Step 1: Count 1-itemsets
{A}: 4, {B}: 4, {C}: 4
L1 = {A, B, C} (all frequent)

Step 2: Generate C2 (candidates)
C2 = {AB, AC, BC}
Count: {AB}: 3, {AC}: 3, {BC}: 3
L2 = {AB, AC, BC} (all frequent)

Step 3: Generate C3
C3 = {ABC} (from joining AB, AC, BC)
Count: {ABC}: 2
L3 = {ABC} (frequent)

Frequent Itemsets: {A}, {B}, {C}, {AB}, {AC}, {BC}, {ABC}

Generate Rules from {ABC}:
{A} -> {BC}: conf = 2/4 = 50%
{B} -> {AC}: conf = 2/4 = 50%
{C} -> {AB}: conf = 2/4 = 50%
{AB} -> {C}: conf = 2/3 = 67%
{AC} -> {B}: conf = 2/3 = 67%
{BC} -> {A}: conf = 2/3 = 67%
```

### Apriori Limitations and Improvements

| Issue | Improvement |
|-------|-------------|
| Multiple DB scans | FP-Growth (2 scans) |
| Candidate generation | FP-Tree structure |
| Memory usage | Partition algorithm |
| Large itemsets | Sampling techniques |

---

## FP-Growth Algorithm

### FP-Tree Construction

```
Transactions (min_support = 2):
T1: {A, B, C}
T2: {A, B}
T3: {A, C}
T4: {B, C}
T5: {A, B, C}

Step 1: Count items and sort by frequency
A:4, B:4, C:4 (sorted: A, B, C)

Step 2: Build FP-Tree
                    null
                     |
                     A:4
                    / \
                  B:3  C:1
                   |
                  C:2

Header Table:
Item | Count | Node-link
A    |   4   | -> A:4
B    |   4   | -> B:3
C    |   4   | -> C:2 -> C:1
```

### FP-Growth Mining

```
Mining from FP-Tree (bottom-up):

For item C:
  Conditional pattern base: {A,B}:2, {A}:1, {B}:1
  Conditional FP-tree: A:3, B:2
  Frequent patterns: {C}, {A,C}:3, {B,C}:3, {A,B,C}:2

For item B:
  Conditional pattern base: {A}:3
  Frequent patterns: {B}, {A,B}:3

For item A:
  Frequent pattern: {A}:4
```

---

## Classification

### What is Classification?

**Classification** is a supervised learning task that predicts categorical class labels based on training data.

```
+--------------------------------------------------+
|              Classification Process               |
+--------------------------------------------------+
|                                                   |
| Training Data:                                   |
| +--------+--------+--------+--------+            |
| | Income | Age    | Credit | Class  |            |
| +--------+--------+--------+--------+            |
| | High   | Young  | Good   | Yes    |            |
| | Low    | Old    | Bad    | No     |            |
| +--------+--------+--------+--------+            |
|            |                                      |
|            v                                      |
| +------------------+                              |
| | Learning         |                              |
| | Algorithm        |                              |
| +------------------+                              |
|            |                                      |
|            v                                      |
| +------------------+                              |
| | Classification   | -> Predict: Yes/No          |
| | Model            |                              |
| +------------------+                              |
|                                                   |
+--------------------------------------------------+
```

### Classification Algorithms

| Algorithm | Type | Best For |
|-----------|------|----------|
| **Decision Tree** | Tree-based | Interpretable rules |
| **Naive Bayes** | Probabilistic | Text classification |
| **KNN** | Instance-based | Small datasets |
| **SVM** | Margin-based | High dimensional |
| **Random Forest** | Ensemble | Accuracy |
| **Neural Network** | Deep learning | Complex patterns |

---

## Decision Tree

### Decision Tree Structure

```
                    [Income?]
                    /       \
                 High        Low
                  |           |
              [Age?]        [No]
              /    \
           Young   Old
            |       |
          [Yes]   [Credit?]
                  /      \
               Good      Bad
                |         |
              [Yes]     [No]
```

### Building Decision Tree

```
Training Data:
+--------+-------+--------+-------+
| Income | Age   | Credit | Loan? |
+--------+-------+--------+-------+
| High   | Young | Good   | Yes   |
| High   | Young | Bad    | Yes   |
| High   | Old   | Good   | Yes   |
| High   | Old   | Bad    | No    |
| Low    | Young | Good   | No    |
| Low    | Young | Bad    | No    |
| Low    | Old   | Good   | No    |
| Low    | Old   | Bad    | No    |
+--------+-------+--------+-------+

Best split attribute selected using:
- Information Gain (ID3)
- Gain Ratio (C4.5)
- Gini Index (CART)
```

### Information Gain

```
Entropy(S) = -Σ pi * log2(pi)

Information Gain = Entropy(S) - Σ (|Sv|/|S|) * Entropy(Sv)

Example:
S has 8 records: 3 Yes, 5 No
Entropy(S) = -(3/8)*log2(3/8) - (5/8)*log2(5/8) = 0.954

Split on Income:
- High: 3 Yes, 1 No -> Entropy = 0.811
- Low: 0 Yes, 4 No -> Entropy = 0

Info Gain(Income) = 0.954 - (4/8)*0.811 - (4/8)*0 = 0.549
```

### Gini Index

```
Gini(S) = 1 - Σ pi^2

Example:
S: 3 Yes, 5 No
Gini(S) = 1 - (3/8)^2 - (5/8)^2 = 1 - 0.14 - 0.39 = 0.47

Lower Gini = more pure node
```

---

## Naive Bayes Classifier

### Bayes Theorem

```
P(Class | Features) = P(Features | Class) * P(Class)
                      ---------------------------
                             P(Features)

Naive assumption: Features are conditionally independent

P(Class | X1, X2, ..., Xn) ∝ P(Class) * Π P(Xi | Class)
```

### Naive Bayes Example

```
Training Data for Email Spam Detection:
+----------+--------+--------+-------+
| Contains | Contains| Length | Spam? |
| "Free"   | "Money" |        |       |
+----------+--------+--------+-------+
| Yes      | Yes    | Short  | Yes   |
| Yes      | No     | Long   | Yes   |
| No       | Yes    | Short  | Yes   |
| No       | No     | Long   | No    |
| No       | No     | Short  | No    |
+----------+--------+--------+-------+

Calculate probabilities:
P(Spam=Yes) = 3/5 = 0.6
P(Spam=No) = 2/5 = 0.4

P("Free"=Yes | Spam=Yes) = 2/3
P("Money"=Yes | Spam=Yes) = 2/3
P(Length=Short | Spam=Yes) = 2/3

Classify: {"Free"=Yes, "Money"=No, Length=Short}

P(Spam=Yes | features) ∝ 0.6 * (2/3) * (1/3) * (2/3) = 0.089
P(Spam=No | features) ∝ 0.4 * (0/2) * (1/2) * (1/2) = 0

Result: Spam = Yes
```

---

## Classification Evaluation

### Confusion Matrix

```
                    Predicted
                    Yes    No
              +-------+-------+
Actual  Yes   |  TP   |  FN   |
              +-------+-------+
        No    |  FP   |  TN   |
              +-------+-------+

TP = True Positive (correct Yes)
TN = True Negative (correct No)
FP = False Positive (Type I error)
FN = False Negative (Type II error)
```

### Evaluation Metrics

| Metric | Formula | Description |
|--------|---------|-------------|
| **Accuracy** | (TP + TN) / Total | Overall correctness |
| **Precision** | TP / (TP + FP) | Positive predictive value |
| **Recall** | TP / (TP + FN) | Sensitivity, True positive rate |
| **F1-Score** | 2 * (Precision * Recall) / (Precision + Recall) | Harmonic mean |
| **Specificity** | TN / (TN + FP) | True negative rate |

### Example Calculation

```
Confusion Matrix:
              Predicted
              Spam   Not Spam
        +--------+--------+
Actual  |   80   |   20   |  Spam
        +--------+--------+
        |   10   |   90   |  Not Spam
        +--------+--------+

TP=80, FN=20, FP=10, TN=90, Total=200

Accuracy = (80+90)/200 = 85%
Precision = 80/(80+10) = 89%
Recall = 80/(80+20) = 80%
F1-Score = 2*(0.89*0.80)/(0.89+0.80) = 84%
```

---

## Overfitting and Pruning

### Overfitting Problem

```
Training Accuracy vs Test Accuracy:

Accuracy
    |
    |     Train ______________________
    |           /
    |          /    Test
    |         /      _____
    |        /      /     \
    |       /      /       \___
    |      /      /
    |_____/_____/______________
           Complexity -->

Overfitting: High training accuracy, low test accuracy
```

### Decision Tree Pruning

```
Pre-pruning (Early Stopping):
- Set maximum depth
- Minimum samples per leaf
- Minimum information gain

Post-pruning:
- Build full tree
- Remove nodes that don't improve accuracy
- Use validation set
```

---

## Cross-Validation

### K-Fold Cross-Validation

```
5-Fold Cross-Validation:

Fold 1: [Test] [Train] [Train] [Train] [Train]
Fold 2: [Train] [Test] [Train] [Train] [Train]
Fold 3: [Train] [Train] [Test] [Train] [Train]
Fold 4: [Train] [Train] [Train] [Test] [Train]
Fold 5: [Train] [Train] [Train] [Train] [Test]

Final Accuracy = Average of 5 fold accuracies
```

---

## Previous Year Questions

> **UGC-NET 2023**: In Apriori algorithm, the support of an itemset is:
>
> **Answer**: The fraction of transactions containing the itemset

> **UGC-NET 2022**: Information Gain in decision trees is calculated using:
>
> **Answer**: Entropy before and after the split

> **GATE 2021**: The Apriori principle states:
>
> **Answer**: If an itemset is infrequent, all its supersets are infrequent

> **UGC-NET 2020**: Confidence of association rule A -> B is:
>
> **Answer**: Support(A ∪ B) / Support(A)

---

## Key Points to Remember

1. **Support** = frequency of itemset in database
2. **Confidence** = conditional probability of rule
3. **Lift > 1** indicates positive correlation
4. **Apriori** uses level-wise candidate generation
5. **FP-Growth** avoids candidate generation
6. **Information Gain** measures purity improvement
7. **Gini Index** measures impurity
8. **F1-Score** balances precision and recall
9. **Cross-validation** prevents overfitting

---

*Add your own notes below:*

