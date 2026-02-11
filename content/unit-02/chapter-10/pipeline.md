---
title: "Pipeline Architecture"
lastUpdated: "2026-02-10"
---

# Pipeline Architecture

Pipelining is a technique that overlaps instruction execution to increase throughput.

---

## Pipelining Concept

### Non-Pipelined vs Pipelined

**Non-Pipelined (Sequential):**
```
Instruction 1: ████████████████████
               ─────────────────────►
Instruction 2:                      ████████████████████
                                    ─────────────────────►
Instruction 3:                                            ████████████████████
                                                          ─────────────────────►
               |←── Total time for 3 instructions ────────────────────────────►|
```

**Pipelined (Overlapped):**
```
Instruction 1: ████████████████████
Instruction 2:     ████████████████████
Instruction 3:         ████████████████████
               |←── Total time ─────────►|
```

### Laundry Analogy

```
Sequential (1 load takes 2 hours):
Load 1: [Wash 30min][Dry 40min][Fold 20min][Store 30min]
Load 2:                                                   [Wash][Dry][Fold][Store]
Total: 4 hours for 2 loads

Pipelined:
Load 1: [Wash][Dry ][Fold][Store]
Load 2:      [Wash][Dry ][Fold ][Store]
Load 3:           [Wash][Dry  ][Fold ][Store]
Total: 2.5 hours for 3 loads!
```

---

## Classic 5-Stage Pipeline (MIPS)

```
┌─────────┐   ┌─────────┐   ┌─────────┐   ┌─────────┐   ┌─────────┐
│   IF    │──►│   ID    │──►│   EX    │──►│   MEM   │──►│   WB    │
│ (Fetch) │   │(Decode) │   │(Execute)│   │(Memory) │   │(Write   │
│         │   │         │   │         │   │         │   │ Back)   │
└─────────┘   └─────────┘   └─────────┘   └─────────┘   └─────────┘
```

### Stage Descriptions

| Stage | Name | Operations |
|-------|------|------------|
| IF | Instruction Fetch | Fetch instruction from memory using PC |
| ID | Instruction Decode | Decode instruction, read registers |
| EX | Execute | ALU operation, address calculation |
| MEM | Memory Access | Read/write data memory |
| WB | Write Back | Write result to register |

### Pipeline Timing Diagram

```
Clock Cycle:    1     2     3     4     5     6     7     8     9
           ─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼───
Inst 1         │ IF  │ ID  │ EX  │ MEM │ WB  │     │     │     │
           ─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼───
Inst 2               │ IF  │ ID  │ EX  │ MEM │ WB  │     │     │
           ─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼───
Inst 3                     │ IF  │ ID  │ EX  │ MEM │ WB  │     │
           ─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼───
Inst 4                           │ IF  │ ID  │ EX  │ MEM │ WB  │
           ─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼───
Inst 5                                 │ IF  │ ID  │ EX  │ MEM │ WB
```

### Pipeline Datapath

```
┌────────────────────────────────────────────────────────────────────────────┐
│                           5-Stage Pipeline Datapath                        │
│                                                                            │
│    IF Stage        ID Stage        EX Stage       MEM Stage      WB Stage │
│  ┌─────────┐     ┌─────────┐     ┌─────────┐    ┌─────────┐    ┌────────┐│
│  │   PC    │     │Register │     │   ALU   │    │  Data   │    │ Mux to ││
│  │    │    │     │  File   │     │         │    │ Memory  │    │Register││
│  │    ▼    │     │         │     │         │    │         │    │  File  ││
│  │Instruction│   │         │     │         │    │         │    │        ││
│  │ Memory  │────►│         │────►│         │───►│         │───►│        ││
│  │         │     │         │     │         │    │         │    │        ││
│  └─────────┘     └─────────┘     └─────────┘    └─────────┘    └────────┘│
│                                                                            │
│  Pipeline Registers: IF/ID ─────► ID/EX ─────► EX/MEM ─────► MEM/WB       │
└────────────────────────────────────────────────────────────────────────────┘
```

---

## Pipeline Performance

### Key Formulas

**Speedup:**
```
Speedup = Time_non-pipelined / Time_pipelined

Ideal Speedup = Number of stages (k)
```

**Throughput:**
```
Throughput = Number of instructions / Total time

Pipelined: ~1 instruction per cycle (after filling)
```

**Execution Time:**
```
Non-pipelined: n × k cycles (n instructions, k stages)

Pipelined: k + (n-1) cycles
  - k cycles to fill pipeline
  - 1 cycle per additional instruction
```

### Performance Example

**Problem:** Execute 100 instructions in a 5-stage pipeline.

```
Non-pipelined:
Time = 100 × 5 = 500 cycles

Pipelined:
Time = 5 + (100-1) = 104 cycles

Speedup = 500 / 104 = 4.81×
```

### Pipeline Efficiency

```
Efficiency = Speedup / Number of stages
           = Actual throughput / Ideal throughput

As n → ∞:
Speedup → k (number of stages)
Efficiency → 100%
```

---

## Pipeline Hazards

Situations that prevent the next instruction from executing.

### Types of Hazards

```
Pipeline Hazards
├── Structural Hazards
│   └── Resource conflicts
│
├── Data Hazards
│   ├── RAW (Read After Write)
│   ├── WAR (Write After Read)
│   └── WAW (Write After Write)
│
└── Control Hazards
    └── Branch/Jump instructions
```

---

## Structural Hazards

Two instructions need the same hardware resource simultaneously.

### Example: Single Memory

```
Clock:        1     2     3     4     5     6
         ─────┼─────┼─────┼─────┼─────┼─────┼───
Load         │ IF  │ ID  │ EX  │ MEM │ WB  │
                                 │     └── Memory Read
         ─────┼─────┼─────┼─────┼─────┼─────┼───
Inst 4                     │ IF  │  ← CONFLICT!
                           │     └── Instruction Fetch

Both need memory in cycle 4!
```

### Solutions

1. **Stall pipeline** (insert bubble)
2. **Duplicate resources** (separate I-cache and D-cache)
3. **Resource scheduling**

```
With separate memories:
┌─────────────┐     ┌─────────────┐
│ Instruction │     │    Data     │
│   Cache     │     │   Cache     │
└─────────────┘     └─────────────┘
   IF stage            MEM stage
```

---

## Data Hazards

Instruction depends on result of previous instruction.

### RAW (Read After Write) - True Dependency

```
Most common and problematic

I1: ADD R1, R2, R3     ; R1 = R2 + R3
I2: SUB R4, R1, R5     ; R4 = R1 - R5  ← Needs R1 from I1!

Timeline without handling:
Clock:    1     2     3     4     5     6     7
     ─────┼─────┼─────┼─────┼─────┼─────┼─────┼───
I1       │ IF  │ ID  │ EX  │ MEM │ WB  │     │   ← R1 written in cycle 5
     ─────┼─────┼─────┼─────┼─────┼─────┼─────┼───
I2             │ IF  │ ID  │ EX  │ MEM │ WB  │   ← R1 read in cycle 3!
                      ↑
                   PROBLEM: R1 not yet available!
```

### WAR (Write After Read) - Anti-Dependency

```
Occurs in out-of-order execution

I1: ADD R1, R2, R3     ; Read R2
I2: SUB R2, R4, R5     ; Write R2

I2 must not write R2 before I1 reads it
(Not a problem in simple in-order pipeline)
```

### WAW (Write After Write) - Output Dependency

```
Occurs in out-of-order execution

I1: ADD R1, R2, R3     ; Write R1
I2: SUB R1, R4, R5     ; Write R1

Order of writes must be preserved
(Not a problem in simple in-order pipeline)
```

---

## Data Hazard Solutions

### 1. Stalling (Pipeline Interlock)

```
Insert NOPs (bubbles) until data is ready

I1: ADD R1, R2, R3
I2: SUB R4, R1, R5     ; Needs R1

Clock:    1     2     3     4     5     6     7     8
     ─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼───
I1       │ IF  │ ID  │ EX  │ MEM │ WB  │     │     │
     ─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼───
bubble         │     │stall│stall│stall│     │     │
     ─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼───
I2             │ IF  │─────│─────│ ID  │ EX  │ MEM │ WB

3 stall cycles (RAW hazard penalty)
```

### 2. Forwarding (Data Bypassing)

```
Forward result directly from one stage to another

                    ┌─────────────────────────────┐
                    │      Forwarding Path        │
                    ▼                             │
Clock:    1     2     3     4     5     6     7   │
     ─────┼─────┼─────┼─────┼─────┼─────┼─────┼───│
I1       │ IF  │ ID  │ EX  │ MEM │ WB  │     │   │
                      │                           │
                      └───────────────────────────┘
     ─────┼─────┼─────┼─────┼─────┼─────┼─────┼───
I2             │ IF  │ ID  │ EX  │ MEM │ WB  │
                            ↑
                    Forward from EX/MEM register

Result available 2 cycles earlier!
```

**Forwarding Unit:**
```
┌─────────────────────────────────────────────────────────────┐
│                    Forwarding Logic                         │
│                                                             │
│  if (EX/MEM.RegWrite AND EX/MEM.Rd = ID/EX.Rs)             │
│      ForwardA = 2 (forward from MEM stage)                 │
│                                                             │
│  if (MEM/WB.RegWrite AND MEM/WB.Rd = ID/EX.Rs)             │
│      ForwardA = 1 (forward from WB stage)                  │
│                                                             │
│  Similar logic for Rs2 → ForwardB                          │
└─────────────────────────────────────────────────────────────┘
```

### 3. Load-Use Hazard (Unavoidable Stall)

```
Load result not available until MEM stage

LW  R1, 0(R2)       ; R1 = Memory[R2]
ADD R3, R1, R4      ; Needs R1

Clock:    1     2     3     4     5     6     7
     ─────┼─────┼─────┼─────┼─────┼─────┼─────┼───
LW       │ IF  │ ID  │ EX  │ MEM │ WB  │     │
                            │     └── Data available
     ─────┼─────┼─────┼─────┼─────┼─────┼─────┼───
ADD            │ IF  │ ID  │stall│ EX  │ MEM │ WB
                            │
                     Need 1 stall even with forwarding
```

### 4. Code Reordering (Compiler)

```
Original code (with hazard):
LW  R1, 0(R2)
ADD R3, R1, R4      ; Stall needed
SUB R5, R6, R7

Reordered code (hazard avoided):
LW  R1, 0(R2)
SUB R5, R6, R7      ; Independent, fill delay slot
ADD R3, R1, R4      ; No stall needed now
```

---

## Control Hazards

Branch instructions cause uncertainty about next instruction.

### The Problem

```
BEQ R1, R2, Target  ; Branch if R1 = R2
ADD R3, R4, R5      ; What if branch taken?
SUB R6, R7, R8      ; These may be wrong!

Branch decision not known until ID or EX stage
```

### Branch Penalty

```
Without prediction:
Clock:    1     2     3     4     5     6     7
     ─────┼─────┼─────┼─────┼─────┼─────┼─────┼───
BEQ      │ IF  │ ID  │ EX  │ MEM │ WB  │     │
                      │
               Branch resolved here (cycle 3)
     ─────┼─────┼─────┼─────┼─────┼─────┼─────┼───
Next?          │ IF  │flush│     │     │     │
     ─────┼─────┼─────┼─────┼─────┼─────┼─────┼───
Target               │ IF  │ ID  │ EX  │ MEM │ WB

Branch penalty = 2 cycles
```

---

## Control Hazard Solutions

### 1. Stall Until Branch Resolved

```
Simple but slow (2-3 cycle penalty)
```

### 2. Assume Branch Not Taken

```
Continue fetching sequential instructions
Flush if branch actually taken

Penalty = 0 if not taken
Penalty = 2 if taken
```

### 3. Assume Branch Taken

```
Fetch from target address
Flush if branch not taken

Better for loops (usually taken)
```

### 4. Delayed Branch

```
Execute instruction(s) after branch regardless

BEQ R1, R2, Target
ADD R3, R4, R5      ; Delay slot - always executed
...

Compiler fills delay slot with useful instruction
```

### 5. Branch Prediction

**Static Prediction:**
```
Predict based on branch type:
- Backward branch (loop): Predict taken
- Forward branch: Predict not taken
```

**Dynamic Prediction (Branch History Table):**
```
┌────────────────────────────────────────────────┐
│           Branch Prediction Buffer             │
├──────────────┬─────────────────────────────────┤
│ Branch PC    │ Prediction State                │
├──────────────┼─────────────────────────────────┤
│   0x100      │ Strongly Taken                  │
│   0x120      │ Weakly Not Taken                │
│   ...        │ ...                             │
└──────────────┴─────────────────────────────────┘
```

**2-Bit Predictor State Machine:**
```
                 Taken
            ┌─────────────┐
            │             ▼
    ┌───────────┐   ┌───────────┐
    │ Strongly  │   │  Weakly   │
    │ Not Taken │◄──│ Not Taken │
    └───────────┘   └─────┬─────┘
         │                │
         │ Not Taken      │ Taken
         ▼                ▼
    ┌───────────┐   ┌───────────┐
    │  Weakly   │──►│ Strongly  │
    │   Taken   │   │   Taken   │
    └───────────┘   └───────────┘
            │             ▲
            └─────────────┘
                 Taken

Must mispredict twice to change major prediction
```

---

## Pipeline Performance Metrics

### CPI with Hazards

```
CPI = Ideal CPI + Stall cycles per instruction

CPI = 1 + (Structural stalls + Data stalls + Control stalls)
```

### Stall Calculation

```
Data Stalls = Load frequency × Load-use hazard rate × Penalty

Control Stalls = Branch frequency × Misprediction rate × Penalty
```

### Example Calculation

**Problem:**
- 25% loads, 50% cause load-use hazard (1 cycle stall)
- 15% branches, 30% mispredicted (2 cycle penalty)

**Solution:**
```
Data stalls = 0.25 × 0.50 × 1 = 0.125 cycles/instruction
Control stalls = 0.15 × 0.30 × 2 = 0.09 cycles/instruction

CPI = 1 + 0.125 + 0.09 = 1.215

Speedup vs non-pipelined = 5 / 1.215 = 4.12×
```

---

## Deeper Pipelines

### Superpipelining

```
More stages, higher clock frequency

10-Stage Pipeline:
│IF1│IF2│ID1│ID2│EX1│EX2│EX3│MEM1│MEM2│WB│

Advantages:
+ Higher clock frequency
+ Better throughput potential

Disadvantages:
- Longer branch penalty
- More hazard stalls
- More pipeline registers
```

### Superscalar

```
Multiple pipelines - issue multiple instructions per cycle

Dual-issue superscalar:
Pipe A: │IF│ID│EX│MEM│WB│
Pipe B: │IF│ID│EX│MEM│WB│

CPI can be < 1 (IPC > 1)
```

---

## Solved Examples

### Example 1: Pipeline Execution Time

**Problem:** Execute 1000 instructions in a 5-stage pipeline with:
- 10% stalls due to data hazards (1 cycle each)
- 5% branch mispredictions (2 cycles each)

**Solution:**
```
Base cycles = 5 + (1000-1) = 1004 cycles

Data stall cycles = 1000 × 0.10 × 1 = 100 cycles
Branch penalty cycles = 1000 × 0.05 × 2 = 100 cycles

Total = 1004 + 100 + 100 = 1204 cycles

CPI = 1204 / 1000 = 1.204
```

### Example 2: Forwarding Benefit

**Problem:** 40% of instructions have RAW dependency. Without forwarding: 2 cycle stall. With forwarding: 0 cycles (except 10% load-use: 1 cycle). Calculate CPI improvement.

**Solution:**
```
Without forwarding:
CPI = 1 + 0.40 × 2 = 1.8

With forwarding:
Load-use hazards = 40% × 10% = 4%
CPI = 1 + 0.04 × 1 = 1.04

Speedup = 1.8 / 1.04 = 1.73×
```

### Example 3: Branch Prediction

**Problem:** Branch predictor has 90% accuracy. Branch frequency is 20%. Pipeline has 3-cycle branch penalty. Calculate stalls per instruction.

**Solution:**
```
Misprediction rate = 1 - 0.90 = 0.10
Branch penalty cycles = 0.20 × 0.10 × 3 = 0.06 cycles/instruction

CPI = 1 + 0.06 = 1.06
```

### Example 4: Speedup Calculation

**Problem:** Non-pipelined processor takes 50ns per instruction. 5-stage pipeline has 12ns clock cycle. CPI = 1.2. Compare performance.

**Solution:**
```
Non-pipelined:
Time per instruction = 50 ns

Pipelined:
Time per instruction = CPI × cycle time = 1.2 × 12 = 14.4 ns

Speedup = 50 / 14.4 = 3.47×
```

---

## Practice Problems

1. A 6-stage pipeline processes 500 instructions. 20% are loads with 30% causing load-use stalls (1 cycle). 18% are branches with 25% mispredictions (3 cycles). Calculate total execution time and CPI.

2. Compare 5-stage and 10-stage pipelines for 1000 instructions:
   - 5-stage: 2 cycle branch penalty, 20% branches, 25% mispredicted
   - 10-stage: 5 cycle branch penalty, same branch characteristics

3. Design a forwarding path for:
   ```
   ADD R1, R2, R3
   SUB R4, R1, R5
   AND R6, R1, R7
   ```

4. What is the speedup of a 4-stage pipeline over non-pipelined execution for 1000 instructions with no hazards?

---

## Key Formulas

| Formula | Description |
|---------|-------------|
| Speedup_ideal = k | Ideal speedup (k stages) |
| Time_pipelined = k + (n-1) | Cycles for n instructions |
| CPI = 1 + stalls/instruction | Effective CPI |
| Branch penalty = mispredict_rate × penalty_cycles | Branch stalls |
| Throughput = Instructions / Cycles | Instructions per cycle |

---

## Quick Reference: Hazard Solutions

| Hazard Type | Solution |
|-------------|----------|
| Structural | Duplicate resources, stall |
| RAW | Forwarding, stalling |
| Load-Use | Stall (1 cycle), code reorder |
| Control | Prediction, delayed branch, stall |

### Forwarding Paths

| Source Stage | Destination Stage | Latency Saved |
|--------------|-------------------|---------------|
| EX/MEM → EX | ALU result | 2 cycles |
| MEM/WB → EX | Load/ALU result | 1 cycle |
| MEM/WB → MEM | Store data | 1 cycle |
