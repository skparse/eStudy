---
title: "Machine Learning Fundamentals"
lastUpdated: "2026-02-10"
---

# Machine Learning Fundamentals

## What is Machine Learning?

**Machine Learning (ML)** is a subset of AI that enables computers to learn from data and improve their performance without being explicitly programmed.

### Definition

> "A computer program is said to learn from experience E with respect to some task T and some performance measure P, if its performance on T, as measured by P, improves with experience E."
> — Tom Mitchell (1997)

```
+----------------------------------------------------------+
|                   MACHINE LEARNING                        |
+----------------------------------------------------------+
|                                                          |
|         Data                                             |
|           │                                              |
|           ▼                                              |
|    +------------+      Learning       +------------+     |
|    |   Input    | ──────────────────▶ |   Model    |     |
|    |   Data     |     Algorithm       |            |     |
|    +------------+                     +------------+     |
|                                             │            |
|                                             ▼            |
|                                       Predictions        |
|                                                          |
+----------------------------------------------------------+
```

## Types of Machine Learning

### Overview

```
                    Machine Learning
                          │
          ┌───────────────┼───────────────┐
          │               │               │
     Supervised      Unsupervised    Reinforcement
      Learning        Learning        Learning
          │               │               │
     ┌────┴────┐     ┌────┴────┐         │
     │         │     │         │         │
Classification  Regression  Clustering  Dimensionality  Agent learns
                            Reduction    from rewards
```

### Comparison Table

| Type | Input | Output | Example |
|------|-------|--------|---------|
| **Supervised** | Labeled data (X, y) | Predicted label | Spam detection |
| **Unsupervised** | Unlabeled data (X) | Structure/patterns | Customer segmentation |
| **Reinforcement** | States, actions, rewards | Optimal policy | Game playing |

## Supervised Learning

### Concept

The algorithm learns from labeled examples to predict outputs for new inputs.

```
Training Data:
+--------+--------+--------+--------+
| Feature 1 | Feature 2 | ... | Label |
+--------+--------+--------+--------+
|   x₁₁    |   x₁₂    | ... |   y₁  |
|   x₂₁    |   x₂₂    | ... |   y₂  |
|    ...   |    ...   | ... |  ...  |
|   xₙ₁    |   xₙ₂    | ... |   yₙ  |
+--------+--------+--------+--------+

Goal: Learn function f: X → Y such that f(x) ≈ y
```

### Types

```
Classification:                    Regression:
Output is a category              Output is a continuous value

Example: Email → Spam/Not Spam    Example: House features → Price

    +───────+───────+                 +───────+
    │ Spam  │  Not  │                 │ Price │
    │       │ Spam  │                 │   ▲   │
    +───────+───────+                 │   │   │   ●
                                      │   │  ●
                                      │   ● ●
                                      │ ●
                                      +───────────▶
                                          Size
```

## Unsupervised Learning

### Concept

The algorithm finds patterns or structure in unlabeled data.

```
Input Data (no labels):
+--------+--------+--------+
| Feature 1 | Feature 2 | ... |
+--------+--------+--------+
|   x₁₁    |   x₁₂    | ... |
|   x₂₁    |   x₂₂    | ... |
|    ...   |    ...   | ... |
+--------+--------+--------+

Goal: Discover hidden structure or patterns
```

### Types

```
Clustering:                     Dimensionality Reduction:
Group similar items             Reduce feature space

     ●●●         ○○○                 High-D → Low-D
    ●   ●       ○   ○
     ●●●  ────▶  ○○○        [x₁,x₂,...,xₙ] → [z₁,z₂]

    △△          ◇◇                    ●    ●
   △  △        ◇  ◇               ●  ●  ● ●
    △△△         ◇◇◇                 ● ●●  ●
```

## Reinforcement Learning

### Concept

An agent learns to make decisions by interacting with an environment and receiving rewards or penalties.

```
+----------------------------------------------------------+
|              REINFORCEMENT LEARNING                       |
+----------------------------------------------------------+
|                                                          |
|                      ┌─────────┐                         |
|         State (S)    │         │    Action (A)           |
|    ┌────────────────▶│  AGENT  │────────────────┐        |
|    │                 │         │                │        |
|    │                 └─────────┘                │        |
|    │                      ▲                     ▼        |
|    │              Reward (R)              ┌─────────┐    |
|    │                 │                    │         │    |
|    └─────────────────┴────────────────────│ENVIRON- │    |
|                                           │  MENT   │    |
|                                           └─────────┘    |
+----------------------------------------------------------+

Goal: Learn policy π(s) → a that maximizes cumulative reward
```

### Key Components

| Component | Description | Example (Chess) |
|-----------|-------------|-----------------|
| State (S) | Current situation | Board position |
| Action (A) | Possible moves | Legal chess moves |
| Reward (R) | Feedback signal | +1 win, -1 loss, 0 draw |
| Policy (π) | Strategy | Which move to make |

## The ML Pipeline

### Workflow

```
┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐
│  Data   │───▶│  Data   │───▶│ Feature │───▶│  Model  │───▶│ Model   │
│Collection│    │Cleaning │    │Engineering│  │Training │    │Evaluation│
└─────────┘    └─────────┘    └─────────┘    └─────────┘    └─────────┘
     │                                                            │
     │                                                            │
     │              ┌─────────────────────────────────┐           │
     └──────────────│        Deployment               │◀──────────┘
                    │   (if performance is good)      │
                    └─────────────────────────────────┘
```

### 1. Data Collection

```
Sources of Data:
• Databases
• APIs
• Web scraping
• Sensors/IoT
• Manual labeling
• Existing datasets

Data Quality Considerations:
• Volume (enough data?)
• Variety (diverse examples?)
• Veracity (accurate?)
• Velocity (how often updated?)
```

### 2. Data Preprocessing

```
Common Preprocessing Steps:

1. Handling Missing Values:
   • Remove rows/columns
   • Impute with mean/median/mode
   • Use prediction models

2. Encoding Categorical Variables:
   Color: [Red, Blue, Green]
   One-hot: [1,0,0], [0,1,0], [0,0,1]
   Label:   0, 1, 2

3. Feature Scaling:
   • Min-Max Normalization: x' = (x - min)/(max - min)
   • Standardization: x' = (x - μ)/σ

4. Handling Outliers:
   • Remove
   • Clip/Cap
   • Transform (log, sqrt)
```

### 3. Feature Engineering

```
Creating Better Features:

Original Features → Engineered Features

Example: Date → Day of week, Month, Year, Is_weekend

+------------+     +------------+------------+----------+
| Timestamp  | ──▶ | DayOfWeek  |   Month    | IsWeekend|
+------------+     +------------+------------+----------+
| 2024-01-15 |     |     1      |     1      |    0     |
| 2024-01-20 |     |     6      |     1      |    1     |
+------------+     +------------+------------+----------+
```

### 4. Train-Test Split

```
Dataset Split:

Full Dataset (100%)
├── Training Set (60-80%)
│   └── Used to train the model
├── Validation Set (10-20%)
│   └── Used to tune hyperparameters
└── Test Set (10-20%)
    └── Used for final evaluation

         ┌───────────────────────────────────────────┐
         │▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│░░░░░░░│████████████│
         │      Training        │ Valid │    Test    │
         │        70%           │  15%  │    15%     │
         └───────────────────────────────────────────┘
```

## Model Evaluation

### Classification Metrics

```
Confusion Matrix:

                    Predicted
                 Positive  Negative
              ┌──────────┬──────────┐
   Actual     │    TP    │    FN    │  Positive
              ├──────────┼──────────┤
              │    FP    │    TN    │  Negative
              └──────────┴──────────┘

TP = True Positive   (correctly predicted positive)
TN = True Negative   (correctly predicted negative)
FP = False Positive  (incorrectly predicted positive - Type I error)
FN = False Negative  (incorrectly predicted negative - Type II error)
```

### Key Metrics

```
Accuracy = (TP + TN) / (TP + TN + FP + FN)
"Overall correctness"

Precision = TP / (TP + FP)
"Of predicted positives, how many are correct?"

Recall (Sensitivity) = TP / (TP + FN)
"Of actual positives, how many did we find?"

F1 Score = 2 × (Precision × Recall) / (Precision + Recall)
"Harmonic mean of Precision and Recall"

Specificity = TN / (TN + FP)
"Of actual negatives, how many did we identify?"
```

### Example Calculation

```
Medical Diagnosis Example:

Confusion Matrix:
              Predicted
            Disease  Healthy
Actual  Disease   80      20     (100 actual disease)
        Healthy   10     890     (900 actual healthy)

Accuracy = (80 + 890) / 1000 = 97%
Precision = 80 / (80 + 10) = 88.9%
Recall = 80 / (80 + 20) = 80%
F1 Score = 2 × (0.889 × 0.8) / (0.889 + 0.8) = 84.2%
Specificity = 890 / (890 + 10) = 98.9%
```

### Regression Metrics

```
Mean Absolute Error (MAE):
MAE = (1/n) Σ|yᵢ - ŷᵢ|

Mean Squared Error (MSE):
MSE = (1/n) Σ(yᵢ - ŷᵢ)²

Root Mean Squared Error (RMSE):
RMSE = √MSE

R² Score (Coefficient of Determination):
R² = 1 - (Σ(yᵢ - ŷᵢ)²) / (Σ(yᵢ - ȳ)²)

Where:
  yᵢ = actual value
  ŷᵢ = predicted value
  ȳ = mean of actual values
  n = number of samples
```

## Bias-Variance Tradeoff

### Concept

```
Total Error = Bias² + Variance + Irreducible Error

+----------------+-------------------------------------------+
|                |                                           |
|    Bias        | Error from wrong assumptions in model     |
|                | (underfitting)                            |
+----------------+-------------------------------------------+
|    Variance    | Error from sensitivity to training data   |
|                | (overfitting)                             |
+----------------+-------------------------------------------+
|   Irreducible  | Noise inherent in the data               |
|   Error        |                                           |
+----------------+-------------------------------------------+
```

### Visual Representation

```
     High Bias                        Low Bias
     Low Variance                     High Variance
     (Underfitting)                   (Overfitting)

        ●   ●                            ●───●
       ●     ●                          ●     ●
      ───────────                      ●       ●
     ●         ●                        ●     ●
                                         ●───●

    Simple model                     Complex model
    Misses patterns                  Fits noise


                    Low Bias
                    Low Variance
                    (Good Fit)

                       ●  ●
                      ●    ●
                     ───────
                    ●        ●

                  Balanced model
                  Captures pattern
```

### Model Complexity Graph

```
     Error
       ▲
       │
       │╲                        ╱
       │ ╲   Total Error        ╱
       │  ╲                    ╱
       │   ╲                  ╱
       │    ╲    ╭────╮      ╱
       │     ╲  ╱      ╲    ╱
       │      ╲╱        ╲  ╱
       │       │         ╲╱
       │       │         │
       │ Bias² │Variance │
       └───────┴─────────┴──────────▶
         Low    Optimal    High
              Complexity
```

## Cross-Validation

### K-Fold Cross-Validation

```
K-Fold Cross-Validation (K=5):

Fold 1: [TEST][Train][Train][Train][Train]
Fold 2: [Train][TEST][Train][Train][Train]
Fold 3: [Train][Train][TEST][Train][Train]
Fold 4: [Train][Train][Train][TEST][Train]
Fold 5: [Train][Train][Train][Train][TEST]

Final Score = Average of all K test scores

Advantages:
• Uses all data for both training and testing
• Reduces variance in evaluation
• Better estimate of model performance
```

### Stratified K-Fold

```
Preserves class distribution in each fold.

Original data: 80% Class A, 20% Class B

Each fold also has: 80% Class A, 20% Class B

Important for imbalanced datasets!
```

## Overfitting and Underfitting

### Diagnosis

```
+----------------+------------------+------------------+
|                | Training Error   | Validation Error |
+----------------+------------------+------------------+
| Underfitting   |      High        |       High       |
| (High Bias)    |                  |                  |
+----------------+------------------+------------------+
| Good Fit       |      Low         |       Low        |
|                |                  |                  |
+----------------+------------------+------------------+
| Overfitting    |      Low         |       High       |
| (High Variance)|                  |                  |
+----------------+------------------+------------------+
```

### Solutions

```
For Underfitting:
• Add more features
• Use more complex model
• Decrease regularization
• Train longer

For Overfitting:
• Add more training data
• Use simpler model
• Add regularization
• Feature selection
• Early stopping
• Dropout (for neural networks)
```

## Regularization

### Concept

Regularization prevents overfitting by adding a penalty term to the loss function.

### L1 and L2 Regularization

```
Original Loss Function:
L = Σ(yᵢ - ŷᵢ)²

L1 Regularization (Lasso):
L = Σ(yᵢ - ŷᵢ)² + λ Σ|wⱼ|

• Produces sparse models (some weights become exactly 0)
• Feature selection built-in

L2 Regularization (Ridge):
L = Σ(yᵢ - ŷᵢ)² + λ Σwⱼ²

• Shrinks all weights towards zero
• No weights become exactly zero
• More stable

Elastic Net (L1 + L2):
L = Σ(yᵢ - ŷᵢ)² + λ₁ Σ|wⱼ| + λ₂ Σwⱼ²

Where:
  λ = regularization strength (hyperparameter)
  wⱼ = model weights
```

### Effect of Regularization

```
         │         λ = 0      λ = 0.1    λ = 1      λ = 10
         │         (No reg)   (Weak)     (Medium)   (Strong)
─────────┼─────────────────────────────────────────────────
Training │ Error    Very Low   Low        Medium     High
─────────┼─────────────────────────────────────────────────
Test     │ Error    High       Low        Low        High
─────────┼─────────────────────────────────────────────────
Fit      │          Overfit    Good       Good       Underfit
```

## Hyperparameter Tuning

### Grid Search

```
Search all combinations of hyperparameters:

learning_rate = [0.01, 0.1, 1.0]
max_depth = [3, 5, 7]

Grid:
+-------------+-------------+-------------+
|  lr=0.01    |  lr=0.01    |  lr=0.01    |
|  depth=3    |  depth=5    |  depth=7    |
+-------------+-------------+-------------+
|  lr=0.1     |  lr=0.1     |  lr=0.1     |
|  depth=3    |  depth=5    |  depth=7    |
+-------------+-------------+-------------+
|  lr=1.0     |  lr=1.0     |  lr=1.0     |
|  depth=3    |  depth=5    |  depth=7    |
+-------------+-------------+-------------+

Total: 3 × 3 = 9 combinations to evaluate
```

### Random Search

```
Randomly sample hyperparameters from distributions:

learning_rate ~ Uniform(0.001, 1.0)
max_depth ~ Integer(1, 10)

Advantages over Grid Search:
• More efficient for high-dimensional spaces
• Can explore wider range
• Often finds good parameters faster
```

## Summary

| Concept | Key Points |
|---------|------------|
| **ML Definition** | Learning from data to improve performance |
| **Supervised** | Learn from labeled data |
| **Unsupervised** | Find patterns in unlabeled data |
| **Reinforcement** | Learn from rewards through interaction |
| **Evaluation** | Accuracy, Precision, Recall, F1, RMSE |
| **Overfitting** | Low training error, high test error |
| **Underfitting** | High training and test error |
| **Regularization** | L1 (Lasso), L2 (Ridge) penalties |
| **Cross-Validation** | K-fold for robust evaluation |

## Key Formulas

```
Classification Metrics:
Accuracy = (TP + TN) / (TP + TN + FP + FN)
Precision = TP / (TP + FP)
Recall = TP / (TP + FN)
F1 = 2 × Precision × Recall / (Precision + Recall)

Regression Metrics:
MAE = (1/n) Σ|yᵢ - ŷᵢ|
MSE = (1/n) Σ(yᵢ - ŷᵢ)²
RMSE = √MSE
R² = 1 - SS_res/SS_tot

Feature Scaling:
Min-Max: x' = (x - min)/(max - min)
Z-score: x' = (x - μ)/σ

Regularized Loss:
L1: L + λΣ|wⱼ|
L2: L + λΣwⱼ²
```

## Practice Questions

1. **Classify the following** as supervised, unsupervised, or reinforcement learning:
   - Predicting house prices
   - Grouping customers by purchasing behavior
   - A robot learning to walk
   - Detecting spam emails

2. **Given the confusion matrix** below, calculate Accuracy, Precision, Recall, and F1:
   ```
               Predicted
             Pos    Neg
   Actual Pos  45     15
          Neg  10    130
   ```

3. **Explain the difference** between overfitting and underfitting with examples.

4. **When would you choose** L1 regularization over L2?

5. **Design a 5-fold cross-validation** procedure for a dataset with 100 samples.

6. **Describe the steps** in a typical ML pipeline for predicting customer churn.
