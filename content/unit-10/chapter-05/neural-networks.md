---
title: "Neural Network Basics"
lastUpdated: "2026-02-10"
---

# Neural Network Basics

## Introduction

**Artificial Neural Networks (ANNs)** are computational models inspired by the structure and function of biological neural networks in the brain. They are the foundation of modern deep learning.

## Biological Inspiration

```
Biological Neuron:                  Artificial Neuron:

    Dendrites                          Inputs
       │                                 │
   ┌───┴───┐                      ┌──────┴──────┐
   │       │                      │             │
   │ Soma  │ ───▶ Axon           │   Σ → f()  │ ───▶ Output
   │       │      (output)        │             │
   └───────┘                      └─────────────┘
       │                                 │
   Synapses                          Weights
   (connections)                    (parameters)

Biological:                        Artificial:
• Dendrites receive signals        • Inputs receive data
• Soma processes signals           • Sum weighted inputs + activation
• Axon transmits output           • Output sent to next layer
• Synapses adjust strength        • Weights adjusted during learning
```

## The Perceptron

### Concept

The **perceptron** is the simplest neural network, consisting of a single artificial neuron.

### Structure

```
                    Inputs          Weights
                    x₁ ─────w₁────╲
                                   ╲
                    x₂ ─────w₂─────[Σ]───▶ f(z) ───▶ Output y
                                   ╱
                    x₃ ─────w₃────╱
                           ╱
                    1 ─────b (bias)

Mathematical Model:
z = Σᵢ wᵢxᵢ + b = w₁x₁ + w₂x₂ + w₃x₃ + b
y = f(z)  (activation function)
```

### Step Activation Function

```
f(z) = { 1  if z ≥ 0
       { 0  if z < 0

Graph:
    y
    1 ├──────────────●────────────
      │              │
      │              │
    0 ├──────────────┼────────────
      │              │
      └──────────────┼────────────▶ z
                     0
```

### Perceptron Learning Algorithm

```
function PERCEPTRON-LEARNING(training_data, learning_rate)
    initialize weights w and bias b to small random values

    repeat until convergence or max_iterations:
        for each (x, y_true) in training_data:
            // Forward pass
            z ← w · x + b
            y_pred ← step(z)

            // Update if prediction is wrong
            if y_pred ≠ y_true:
                error ← y_true - y_pred
                w ← w + learning_rate × error × x
                b ← b + learning_rate × error

    return w, b

Update Rule:
w_new = w_old + α(y_true - y_pred)x
b_new = b_old + α(y_true - y_pred)
```

### Perceptron Example: AND Gate

```
AND Truth Table:
x₁  x₂ │ y
───────┼───
 0   0 │ 0
 0   1 │ 0
 1   0 │ 0
 1   1 │ 1

After Training:
Learned weights: w₁=1, w₂=1, b=-1.5

Decision boundary: w₁x₁ + w₂x₂ + b = 0
                   x₁ + x₂ = 1.5

      x₂
    1 ├───○────●────  (1,1) → 1+1-1.5 = 0.5 > 0 → 1 ✓
      │   ╲
      │    ╲
    0 ├───○──○──────  (0,0) → 0+0-1.5 = -1.5 < 0 → 0 ✓
      └───┬───┬──────▶ x₁
          0   1

● = output 1, ○ = output 0
```

### Perceptron Limitation: XOR Problem

```
XOR Truth Table:
x₁  x₂ │ y
───────┼───
 0   0 │ 0
 0   1 │ 1
 1   0 │ 1
 1   1 │ 0

      x₂
    1 ├───●────○────   No single line can separate
      │                ● (output 1) from ○ (output 0)
      │
    0 ├───○────●────   XOR is NOT linearly separable!
      └───┬───┬──────▶ x₁
          0   1

Solution: Multi-layer networks
```

## Activation Functions

### Common Activation Functions

```
1. Step Function:
   f(z) = { 1 if z ≥ 0
          { 0 if z < 0

2. Sigmoid (Logistic):
   f(z) = 1 / (1 + e⁻ᶻ)
   Range: (0, 1)

3. Hyperbolic Tangent (tanh):
   f(z) = (eᶻ - e⁻ᶻ) / (eᶻ + e⁻ᶻ)
   Range: (-1, 1)

4. ReLU (Rectified Linear Unit):
   f(z) = max(0, z)
   Range: [0, ∞)

5. Leaky ReLU:
   f(z) = { z     if z > 0
          { αz   if z ≤ 0  (α typically 0.01)

6. Softmax (for output layer):
   f(zᵢ) = eᶻⁱ / Σⱼ eᶻʲ
   Range: (0, 1), sum to 1
```

### Visual Comparison

```
Sigmoid:               Tanh:                  ReLU:
    1│   ╭────           1│   ╭────            │      ╱
     │  ╱                 │  ╱                 │     ╱
 0.5│─●                  0│─●                  │    ╱
     │╱                   │╱                   │   ╱
    0│                  -1│                   0├──●────────
    └────────▶ z        └────────▶ z          └────────▶ z

Leaky ReLU:            Softmax (multiclass):
     │      ╱              Class 1: 0.7
     │     ╱               Class 2: 0.2
     │    ╱                Class 3: 0.1
    ╱│   ╱                 ─────────────
 ╱  │  ╱                        1.0
────├─●───────▶ z
```

### Derivatives of Activation Functions

```
For backpropagation, we need derivatives:

Sigmoid: σ'(z) = σ(z)(1 - σ(z))

Tanh: tanh'(z) = 1 - tanh²(z)

ReLU: f'(z) = { 1 if z > 0
              { 0 if z ≤ 0

Leaky ReLU: f'(z) = { 1 if z > 0
                    { α if z ≤ 0
```

## Multi-Layer Perceptron (MLP)

### Architecture

```
         Input Layer      Hidden Layer(s)      Output Layer

            x₁ ─────────○─────────────○
                      ╱ │ ╲         ╱ │ ╲
            x₂ ─────────○─────────────○──────▶ ŷ₁
                      ╲ │ ╱         ╲ │ ╱
            x₃ ─────────○─────────────○──────▶ ŷ₂
                      ╱ │ ╲         ╱
            x₄ ─────────○─────────────


Layer Notation:
• Layer 0: Input layer (no computation)
• Layer 1 to L-1: Hidden layers
• Layer L: Output layer

Neurons per layer: [n₀, n₁, n₂, ..., nₗ]
Example: [4, 3, 3, 2] means 4 inputs, 2 hidden layers (3,3), 2 outputs
```

### Forward Propagation

```
For each layer l from 1 to L:

    z⁽ˡ⁾ = W⁽ˡ⁾a⁽ˡ⁻¹⁾ + b⁽ˡ⁾    (linear combination)
    a⁽ˡ⁾ = f(z⁽ˡ⁾)              (activation)

Where:
    a⁽⁰⁾ = x                    (input)
    W⁽ˡ⁾ = weight matrix for layer l [nₗ × nₗ₋₁]
    b⁽ˡ⁾ = bias vector for layer l [nₗ × 1]
    f() = activation function

Example (2-3-2 network):
Input: x = [x₁, x₂]ᵀ

Layer 1:
    z⁽¹⁾ = W⁽¹⁾x + b⁽¹⁾
         = [w₁₁ w₁₂] [x₁]   [b₁]
           [w₂₁ w₂₂] [x₂] + [b₂]
           [w₃₁ w₃₂]        [b₃]

    a⁽¹⁾ = f(z⁽¹⁾)

Layer 2 (output):
    z⁽²⁾ = W⁽²⁾a⁽¹⁾ + b⁽²⁾
    ŷ = a⁽²⁾ = f(z⁽²⁾)
```

## Backpropagation

### Concept

Backpropagation efficiently computes gradients of the loss function with respect to all weights using the chain rule.

### Chain Rule

```
For composite function: f(g(x))

df/dx = df/dg × dg/dx

Neural Network Chain:
x → z⁽¹⁾ → a⁽¹⁾ → z⁽²⁾ → a⁽²⁾ → L (loss)

∂L/∂W⁽¹⁾ = ∂L/∂a⁽²⁾ × ∂a⁽²⁾/∂z⁽²⁾ × ∂z⁽²⁾/∂a⁽¹⁾ × ∂a⁽¹⁾/∂z⁽¹⁾ × ∂z⁽¹⁾/∂W⁽¹⁾
```

### Backpropagation Algorithm

```
function BACKPROPAGATION(x, y_true, network)
    // Forward pass
    a⁽⁰⁾ ← x
    for l = 1 to L:
        z⁽ˡ⁾ ← W⁽ˡ⁾a⁽ˡ⁻¹⁾ + b⁽ˡ⁾
        a⁽ˡ⁾ ← f(z⁽ˡ⁾)

    // Compute loss
    L ← loss(a⁽ᴸ⁾, y_true)

    // Backward pass
    δ⁽ᴸ⁾ ← ∇ₐL ⊙ f'(z⁽ᴸ⁾)    // output layer error

    for l = L-1 down to 1:
        δ⁽ˡ⁾ ← (W⁽ˡ⁺¹⁾)ᵀδ⁽ˡ⁺¹⁾ ⊙ f'(z⁽ˡ⁾)

    // Compute gradients
    for l = 1 to L:
        ∂L/∂W⁽ˡ⁾ ← δ⁽ˡ⁾(a⁽ˡ⁻¹⁾)ᵀ
        ∂L/∂b⁽ˡ⁾ ← δ⁽ˡ⁾

    return gradients
```

### Backpropagation Visualization

```
Forward Pass:                    Backward Pass:
─────────────▶                   ◀─────────────

x₁ ──┐                           ┌── ∂L/∂a₁
     │ a₁ ──┐                 ┌──│ δ₁
x₂ ──┼─────[h₁]──┐            │  └── ∂L/∂a₂
     │      │    │ o₁ ──[L]   │     δ₂
x₃ ──┤ a₂ ──┤    │            │
     │      │    │            │
     └─────[h₂]──┘            └── ∂L/∂W, ∂L/∂b

Forward: Compute activations left to right
Backward: Compute gradients right to left
```

### Numerical Example

```
Simple network: 2 inputs → 2 hidden → 1 output
Activation: Sigmoid
Loss: MSE

Given:
x = [0.5, 0.3]
y_true = 1

W⁽¹⁾ = [[0.1, 0.2],    b⁽¹⁾ = [0.1, 0.1]
        [0.3, 0.4]]

W⁽²⁾ = [[0.5, 0.6]]    b⁽²⁾ = [0.1]

Forward Pass:
z⁽¹⁾ = W⁽¹⁾x + b⁽¹⁾
     = [[0.1×0.5+0.2×0.3+0.1], [0.3×0.5+0.4×0.3+0.1]]
     = [0.21, 0.37]

a⁽¹⁾ = σ(z⁽¹⁾) = [0.552, 0.591]

z⁽²⁾ = W⁽²⁾a⁽¹⁾ + b⁽²⁾
     = 0.5×0.552 + 0.6×0.591 + 0.1 = 0.731

ŷ = a⁽²⁾ = σ(0.731) = 0.675

Loss = (1 - 0.675)² / 2 = 0.053

Backward Pass:
δ⁽²⁾ = (ŷ - y) × σ'(z⁽²⁾)
     = (0.675 - 1) × 0.675 × (1-0.675)
     = -0.325 × 0.219 = -0.071

∂L/∂W⁽²⁾ = δ⁽²⁾ × a⁽¹⁾ᵀ = -0.071 × [0.552, 0.591]
         = [-0.039, -0.042]
```

## Gradient Descent Variants

### Batch Gradient Descent

```
Update weights using ALL training examples:

for each epoch:
    gradient ← (1/m) Σᵢ ∇L(xᵢ, yᵢ)
    W ← W - α × gradient

Pros: Stable convergence
Cons: Slow for large datasets, memory intensive
```

### Stochastic Gradient Descent (SGD)

```
Update weights using ONE example at a time:

for each epoch:
    shuffle training data
    for each (x, y) in training data:
        gradient ← ∇L(x, y)
        W ← W - α × gradient

Pros: Fast updates, can escape local minima
Cons: Noisy, may not converge smoothly
```

### Mini-Batch Gradient Descent

```
Update weights using a BATCH of examples:

for each epoch:
    shuffle training data
    for each batch B of size n:
        gradient ← (1/n) Σᵢ∈B ∇L(xᵢ, yᵢ)
        W ← W - α × gradient

Typical batch sizes: 32, 64, 128, 256
Balances stability and speed
```

### Comparison

```
        Batch GD              SGD               Mini-batch GD

Cost │  ╲                 │  ╱╲              │    ╲
     │   ╲                │ ╱  ╲╱╲          │     ╲╱╲
     │    ╲               │╱      ╲╱        │       ╲╱╲
     │     ╲              │         ╲       │          ╲
     └──────────▶        └──────────▶      └──────────▶
         Iterations

     Smooth, slow         Noisy, fast        Balanced
```

## Advanced Optimizers

### Momentum

```
Adds "velocity" to gradient descent:

v ← β × v + (1-β) × ∇L
W ← W - α × v

β = momentum coefficient (typically 0.9)

Effect: Accelerates in consistent directions,
        dampens oscillations
```

### Adam (Adaptive Moment Estimation)

```
Combines momentum with adaptive learning rates:

m ← β₁ × m + (1-β₁) × ∇L          // First moment (mean)
v ← β₂ × v + (1-β₂) × (∇L)²       // Second moment (variance)

m̂ ← m / (1 - β₁ᵗ)                 // Bias correction
v̂ ← v / (1 - β₂ᵗ)

W ← W - α × m̂ / (√v̂ + ε)

Default: β₁=0.9, β₂=0.999, ε=10⁻⁸
```

## Loss Functions

### Regression

```
Mean Squared Error (MSE):
L = (1/m) Σᵢ (yᵢ - ŷᵢ)²

Mean Absolute Error (MAE):
L = (1/m) Σᵢ |yᵢ - ŷᵢ|
```

### Classification

```
Binary Cross-Entropy:
L = -(1/m) Σᵢ [yᵢ log(ŷᵢ) + (1-yᵢ) log(1-ŷᵢ)]

Categorical Cross-Entropy (multiclass):
L = -(1/m) Σᵢ Σⱼ yᵢⱼ log(ŷᵢⱼ)

Where:
  yᵢⱼ = 1 if sample i belongs to class j
  ŷᵢⱼ = predicted probability of class j for sample i
```

## Weight Initialization

### Why It Matters

```
Bad Initialization:
• Weights too large → Gradients explode
• Weights too small → Gradients vanish
• All same value → Symmetric neurons (never differentiate)
```

### Common Initialization Methods

```
Random Uniform/Normal:
W ~ Uniform(-a, a) or W ~ Normal(0, σ²)

Xavier/Glorot (for tanh, sigmoid):
W ~ Normal(0, 2/(nᵢₙ + nₒᵤₜ))
or
W ~ Uniform(-√(6/(nᵢₙ+nₒᵤₜ)), √(6/(nᵢₙ+nₒᵤₜ)))

He (for ReLU):
W ~ Normal(0, 2/nᵢₙ)

Where:
  nᵢₙ = number of input units
  nₒᵤₜ = number of output units
```

## Regularization in Neural Networks

### L2 Regularization (Weight Decay)

```
L_total = L_data + λ Σ ||W||²

Update with weight decay:
W ← W - α(∇L + 2λW)
```

### Dropout

```
During training, randomly "drop" neurons with probability p:

       Without Dropout:           With Dropout:

       ○───○───○                  ○───╳───○
      ╱│╲ ╱│╲ ╱│╲                ╱│╲   ╲ ╱│╲
     ○─○─○─○─○─○─○              ○─○─╳─○─○─○─╳

• Training: Each neuron active with probability (1-p)
• Testing: All neurons active, weights scaled by (1-p)

Effect: Prevents co-adaptation, like training ensemble
```

### Early Stopping

```
Monitor validation loss, stop when it starts increasing:

    Loss
      │
      │ ╲  Training loss
      │  ╲___________
      │
      │     Validation loss
      │    ╱ ╲
      │   ╱   ╲_________
      │  ╱         │
      └──────────────────▶ Epochs
              │
         Stop here
```

## Summary

| Concept | Key Points |
|---------|------------|
| **Perceptron** | Single neuron, linear classifier |
| **Activation Functions** | Introduce non-linearity (ReLU, Sigmoid, etc.) |
| **MLP** | Multiple layers, universal approximator |
| **Forward Propagation** | Compute outputs layer by layer |
| **Backpropagation** | Compute gradients using chain rule |
| **Gradient Descent** | Batch, Stochastic, Mini-batch |
| **Adam** | Adaptive learning rate optimizer |
| **Regularization** | L2, Dropout, Early stopping |

## Key Formulas

```
Perceptron:
y = f(Σᵢ wᵢxᵢ + b)

Forward Propagation:
z⁽ˡ⁾ = W⁽ˡ⁾a⁽ˡ⁻¹⁾ + b⁽ˡ⁾
a⁽ˡ⁾ = f(z⁽ˡ⁾)

Backpropagation:
δ⁽ˡ⁾ = (W⁽ˡ⁺¹⁾)ᵀδ⁽ˡ⁺¹⁾ ⊙ f'(z⁽ˡ⁾)
∂L/∂W⁽ˡ⁾ = δ⁽ˡ⁾(a⁽ˡ⁻¹⁾)ᵀ

Sigmoid and Derivative:
σ(z) = 1/(1+e⁻ᶻ)
σ'(z) = σ(z)(1-σ(z))

ReLU and Derivative:
f(z) = max(0,z)
f'(z) = {1 if z>0, 0 otherwise}
```

## Practice Questions

1. **Implement a perceptron** to learn the OR function. Show the weight updates for each training example.

2. **Why can't a single perceptron** solve the XOR problem? How does adding a hidden layer help?

3. **Perform forward propagation** for a 2-2-1 network with given weights and input [0.5, 0.8].

4. **Derive the gradient** ∂L/∂W⁽¹⁾ for a 2-layer network using backpropagation.

5. **Compare ReLU and Sigmoid** activation functions. When would you prefer one over the other?

6. **Explain the vanishing gradient problem** and how ReLU helps address it.
