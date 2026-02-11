---
title: Stacks
lastUpdated: 2024-01-15
---

# Stacks

## Definition

A **stack** is a linear data structure that follows the **LIFO** (Last In, First Out) principle. The last element inserted is the first one to be removed.

## Operations

| Operation | Description | Time Complexity |
|-----------|-------------|-----------------|
| `push(x)` | Insert element x at top | O(1) |
| `pop()` | Remove and return top element | O(1) |
| `peek()` / `top()` | Return top element without removing | O(1) |
| `isEmpty()` | Check if stack is empty | O(1) |
| `isFull()` | Check if stack is full (array implementation) | O(1) |

## Implementation

### Array-based Stack

```c
#define MAX 100
int stack[MAX];
int top = -1;

void push(int x) {
    if (top == MAX - 1) {
        printf("Stack Overflow\n");
        return;
    }
    stack[++top] = x;
}

int pop() {
    if (top == -1) {
        printf("Stack Underflow\n");
        return -1;
    }
    return stack[top--];
}

int peek() {
    if (top == -1) return -1;
    return stack[top];
}
```

### Linked List-based Stack

```c
struct Node {
    int data;
    struct Node* next;
};

struct Node* top = NULL;

void push(int x) {
    struct Node* newNode = malloc(sizeof(struct Node));
    newNode->data = x;
    newNode->next = top;
    top = newNode;
}

int pop() {
    if (top == NULL) return -1;
    int val = top->data;
    struct Node* temp = top;
    top = top->next;
    free(temp);
    return val;
}
```

## Applications

### 1. Expression Evaluation

#### Infix to Postfix Conversion

**Algorithm:**
1. Scan expression left to right
2. If operand, add to output
3. If `(`, push to stack
4. If `)`, pop until `(` is found
5. If operator, pop operators with higher/equal precedence, then push

**Example:** `A + B * C` → `A B C * +`

#### Postfix Evaluation

**Algorithm:**
1. Scan left to right
2. If operand, push to stack
3. If operator, pop two operands, apply operator, push result

**Example:** `2 3 4 * +` = 2 + (3 * 4) = **14**

### 2. Parenthesis Matching

```c
bool isBalanced(char* expr) {
    Stack s;
    for (int i = 0; expr[i]; i++) {
        if (expr[i] == '(' || expr[i] == '[' || expr[i] == '{')
            push(&s, expr[i]);
        else if (expr[i] == ')' || expr[i] == ']' || expr[i] == '}') {
            if (isEmpty(&s)) return false;
            char top = pop(&s);
            if (!matches(top, expr[i])) return false;
        }
    }
    return isEmpty(&s);
}
```

### 3. Function Call Stack

- Stores return addresses
- Manages local variables
- Enables recursion

### 4. Undo Operations

- Text editors
- Browser back button

## Operator Precedence (for expression conversion)

| Operator | Precedence | Associativity |
|----------|------------|---------------|
| `^` | 3 (highest) | Right to Left |
| `*`, `/` | 2 | Left to Right |
| `+`, `-` | 1 (lowest) | Left to Right |

## Important Points

> **Stack Overflow**: Occurs when trying to push onto a full stack (array implementation)

> **Stack Underflow**: Occurs when trying to pop from an empty stack

## Previous Year Questions

> **UGC-NET June 2023**: Convert the following infix expression to postfix: `A + B * C - D / E`
>
> **Solution**: `A B C * + D E / -`

> **UGC-NET Dec 2022**: What is the result of evaluating the postfix expression `5 3 2 * + 4 -`?
>
> **Solution**: 5 + (3 * 2) - 4 = 5 + 6 - 4 = **7**

---

*Add your own notes below:*
