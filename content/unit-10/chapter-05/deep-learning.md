---
title: "Deep Learning"
lastUpdated: "2026-02-10"
---

# Deep Learning

## Introduction

**Deep Learning** is a subset of machine learning that uses neural networks with many layers (deep neural networks) to learn hierarchical representations of data.

```
Machine Learning vs Deep Learning:

Traditional ML:                    Deep Learning:
┌──────────┐   ┌──────────┐       ┌──────────┐   ┌──────────┐
│   Raw    │   │  Hand-   │       │   Raw    │   │  Deep    │
│   Data   │──▶│ crafted  │──▶    │   Data   │──▶│  Neural  │──▶ Output
│          │   │ Features │       │          │   │  Network │
└──────────┘   └──────────┘       └──────────┘   └──────────┘

Feature engineering required       Features learned automatically
```

## Why Deep Networks?

### Hierarchical Feature Learning

```
Image Recognition Example:

Layer 1: Edges, simple patterns
    ┌─┐ ┌──┐ ┌───┐
    │/│ │──│ │\  │
    └─┘ └──┘ └───┘

Layer 2: Parts, textures
    ┌───┐ ┌───┐ ┌───┐
    │👁 │ │👃 │ │👄 │
    └───┘ └───┘ └───┘

Layer 3: Object parts
    ┌─────┐ ┌─────┐
    │Face │ │Hair │
    └─────┘ └─────┘

Layer 4: Full objects
    ┌───────────┐
    │   Person  │
    └───────────┘
```

### Depth vs Width

```
Theorem: Deep networks can represent functions more
efficiently than shallow networks.

Example: Representing a function that requires:
• Shallow network: 2ⁿ neurons
• Deep network: O(n) neurons

        Width (Wide & Shallow)         Depth (Narrow & Deep)
        ○○○○○○○○○○○○○○○○○            ○─○
        ╲│╱ │╱╲│ ╲│╱ │╱╲│            │╲│
             ○                        ○─○
                                      │╲│
                                      ○─○
                                      │╲│
                                       ○
```

## Convolutional Neural Networks (CNN)

### Motivation

```
Problem with fully connected layers for images:

Image: 224 × 224 × 3 = 150,528 pixels
Hidden layer: 1000 neurons
Parameters: 150,528 × 1000 = 150 million!

Issues:
• Too many parameters (overfitting)
• No spatial structure preserved
• Computationally expensive

Solution: Convolutional layers that:
• Share weights (fewer parameters)
• Preserve spatial relationships
• Are translation invariant
```

### Convolution Operation

```
Input image         Filter (Kernel)      Feature Map
┌───┬───┬───┬───┐   ┌───┬───┬───┐       ┌───┬───┐
│ 1 │ 2 │ 3 │ 0 │   │ 1 │ 0 │ 1 │       │ 8 │ 6 │
├───┼───┼───┼───┤   ├───┼───┼───┤  ──▶  ├───┼───┤
│ 4 │ 5 │ 6 │ 1 │   │ 0 │ 1 │ 0 │       │ 5 │ 9 │
├───┼───┼───┼───┤   ├───┼───┼───┤       └───┴───┘
│ 7 │ 8 │ 9 │ 2 │   │ 1 │ 0 │ 1 │
├───┼───┼───┼───┤   └───┴───┴───┘
│ 3 │ 4 │ 5 │ 6 │

Calculation for top-left:
1×1 + 2×0 + 3×1 + 4×0 + 5×1 + 6×0 + 7×1 + 8×0 + 9×1
= 1 + 3 + 5 + 7 + 9 = 25... wait, let me recalculate:
= 1 + 0 + 3 + 0 + 5 + 0 + 7 + 0 + 9 = 25

Actually with the sliding window:
(1×1 + 2×0 + 3×1) + (4×0 + 5×1 + 6×0) + (7×1 + 8×0 + 9×1)
= (1+0+3) + (0+5+0) + (7+0+9) = 4 + 5 + 16 = 25

Output[0,0] = 25
```

### CNN Architecture Components

```
1. CONVOLUTIONAL LAYER
   Applies filters to detect features

   Input: H × W × C_in
   Filter: K × K × C_in × C_out
   Output: H' × W' × C_out

   H' = (H - K + 2P) / S + 1
   W' = (W - K + 2P) / S + 1

   Where:
   K = kernel size
   P = padding
   S = stride

2. POOLING LAYER (Max or Average)
   Reduces spatial dimensions

   Max Pooling (2×2):
   ┌───┬───┐     ┌───┐
   │ 1 │ 3 │     │   │
   ├───┼───┤ ──▶ │ 4 │  (max of 1,3,2,4)
   │ 2 │ 4 │     │   │
   └───┴───┘     └───┘

3. FULLY CONNECTED LAYER
   At the end for classification

4. ACTIVATION (ReLU)
   After each conv layer
```

### CNN Architecture Diagram

```
Input Image      Conv+ReLU        Pool        Conv+ReLU       Pool        FC         Output
224×224×3       220×220×64      110×110×64   106×106×128   53×53×128    4096       1000

┌─────────┐     ┌─────────┐     ┌────────┐   ┌────────┐   ┌────────┐  ┌─────┐    ┌─────┐
│         │     │░░░░░░░░░│     │▓▓▓▓▓▓▓▓│   │████████│   │▒▒▒▒▒▒▒▒│  │     │    │     │
│  Image  │────▶│ Feature │────▶│ Reduced│───▶│More    │───▶│Smaller │──▶│Dense│───▶│Class│
│         │     │  Maps   │     │  Maps  │   │Features│   │ Features│  │     │    │     │
└─────────┘     └─────────┘     └────────┘   └────────┘   └────────┘  └─────┘    └─────┘
```

### Famous CNN Architectures

```
LeNet-5 (1998) - Digit recognition
├── Conv → Pool → Conv → Pool → FC → FC → Output
└── 60,000 parameters

AlexNet (2012) - ImageNet breakthrough
├── 5 Conv + 3 FC layers
├── ReLU activation
├── Dropout regularization
└── 60 million parameters

VGGNet (2014) - Deeper is better
├── 16-19 layers
├── 3×3 convolutions only
└── 138 million parameters

ResNet (2015) - Residual connections
├── 50-152 layers
├── Skip connections
└── Solved vanishing gradient

Comparison:
         LeNet    AlexNet    VGG-16    ResNet-50
Layers:    5         8         16         50
Error:    ~1%       15.3%     7.3%       3.6%
Params:   60K       60M       138M       25M
```

### Residual Networks (ResNet)

```
Standard Block:              Residual Block:

    x                            x ─────────────┐
    │                            │              │
    ▼                            ▼              │
┌───────┐                   ┌───────┐          │
│ Conv  │                   │ Conv  │          │
└───────┘                   └───────┘          │
    │                            │              │
    ▼                            ▼              │
┌───────┐                   ┌───────┐          │
│ Conv  │                   │ Conv  │          │
└───────┘                   └───────┘          │
    │                            │              │
    ▼                            ▼      +      │
    H(x)                    ┌───────────────────┤
                            │     F(x) + x     │
                            └───────────────────┘
                                    │
                                    ▼
                               H(x) = F(x) + x

Skip connection allows gradients to flow directly,
enabling training of very deep networks (100+ layers)
```

## Recurrent Neural Networks (RNN)

### Motivation

```
Problem: Standard NNs can't handle sequential data

Sequential data examples:
• Text: "The cat sat on the ___"
• Speech: Audio waveforms
• Time series: Stock prices
• Video: Sequence of frames

Need: Memory of previous inputs
Solution: Recurrent connections
```

### RNN Architecture

```
Unfolded RNN:

    h₀ ────▶ h₁ ────▶ h₂ ────▶ h₃ ────▶ hₜ
             ▲        ▲        ▲        ▲
             │        │        │        │
    x₀       x₁       x₂       x₃       xₜ
             │        │        │        │
             ▼        ▼        ▼        ▼
            y₁       y₂       y₃       yₜ

At each time step t:
    hₜ = f(W_hh × hₜ₋₁ + W_xh × xₜ + b_h)
    yₜ = g(W_hy × hₜ + b_y)

Where:
    hₜ = hidden state at time t
    xₜ = input at time t
    yₜ = output at time t
    W = weight matrices
    f, g = activation functions
```

### RNN Types

```
One-to-One:        One-to-Many:       Many-to-One:       Many-to-Many:
(Standard NN)      (Image Caption)    (Sentiment)        (Translation)

    ┌───┐              ┌───┐            ┌───┐              ┌───┬───┬───┐
    │ h │              │ h │───┐        │ h │              │ h │ h │ h │
    └─┬─┘              └───┘   │        └─┬─┘              └─┬─┴─┬─┴─┬─┘
      │                    │   │          │                  │   │   │
    ┌─┴─┐            ┌───┬─┴─┬─┴─┐        │              ┌───┴───┴───┴───┐
    │ y │            │ y │ y │ y │      ┌─┴─┐            │ y │ y │ y │
    └───┘            └───┴───┴───┘      │ y │            └───┴───┴───┘
                                        └───┘
      │                  │                │                     │
     x₁               Image          x₁...xₙ              x₁...xₙ
```

### Vanishing/Exploding Gradients in RNN

```
Gradient flow through time:

∂L/∂h₁ = ∂L/∂hₜ × ∂hₜ/∂hₜ₋₁ × ... × ∂h₂/∂h₁

        = ∂L/∂hₜ × ∏ᵢ₌₁ᵗ⁻¹ ∂hᵢ₊₁/∂hᵢ

Each ∂hᵢ₊₁/∂hᵢ involves W_hh:

If max eigenvalue of W_hh:
  > 1: Gradients explode (→ ∞)
  < 1: Gradients vanish (→ 0)

Problem: Can't learn long-term dependencies
Solution: LSTM, GRU
```

## Long Short-Term Memory (LSTM)

### Architecture

```
LSTM Cell:

              ┌─────────────────────────────────────────┐
              │                                         │
    cₜ₋₁ ────▶│────[×]─────────[+]─────────────────────▶│───▶ cₜ
              │     ▲           ▲                       │
              │     │           │                       │
              │  ┌──┴──┐     ┌──┴──┐                    │
              │  │Forget│    │ Input│ ×                 │
              │  │ Gate │    │ Gate │ │                 │
              │  │  fₜ  │    │  iₜ  │ │                 │
              │  └──┬──┘    └──┬──┘ │                 │
              │     │          │    ┌┴┐                │
    hₜ₋₁ ────▶│─────┴──────────┴────│c̃ₜ│               │
              │           │         └─┘                │
              │           │          │                 │
              │           │     ┌────┴────┐            │
              │           │     │ Output  │            │
              │           │     │  Gate   │            │
              │           │     │   oₜ    │            │
              │           │     └────┬────┘            │
              │           │          │    ┌──┐         │
              │           │          └───▶│×│─────────▶│───▶ hₜ
              │           │               │tanh(cₜ)│   │
              │           │               └──┘         │
              │           │                            │
    xₜ ──────▶│───────────┘                           │
              └─────────────────────────────────────────┘

Gates (all with sigmoid activation, range 0-1):
• Forget gate (fₜ): What to forget from cell state
• Input gate (iₜ): What new info to store
• Output gate (oₜ): What to output

Equations:
fₜ = σ(Wf · [hₜ₋₁, xₜ] + bf)       // Forget gate
iₜ = σ(Wi · [hₜ₋₁, xₜ] + bi)       // Input gate
c̃ₜ = tanh(Wc · [hₜ₋₁, xₜ] + bc)   // Candidate cell state
cₜ = fₜ × cₜ₋₁ + iₜ × c̃ₜ           // New cell state
oₜ = σ(Wo · [hₜ₋₁, xₜ] + bo)       // Output gate
hₜ = oₜ × tanh(cₜ)                  // Hidden state
```

### Why LSTM Works

```
Cell state cₜ acts as "memory highway":

    cₜ = fₜ × cₜ₋₁ + iₜ × c̃ₜ

• fₜ ≈ 1, iₜ ≈ 0: cₜ ≈ cₜ₋₁ (preserve memory)
• fₜ ≈ 0, iₜ ≈ 1: cₜ ≈ c̃ₜ (update memory)

Gradients can flow unchanged through cell state:
∂cₜ/∂cₜ₋₁ = fₜ (no repeated matrix multiplication!)
```

## Gated Recurrent Unit (GRU)

### Architecture

```
GRU Cell (simplified LSTM):

    hₜ₋₁ ──────┬─────────────────────[×]──────┬─────▶ hₜ
               │                       ▲       │
               │                       │       │
               ▼                       │       │
         ┌─────────┐                   │       │
         │ Reset   │                 1-zₜ     │
         │  Gate   │                   │       │
         │   rₜ    │                   │       │
         └────┬────┘             ┌─────────┐  [+]
              │                  │ Update  │   ▲
              ▼                  │  Gate   │   │
         [×]──┴──▶[tanh]────────▶│   zₜ    │   │
              ▲        h̃ₜ       └────┬────┘   │
              │                      │        │
    xₜ ───────┴──────────────────────┴────────┘

Equations:
zₜ = σ(Wz · [hₜ₋₁, xₜ])           // Update gate
rₜ = σ(Wr · [hₜ₋₁, xₜ])           // Reset gate
h̃ₜ = tanh(W · [rₜ × hₜ₋₁, xₜ])   // Candidate hidden state
hₜ = (1 - zₜ) × hₜ₋₁ + zₜ × h̃ₜ    // New hidden state
```

### LSTM vs GRU

| Aspect | LSTM | GRU |
|--------|------|-----|
| Gates | 3 (forget, input, output) | 2 (reset, update) |
| Memory | Separate cell state | Only hidden state |
| Parameters | More | Fewer |
| Training | Slower | Faster |
| Performance | Similar | Similar |

## Attention Mechanism

### Concept

```
Problem: Fixed-length encoding bottleneck in seq2seq

Without Attention:           With Attention:
    Encoder  Decoder              Encoder    Decoder
    ┌─────┐  ┌─────┐             ┌─────┐    ┌─────┐
x₁──│  h  │──│     │──y₁      x₁─│ h₁  │───╲│     │──y₁
x₂──│  h  │──│     │──y₂      x₂─│ h₂  │────│     │──y₂
x₃──│  h  │──│     │──y₃      x₃─│ h₃  │───╱│     │──y₃
    └─────┘  └─────┘             └─────┘    └─────┘
        │                              ╲   │   ╱
        ▼                               ╲  │  ╱
   Fixed-size                        Attention
   context vector                    weights

Attention allows decoder to "look at" different
parts of input for each output.
```

### Attention Calculation

```
Attention scores and weights:

1. Compute scores (how much to attend to each encoder state):
   score(hᵢ, sⱼ) = various methods:
   • Dot: hᵢᵀ sⱼ
   • General: hᵢᵀ W sⱼ
   • Concat: vᵀ tanh(W[hᵢ; sⱼ])

2. Convert to weights (softmax):
   αᵢⱼ = exp(scoreᵢⱼ) / Σₖ exp(scoreₖⱼ)

3. Compute context vector:
   cⱼ = Σᵢ αᵢⱼ hᵢ

                 Encoder states
                 h₁    h₂    h₃
                  │     │     │
                  ▼     ▼     ▼
   Decoder   sⱼ ─▶ [α₁   α₂   α₃]  (attention weights)
   state          [0.1  0.7  0.2]  (example)
                      │
                      ▼
                 Context cⱼ = 0.1h₁ + 0.7h₂ + 0.2h₃
```

## Transformers

### Architecture

```
Transformer (Attention Is All You Need, 2017):

┌─────────────────────────────────────────────────────┐
│                    TRANSFORMER                       │
├────────────────────────┬────────────────────────────┤
│        ENCODER         │         DECODER             │
├────────────────────────┼────────────────────────────┤
│  ┌──────────────────┐  │  ┌──────────────────────┐  │
│  │  Multi-Head      │  │  │  Masked Multi-Head   │  │
│  │  Self-Attention  │  │  │  Self-Attention      │  │
│  └────────┬─────────┘  │  └────────┬─────────────┘  │
│           │            │           │                 │
│  ┌────────▼─────────┐  │  ┌────────▼─────────────┐  │
│  │  Add & Norm      │  │  │  Add & Norm          │  │
│  └────────┬─────────┘  │  └────────┬─────────────┘  │
│           │            │           │                 │
│  ┌────────▼─────────┐  │  ┌────────▼─────────────┐  │
│  │  Feed Forward    │  │  │  Encoder-Decoder     │──┘
│  └────────┬─────────┘  │  │  Attention           │◀──┐
│           │            │  └────────┬─────────────┘   │
│  ┌────────▼─────────┐  │  ┌────────▼─────────────┐   │
│  │  Add & Norm      │  │  │  Add & Norm          │   │
│  └────────┬─────────┘  │  └────────┬─────────────┘   │
│           │            │           │                 │
│    × N layers          │  ┌────────▼─────────────┐   │
│           │            │  │  Feed Forward        │   │
│           └────────────┼─▶│                      │   │
│                        │  └────────┬─────────────┘   │
│                        │           │ × N layers      │
│                        │           └─────────────────┘
└────────────────────────┴────────────────────────────┘
```

### Self-Attention

```
Query, Key, Value mechanism:

Input: X = [x₁, x₂, ..., xₙ]

1. Create Q, K, V matrices:
   Q = X × Wq
   K = X × Wk
   V = X × Wv

2. Compute attention:
   Attention(Q, K, V) = softmax(QKᵀ/√dₖ) × V

Where dₖ = dimension of keys

                    Query          Key           Value
                      │             │              │
                      ▼             ▼              │
                    ┌───┐        ┌───┐            │
                    │ Q │        │ K │            │
                    └─┬─┘        └─┬─┘            │
                      │            │              │
                      └──────┬─────┘              │
                             │                    │
                        QKᵀ/√dₖ                   │
                             │                    │
                        ┌────▼────┐               │
                        │ Softmax │               │
                        └────┬────┘               │
                             │                    ▼
                      Attention ─────────────×───[V]
                       Weights                    │
                                                  ▼
                                              Output
```

### Positional Encoding

```
Since Transformers have no recurrence, position
information is added explicitly:

PE(pos, 2i) = sin(pos / 10000^(2i/d))
PE(pos, 2i+1) = cos(pos / 10000^(2i/d))

Position 0: [sin(0), cos(0), sin(0), cos(0), ...]
Position 1: [sin(1/10000⁰), cos(1/10000⁰), ...]
Position 2: [sin(2/10000⁰), cos(2/10000⁰), ...]

Input = Word Embedding + Positional Encoding
```

## Modern Deep Learning Applications

### Computer Vision

```
┌────────────────────────────────────────────────────┐
│                 COMPUTER VISION                     │
├────────────────────────────────────────────────────┤
│ Image Classification: CNN → Class label            │
│ Object Detection: CNN → Bounding boxes + labels    │
│ Semantic Segmentation: CNN → Pixel-wise labels     │
│ Image Generation: GAN → New images                 │
│ Style Transfer: CNN → Stylized images              │
└────────────────────────────────────────────────────┘
```

### Natural Language Processing

```
┌────────────────────────────────────────────────────┐
│              LANGUAGE MODELS                        │
├────────────────────────────────────────────────────┤
│ BERT (2018):  Bidirectional encoder                │
│ GPT (2018+):  Decoder-only, autoregressive         │
│ T5 (2019):    Encoder-decoder, text-to-text        │
│                                                    │
│ Applications:                                      │
│ • Text generation                                  │
│ • Translation                                      │
│ • Question answering                               │
│ • Summarization                                    │
│ • Sentiment analysis                               │
└────────────────────────────────────────────────────┘
```

## Generative Models

### Autoencoders

```
Encoder          Latent Space        Decoder
┌───────┐       ┌───────────┐       ┌───────┐
│       │       │           │       │       │
│   E   │ ───▶  │     z     │ ───▶  │   D   │ ───▶ x̂
│       │       │  (small)  │       │       │
└───────┘       └───────────┘       └───────┘
    ▲                                    │
    │                                    │
    └──────────────── x ─────────────────┘
                 (input = target)

Goal: Learn compressed representation z
Loss: ||x - x̂||² (reconstruction error)
```

### Variational Autoencoders (VAE)

```
Encoder outputs distribution parameters:

x ───▶ [Encoder] ───▶ μ, σ² ───▶ z ~ N(μ, σ²) ───▶ [Decoder] ───▶ x̂

Loss = Reconstruction Loss + KL Divergence
     = ||x - x̂||² + KL(q(z|x) || p(z))

KL term encourages z to follow prior N(0,1)
```

### Generative Adversarial Networks (GAN)

```
              Generator                    Discriminator
              ┌───────┐                    ┌───────┐
    z ───────▶│   G   │───▶ fake image ───▶│       │───▶ Real/Fake
   noise      └───────┘         │          │   D   │
                                │          │       │
              Real image ───────┴─────────▶└───────┘

Training (adversarial game):
• G tries to generate realistic images to fool D
• D tries to distinguish real from fake

Loss for D: max log(D(x)) + log(1 - D(G(z)))
Loss for G: max log(D(G(z)))  or equivalently  min log(1 - D(G(z)))
```

## Summary

| Architecture | Key Feature | Use Case |
|--------------|-------------|----------|
| **CNN** | Convolutions, local patterns | Images |
| **RNN** | Recurrence, sequences | Time series, text |
| **LSTM** | Gates, long-term memory | Long sequences |
| **GRU** | Simplified LSTM | Long sequences |
| **Transformer** | Self-attention | NLP, vision |
| **GAN** | Adversarial training | Generation |
| **VAE** | Variational inference | Generation |

## Key Formulas

```
Convolution Output Size:
H_out = (H_in - K + 2P) / S + 1

LSTM Equations:
fₜ = σ(Wf · [hₜ₋₁, xₜ] + bf)
iₜ = σ(Wi · [hₜ₋₁, xₜ] + bi)
cₜ = fₜ × cₜ₋₁ + iₜ × tanh(Wc · [hₜ₋₁, xₜ] + bc)
hₜ = σ(Wo · [hₜ₋₁, xₜ] + bo) × tanh(cₜ)

Attention:
Attention(Q,K,V) = softmax(QKᵀ/√dₖ)V

Self-Attention:
Q = XWq, K = XWk, V = XWv
```

## Practice Questions

1. **Calculate the output size** of a convolution with input 32×32, filter 5×5, stride 2, padding 1.

2. **Explain why** CNNs are better than fully connected networks for image processing.

3. **Draw the information flow** through an LSTM cell and explain each gate's purpose.

4. **Compare RNN, LSTM, and GRU** in terms of handling long sequences.

5. **Explain how attention mechanism** solves the bottleneck problem in sequence-to-sequence models.

6. **Why do Transformers need positional encoding?** What happens without it?
