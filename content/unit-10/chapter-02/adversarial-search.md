---
title: "Adversarial Search"
lastUpdated: "2026-02-10"
---

# Adversarial Search

## Introduction

**Adversarial search** deals with problems where multiple agents have conflicting goals, typically in competitive game environments. These are also called **game-playing** or **game-theoretic** search problems.

## Game Theory Basics

### Types of Games

| Property | Type 1 | Type 2 |
|----------|--------|--------|
| **Information** | Perfect | Imperfect |
| **Determinism** | Deterministic | Stochastic |
| **Players** | Two-player | Multi-player |
| **Sum** | Zero-sum | Non-zero-sum |

### Game Classification

```
                    GAMES
                      │
          ┌───────────┴───────────┐
    Deterministic              Chance
          │                       │
    ┌─────┴─────┐           ┌─────┴─────┐
  Perfect    Imperfect    Perfect    Imperfect
    │           │            │           │
  Chess    Battleship    Backgammon    Poker
  Checkers  Stratego     Monopoly     Bridge
  Go                     Yahtzee
  Tic-tac-toe
```

## Game Tree

A **game tree** represents all possible game states and moves.

### Structure

```
MAX's move    ─────────────▶      A (root)
(our agent)                      / \
                                /   \
MIN's move    ─────────────▶  B       C
(opponent)                   /|\     /|\
                            / | \   / | \
MAX's move    ─────────────▶D  E  F G  H  I
                           ...    ...

Levels alternate between MAX and MIN players
```

### Example: Tic-Tac-Toe Game Tree

```
                    Initial
                    +---+---+---+
                    |   |   |   |
                    +---+---+---+
                    |   |   |   |
                    +---+---+---+
                    |   |   |   |
                    +---+---+---+
                         │
        ┌────────────────┼────────────────┐
        │                │                │
   +---+---+---+    +---+---+---+    +---+---+---+
   | X |   |   |    |   | X |   |    |   |   |   |
   +---+---+---+    +---+---+---+    +---+---+---+
   |   |   |   |    |   |   |   |    |   | X |   |  ... (9 moves)
   +---+---+---+    +---+---+---+    +---+---+---+
   |   |   |   |    |   |   |   |    |   |   |   |
   +---+---+---+    +---+---+---+    +---+---+---+

Branching factor varies: 9, 8, 7, 6, 5, 4, 3, 2, 1
Total game tree size: 9! = 362,880 terminal positions
(Many are duplicates; unique positions ≈ 5,478)
```

## Minimax Algorithm

### Concept

**Minimax** determines the optimal strategy by assuming both players play perfectly:
- **MAX** tries to maximize the utility
- **MIN** tries to minimize the utility

### Minimax Value

```
            ⎧ UTILITY(s)                    if TERMINAL-TEST(s)
            ⎪
MINIMAX(s) = ⎨ max MINIMAX(RESULT(s,a))     if PLAYER(s) = MAX
            ⎪ a∈ACTIONS(s)
            ⎪
            ⎩ min MINIMAX(RESULT(s,a))     if PLAYER(s) = MIN
              a∈ACTIONS(s)
```

### Algorithm

```
function MINIMAX-DECISION(state) returns action
    return argmax MINIMAX-VALUE(RESULT(state, a))
            a∈ACTIONS(state)

function MINIMAX-VALUE(state) returns utility value
    if TERMINAL-TEST(state) then
        return UTILITY(state)

    if PLAYER(state) = MAX then
        return max MINIMAX-VALUE(RESULT(state, a))
                a∈ACTIONS(state)
    else
        return min MINIMAX-VALUE(RESULT(state, a))
                a∈ACTIONS(state)
```

### Minimax Example

```
                           MAX
                            A
                           /|\
                          / | \
                         /  |  \
                    MIN B   C   D
                       /|   |   |\
                      / |   |   | \
                     E  F   G   H  I
                     3  12  8   2  14

Step-by-step evaluation:

1. Terminal values: E=3, F=12, G=8, H=2, I=14

2. MIN level (B, C, D):
   B = min(3, 12) = 3
   C = min(8) = 8
   D = min(2, 14) = 2

                            A
                           /|\
                          / | \
                     [3] B  C [8]  D [2]
                        /|   |    |\
                       / |   |    | \
                      3  12  8    2  14

3. MAX level (A):
   A = max(3, 8, 2) = 8

                           [8]
                            A
                           /|\
                          / | \
                     [3] B  C [8] ← Best move
                             |
                             8

Optimal move: A → C (leads to value 8)
```

### Minimax Properties

| Property | Value |
|----------|-------|
| **Complete?** | Yes (if tree is finite) |
| **Optimal?** | Yes (against optimal opponent) |
| **Time** | O(b^m) |
| **Space** | O(bm) (DFS exploration) |

### Complexity Analysis

```
Chess Example:
  Branching factor b ≈ 35
  Game length m ≈ 100 moves

  Nodes to examine: 35^100 ≈ 10^154

  This is IMPOSSIBLE to compute!
  (More than atoms in observable universe ≈ 10^80)
```

## Alpha-Beta Pruning

### Concept

Alpha-beta pruning eliminates branches that cannot affect the final decision, without changing the result.

### Key Values

```
α (alpha) = Best value MAX can guarantee at current level or above
            (MAX's lower bound)

β (beta)  = Best value MIN can guarantee at current level or above
            (MIN's upper bound)

Pruning condition: α ≥ β (no need to explore further)
```

### Algorithm

```
function ALPHA-BETA-SEARCH(state) returns action
    v ← MAX-VALUE(state, -∞, +∞)
    return action in ACTIONS(state) with value v

function MAX-VALUE(state, α, β) returns utility value
    if TERMINAL-TEST(state) then return UTILITY(state)

    v ← -∞
    for each action in ACTIONS(state) do
        v ← max(v, MIN-VALUE(RESULT(state, action), α, β))
        if v ≥ β then return v          // β cutoff
        α ← max(α, v)
    return v

function MIN-VALUE(state, α, β) returns utility value
    if TERMINAL-TEST(state) then return UTILITY(state)

    v ← +∞
    for each action in ACTIONS(state) do
        v ← min(v, MAX-VALUE(RESULT(state, action), α, β))
        if v ≤ α then return v          // α cutoff
        β ← min(β, v)
    return v
```

### Alpha-Beta Example

```
                           MAX [α=-∞, β=+∞]
                            A
                          / | \
                         /  |  \
                        /   |   \
                   MIN B    C    D
                      /|\   |   /|\
                     / | \  |  / | \
                    3  12 8 2 14 5  2

Step 1: Explore B's first child
        A: α=-∞, β=+∞
        B: α=-∞, β=+∞
        Return 3 from left child
        B: v=3, update β=3

                            A
                          / | \
                     [3] B  C   D
                        /
                       3

Step 2: Explore B's second child
        Return 12
        B: v=min(3,12)=3
        No pruning (α=-∞ < β=3)

Step 3: Explore B's third child
        Return 8
        B: v=min(3,8)=3
        B returns 3 to A

                            A [α=3]
                          / | \
                     [3] B  C   D

Step 4: A updates α=3
        Explore C
        C: α=3, β=+∞
        First child returns 2
        C: v=2
        v=2 ≤ α=3 → PRUNE! (α cutoff)

                            A [α=3]
                          / | \
                     [3] B [2]C  D
                           |
                           2
                      (remaining children pruned)

Step 5: Explore D
        D: α=3, β=+∞
        First child returns 14
        D: v=14, β=14
        No prune yet...

        Second child returns 5
        D: v=min(14,5)=5
        5 > α=3, no prune

        Third child returns 2
        D: v=min(5,2)=2
        2 ≤ α=3 → PRUNE rest of D!

Final tree with pruning:

                           [3]
                            A
                          / | \
                     [3] B [2]C [2]D
                        /|   |   /|\
                       3 12  2  14 5 2
                          8  ✗      ✗

Best move: A → B (value 3)
```

### Pruning Visualization

```
α cutoff (at MIN node):
When MIN finds a value ≤ α, prune remaining children
(MAX already has a better option elsewhere)

          MAX [α=5]
           │
      MIN [v=3]  ← 3 ≤ 5, prune!
         / | \
        3  ?  ?   ← Not explored

β cutoff (at MAX node):
When MAX finds a value ≥ β, prune remaining children
(MIN already has a better option elsewhere)

          MIN [β=5]
           │
      MAX [v=7]  ← 7 ≥ 5, prune!
         / | \
        7  ?  ?   ← Not explored
```

### Alpha-Beta Properties

| Property | Value |
|----------|-------|
| **Pruning** | Depends on move ordering |
| **Time (worst)** | O(b^m) (no pruning) |
| **Time (best)** | O(b^(m/2)) (perfect ordering) |
| **Time (random)** | O(b^(3m/4)) (average case) |
| **Space** | O(bm) |

### Move Ordering

```
Perfect ordering:
  - At MAX nodes: examine best moves first (highest value)
  - At MIN nodes: examine best moves first (lowest value)

With perfect ordering:
  Original: b^m nodes
  Pruned: b^(m/2) nodes

Example: Chess
  Without pruning: 35^100 ≈ 10^154 nodes
  With pruning:    35^50  ≈ 10^77 nodes
  (Still huge, but much better!)

Move ordering heuristics:
  1. Killer move heuristic (moves that caused cutoffs before)
  2. History heuristic (moves that were good in similar positions)
  3. Iterative deepening (use previous iteration's best moves)
```

### Effective Branching Factor

```
With alpha-beta and good ordering:

b_eff = √b (effective branching factor)

Chess: b ≈ 35 → b_eff ≈ 6
This allows searching roughly twice as deep!
```

## Evaluation Functions

### Purpose

When we can't search to terminal states, we need a **heuristic evaluation function** to estimate the value of non-terminal states.

### Design Principles

```
Evaluation Function h(s):
1. h(terminal win) = +∞
2. h(terminal loss) = -∞
3. h should order terminal states same as true utility
4. Should be fast to compute
5. Should strongly correlate with actual winning chances
```

### Example: Chess Evaluation

```
Simple material evaluation:
h(s) = w₁(#Pawns) + w₂(#Knights) + w₃(#Bishops) +
       w₄(#Rooks) + w₅(#Queens) - [opponent's pieces]

Typical weights:
+------------------+-------+
| Piece            | Value |
+------------------+-------+
| Pawn             | 1     |
| Knight           | 3     |
| Bishop           | 3     |
| Rook             | 5     |
| Queen            | 9     |
| King             | ∞     |
+------------------+-------+

More sophisticated:
h(s) = Material + Mobility + King Safety +
       Pawn Structure + Center Control + ...
```

### Example: Tic-Tac-Toe Evaluation

```
h(s) = (Number of rows/cols/diags open for MAX) -
       (Number of rows/cols/diags open for MIN)

Example position:
+---+---+---+
| X |   |   |
+---+---+---+
|   | O |   |
+---+---+---+
|   |   |   |
+---+---+---+

MAX (X): 6 open lines (3 rows + 2 diags + 1 col)
MIN (O): 4 open lines (2 rows + 2 cols)
h(s) = 6 - 4 = +2 (favorable for MAX)
```

## Depth-Limited Minimax

### Algorithm with Cutoff

```
function ALPHA-BETA-CUTOFF(state, d, α, β) returns utility estimate
    if CUTOFF-TEST(state, d) then return EVAL(state)

    if PLAYER(state) = MAX then
        v ← -∞
        for each action in ACTIONS(state) do
            v ← max(v, ALPHA-BETA-CUTOFF(RESULT(state,action), d+1, α, β))
            if v ≥ β then return v
            α ← max(α, v)
        return v
    else
        v ← +∞
        for each action in ACTIONS(state) do
            v ← min(v, ALPHA-BETA-CUTOFF(RESULT(state,action), d+1, α, β))
            if v ≤ α then return v
            β ← min(β, v)
        return v

function CUTOFF-TEST(state, depth)
    return TERMINAL-TEST(state) or depth > DEPTH_LIMIT
```

## Quiescence Search

### Problem: Horizon Effect

```
The horizon effect occurs when the search stops at a
critical moment, missing important consequences.

Example (Chess):
Position at depth limit:
  +---+---+---+---+
  |   | K |   |   |
  +---+---+---+---+
  |   | Q |   |   |  Evaluation: +9 (Queen captured!)
  +---+---+---+---+
  | r |   |   |   |  But rook will capture queen next move!
  +---+---+---+---+

Without quiescence: h(s) = +9 (winning!)
With quiescence:   h(s) = +4 (queen lost, only up rook)
```

### Solution: Quiescence Search

```
function QUIESCENCE-SEARCH(state, α, β)
    stand_pat ← EVAL(state)

    if stand_pat ≥ β then return β
    if α < stand_pat then α ← stand_pat

    // Only search "tactical" moves (captures, checks, etc.)
    for each tactical_move in TACTICAL-MOVES(state) do
        score ← -QUIESCENCE-SEARCH(RESULT(state, tactical_move), -β, -α)
        if score ≥ β then return β
        if score > α then α ← score

    return α
```

## Monte Carlo Tree Search (MCTS)

### Concept

MCTS uses random sampling to evaluate positions instead of explicit evaluation functions.

### Four Phases

```
        Selection          Expansion         Simulation        Backpropagation
           │                  │                  │                   │
           ▼                  ▼                  ▼                   ▼
        ┌───┐              ┌───┐              ┌───┐               ┌───┐
        │ ● │──Select──▶   │ ● │──Expand──▶   │ ● │──Simulate──▶  │ ● │
        └─┬─┘ best path    └─┬─┘ new node     └─┬─┘ random        └─┬─┘
          │                  │                  │    playout         │
       ┌──┴──┐            ┌──┴──┐            ┌──┴──┐              ┌──┴──┐
       ●     ●            ●     ●            ●     ●              ●     ●
      /│     │           /│     │           /│     │             /│     │
     ● ●     ●          ● ●     ●●←NEW     ● ●     ●●           ● ●     ●●←UPDATE
                                             │       │            │       │
                                             ▼       ▼            ▼       ▼
                                          random  random        UPDATE  UPDATE
                                          moves   moves         stats   stats
```

### UCB1 Formula (Upper Confidence Bound)

```
UCB1(node) = w_i/n_i + c√(ln(N)/n_i)

Where:
  w_i = wins for node i
  n_i = visits to node i
  N   = total visits to parent
  c   = exploration constant (typically √2)

         Exploitation    Exploration
              │               │
              ▼               ▼
UCB1 =    win rate    +   bonus for
                        unexplored nodes
```

### MCTS Algorithm

```
function MCTS(root_state) returns best action
    root ← create_node(root_state)

    while time remaining do
        node ← root
        state ← root_state

        // Selection
        while node is fully expanded and not terminal do
            node ← select_best_child(node)  // using UCB1
            state ← apply(state, node.action)

        // Expansion
        if node is not fully expanded then
            action ← untried_action(node)
            state ← apply(state, action)
            node ← add_child(node, action, state)

        // Simulation (rollout)
        while state is not terminal do
            action ← random_action(state)
            state ← apply(state, action)

        // Backpropagation
        result ← get_result(state)
        while node is not null do
            update_stats(node, result)
            node ← node.parent

    return best_child(root).action  // most visited
```

## Game-Playing Systems

### Historical Milestones

```
1950s: Simple games (Tic-tac-toe, checkers)

1997: Deep Blue defeats Garry Kasparov (Chess)
      - Evaluated 200 million positions/second
      - Looked 6-8 moves ahead
      - Used alpha-beta with sophisticated evaluation

2016: AlphaGo defeats Lee Sedol (Go)
      - Combined MCTS with deep neural networks
      - Neural network for evaluation function
      - Neural network for move suggestions

2017: AlphaZero achieves superhuman performance in:
      - Chess (4 hours of training)
      - Go (8 hours of training)
      - Shogi (2 hours of training)
      All from self-play, no human knowledge!
```

### Modern AI in Games

| Game | AI System | Key Technique |
|------|-----------|---------------|
| Chess | Stockfish, Leela | Alpha-beta + NNUE |
| Go | KataGo, LeelaZero | MCTS + Neural Networks |
| Poker | Libratus, Pluribus | CFR + Neural Networks |
| StarCraft | AlphaStar | Reinforcement Learning |
| Dota 2 | OpenAI Five | Reinforcement Learning |

## Summary

| Concept | Key Points |
|---------|------------|
| **Game Tree** | Alternating MAX/MIN levels |
| **Minimax** | Optimal against perfect opponent, O(b^m) |
| **Alpha-Beta** | Prunes without changing result, O(b^(m/2)) best case |
| **α cutoff** | At MIN node when v ≤ α |
| **β cutoff** | At MAX node when v ≥ β |
| **Evaluation Function** | Heuristic estimate of position value |
| **Quiescence** | Extend search in tactical positions |
| **MCTS** | Sample-based evaluation using random playouts |

## Key Formulas

```
Minimax Value:
MINIMAX(s) = max/min of children's MINIMAX values

Alpha-Beta Pruning:
Prune when: α ≥ β

UCB1 (MCTS selection):
UCB1 = w_i/n_i + c√(ln(N)/n_i)

Effective Branching Factor with Alpha-Beta:
b_eff ≈ √b (with good move ordering)
```

## Practice Questions

1. **Apply the minimax algorithm** to the following game tree:
   ```
         MAX A
            /|\
       MIN B C D
          /|   |\
         4 6   2 9
   ```

2. **Trace alpha-beta pruning** on this tree and identify all pruned nodes:
   ```
         MAX A
            /|\
       MIN B C D
          /| | |\
         3 5 4 6 2
   ```

3. **Design an evaluation function** for Connect Four. What features would you include?

4. **Explain the horizon effect** and how quiescence search addresses it.

5. **Compare minimax with MCTS.** When would you prefer one over the other?

6. **Calculate the improvement** from alpha-beta pruning if b=40 and m=12, assuming optimal move ordering.
