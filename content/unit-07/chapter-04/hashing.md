---
title: Hash Tables
lastUpdated: 2024-01-15
---

# Hash Tables

## Introduction

A **hash table** is a data structure that provides O(1) average time for insert, search, and delete operations by using a **hash function** to map keys to array indices.

```
Hash Table Structure:

Key: "apple"  ---> hash("apple") = 3 ---> Table[3] = "apple"
Key: "banana" ---> hash("banana") = 7 ---> Table[7] = "banana"

Index:  0    1    2    3       4    5    6    7        8
     +----+----+----+-------+----+----+----+--------+----+
     |    |    |    |"apple"|    |    |    |"banana"|    |
     +----+----+----+-------+----+----+----+--------+----+
```

## Hash Function

A **hash function** h(k) maps a key k to an index in the hash table.

### Properties of Good Hash Functions

1. **Deterministic**: Same key always produces same hash
2. **Uniform Distribution**: Keys spread evenly across table
3. **Efficient**: Computable in O(1) time
4. **Minimize Collisions**: Different keys map to different indices

### Common Hash Functions

#### 1. Division Method
```
h(k) = k mod m

where m = table size (preferably prime)

Example: h(54) = 54 mod 10 = 4
```

#### 2. Multiplication Method
```
h(k) = floor(m * (k * A mod 1))

where A is constant (0 < A < 1)
Knuth suggests A = (sqrt(5) - 1) / 2 = 0.618...
```

#### 3. Mid-Square Method
```
1. Square the key
2. Extract middle digits

Example: key = 3121
3121^2 = 9740641
Middle 2 digits = 40
h(3121) = 40
```

#### 4. Folding Method
```
1. Divide key into parts
2. Add parts together

Example: key = 123456789
Parts: 123, 456, 789
Sum: 123 + 456 + 789 = 1368
h(key) = 1368 mod m
```

### String Hash Functions

```c
// Simple sum of characters
int hashString(char* key, int tableSize) {
    int hash = 0;
    for (int i = 0; key[i]; i++) {
        hash += key[i];
    }
    return hash % tableSize;
}

// Polynomial hash (better distribution)
int hashStringPoly(char* key, int tableSize) {
    int hash = 0;
    int base = 31;  // Prime number
    for (int i = 0; key[i]; i++) {
        hash = (hash * base + key[i]) % tableSize;
    }
    return hash;
}
```

## Collision

A **collision** occurs when two different keys hash to the same index.

```
h("cat") = 5
h("dog") = 5   <- Collision!

Both want index 5
```

## Collision Resolution Techniques

### 1. Separate Chaining (Open Hashing)

Each array index points to a linked list of entries.

```
Hash Table with Chaining:

Index   Linked List
  0  -> NULL
  1  -> ["bat"] -> ["cat"] -> NULL
  2  -> ["dog"] -> NULL
  3  -> NULL
  4  -> ["egg"] -> ["fig"] -> ["ant"] -> NULL
  5  -> NULL
```

```c
#define TABLE_SIZE 10

struct Node {
    int key;
    int value;
    struct Node* next;
};

struct Node* hashTable[TABLE_SIZE];

int hash(int key) {
    return key % TABLE_SIZE;
}

void insert(int key, int value) {
    int index = hash(key);

    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->key = key;
    newNode->value = value;
    newNode->next = hashTable[index];
    hashTable[index] = newNode;
}

int search(int key) {
    int index = hash(key);
    struct Node* temp = hashTable[index];

    while (temp != NULL) {
        if (temp->key == key)
            return temp->value;
        temp = temp->next;
    }
    return -1;  // Not found
}

void delete(int key) {
    int index = hash(key);
    struct Node* temp = hashTable[index];
    struct Node* prev = NULL;

    while (temp != NULL && temp->key != key) {
        prev = temp;
        temp = temp->next;
    }

    if (temp == NULL) return;  // Not found

    if (prev == NULL)
        hashTable[index] = temp->next;
    else
        prev->next = temp->next;

    free(temp);
}
```

### 2. Open Addressing (Closed Hashing)

All entries stored in the array itself. On collision, probe for next available slot.

#### a. Linear Probing

```
h(k, i) = (h(k) + i) mod m

Probe sequence: h(k), h(k)+1, h(k)+2, ...
```

```
Insert 72, 27, 36 into table size 10:
h(72) = 2  -> Table[2] = 72
h(27) = 7  -> Table[7] = 27
h(36) = 6  -> Table[6] = 36

Insert 42: h(42) = 2 -> Collision!
Probe: 2, 3, 4... -> Table[3] = 42

Index:  0   1   2   3   4   5   6   7   8   9
     +---+---+---+---+---+---+---+---+---+---+
     |   |   |72 |42 |   |   |36 |27 |   |   |
     +---+---+---+---+---+---+---+---+---+---+
```

```c
#define TABLE_SIZE 10
#define EMPTY -1
#define DELETED -2

int hashTable[TABLE_SIZE];

void initTable() {
    for (int i = 0; i < TABLE_SIZE; i++)
        hashTable[i] = EMPTY;
}

int hash(int key) {
    return key % TABLE_SIZE;
}

void insertLinear(int key) {
    int index = hash(key);
    int i = 0;

    while (hashTable[(index + i) % TABLE_SIZE] != EMPTY &&
           hashTable[(index + i) % TABLE_SIZE] != DELETED) {
        i++;
        if (i == TABLE_SIZE) {
            printf("Table full\n");
            return;
        }
    }

    hashTable[(index + i) % TABLE_SIZE] = key;
}

int searchLinear(int key) {
    int index = hash(key);
    int i = 0;

    while (hashTable[(index + i) % TABLE_SIZE] != EMPTY) {
        if (hashTable[(index + i) % TABLE_SIZE] == key)
            return (index + i) % TABLE_SIZE;
        i++;
        if (i == TABLE_SIZE) break;
    }
    return -1;  // Not found
}

void deleteLinear(int key) {
    int index = searchLinear(key);
    if (index != -1) {
        hashTable[index] = DELETED;  // Mark as deleted, not empty
    }
}
```

**Problem with Linear Probing: Primary Clustering**
- Long runs of occupied slots build up
- Degraded performance

#### b. Quadratic Probing

```
h(k, i) = (h(k) + c1*i + c2*i^2) mod m

Common: h(k, i) = (h(k) + i^2) mod m

Probe sequence: h(k), h(k)+1, h(k)+4, h(k)+9, ...
```

```c
void insertQuadratic(int key) {
    int index = hash(key);
    int i = 0;

    while (hashTable[(index + i*i) % TABLE_SIZE] != EMPTY &&
           hashTable[(index + i*i) % TABLE_SIZE] != DELETED) {
        i++;
        if (i == TABLE_SIZE) {
            printf("Table full\n");
            return;
        }
    }

    hashTable[(index + i*i) % TABLE_SIZE] = key;
}
```

**Problem: Secondary Clustering**
- Keys with same initial hash follow same probe sequence

#### c. Double Hashing

```
h(k, i) = (h1(k) + i * h2(k)) mod m

where h2(k) != 0 and h2 is different from h1

Common: h1(k) = k mod m
        h2(k) = 1 + (k mod (m-1))
```

```c
int hash1(int key) {
    return key % TABLE_SIZE;
}

int hash2(int key) {
    return 1 + (key % (TABLE_SIZE - 1));
}

void insertDouble(int key) {
    int index = hash1(key);
    int step = hash2(key);
    int i = 0;

    while (hashTable[(index + i * step) % TABLE_SIZE] != EMPTY &&
           hashTable[(index + i * step) % TABLE_SIZE] != DELETED) {
        i++;
        if (i == TABLE_SIZE) {
            printf("Table full\n");
            return;
        }
    }

    hashTable[(index + i * step) % TABLE_SIZE] = key;
}
```

## Python Implementation

```python
class HashTableChaining:
    def __init__(self, size=10):
        self.size = size
        self.table = [[] for _ in range(size)]

    def _hash(self, key):
        return hash(key) % self.size

    def insert(self, key, value):
        index = self._hash(key)
        # Update if key exists
        for i, (k, v) in enumerate(self.table[index]):
            if k == key:
                self.table[index][i] = (key, value)
                return
        self.table[index].append((key, value))

    def search(self, key):
        index = self._hash(key)
        for k, v in self.table[index]:
            if k == key:
                return v
        return None

    def delete(self, key):
        index = self._hash(key)
        for i, (k, v) in enumerate(self.table[index]):
            if k == key:
                del self.table[index][i]
                return True
        return False


class HashTableOpenAddressing:
    def __init__(self, size=10):
        self.size = size
        self.keys = [None] * size
        self.values = [None] * size
        self.deleted = [False] * size

    def _hash(self, key, i=0):
        return (hash(key) + i) % self.size  # Linear probing

    def insert(self, key, value):
        i = 0
        while i < self.size:
            index = self._hash(key, i)
            if self.keys[index] is None or self.deleted[index]:
                self.keys[index] = key
                self.values[index] = value
                self.deleted[index] = False
                return
            if self.keys[index] == key:
                self.values[index] = value
                return
            i += 1
        raise Exception("Hash table full")

    def search(self, key):
        i = 0
        while i < self.size:
            index = self._hash(key, i)
            if self.keys[index] is None and not self.deleted[index]:
                return None
            if self.keys[index] == key and not self.deleted[index]:
                return self.values[index]
            i += 1
        return None

    def delete(self, key):
        i = 0
        while i < self.size:
            index = self._hash(key, i)
            if self.keys[index] is None and not self.deleted[index]:
                return False
            if self.keys[index] == key and not self.deleted[index]:
                self.deleted[index] = True
                return True
            i += 1
        return False

# Using Python dict (built-in hash table)
d = {}
d["key1"] = "value1"
print(d.get("key1"))  # O(1) average
```

## Load Factor

```
Load Factor (alpha) = n / m

where:
- n = number of elements
- m = table size

Performance degrades as load factor increases:
- Chaining: Average search = O(1 + alpha)
- Open Addressing: Average search = O(1 / (1 - alpha))
```

```
Recommended load factors:
- Chaining: alpha < 1.0 (can exceed 1)
- Open Addressing: alpha < 0.7

Rehashing: When alpha exceeds threshold, double table size
```

## Rehashing

```c
void rehash() {
    int oldSize = TABLE_SIZE;
    int* oldTable = hashTable;

    TABLE_SIZE *= 2;
    hashTable = (int*)malloc(TABLE_SIZE * sizeof(int));

    for (int i = 0; i < TABLE_SIZE; i++)
        hashTable[i] = EMPTY;

    for (int i = 0; i < oldSize; i++) {
        if (oldTable[i] != EMPTY && oldTable[i] != DELETED) {
            insert(oldTable[i]);
        }
    }

    free(oldTable);
}
```

## Comparison of Collision Resolution

| Method | Advantages | Disadvantages |
|--------|------------|---------------|
| Chaining | Simple, load factor can exceed 1 | Extra memory for pointers |
| Linear Probing | Cache friendly | Primary clustering |
| Quadratic Probing | Less clustering | Secondary clustering, may not find slot |
| Double Hashing | Better distribution | More computation |

## Complexity Analysis

| Operation | Average | Worst Case |
|-----------|---------|------------|
| Insert | O(1) | O(n) |
| Search | O(1) | O(n) |
| Delete | O(1) | O(n) |

Worst case occurs when all keys hash to same index.

## Applications of Hashing

1. **Database Indexing**
2. **Caching** (e.g., Redis, Memcached)
3. **Symbol Tables** in compilers
4. **Password Storage** (cryptographic hashing)
5. **Spell Checkers**
6. **Counting Frequencies**
7. **Detecting Duplicates**

## Important Points

> **Hash function should be deterministic and distribute uniformly**

> **Load factor affects performance - rehash when too high**

> **Chaining handles load factor > 1, open addressing does not**

> **Double hashing provides best distribution among open addressing methods**

> **Use prime table size to reduce collisions**

## Previous Year Questions

> **UGC-NET June 2023**: Average time complexity of search in hash table is:
>
> **Solution**: **O(1)**

> **UGC-NET Dec 2022**: Which collision resolution technique uses linked lists?
>
> **Solution**: **Separate Chaining**

> **UGC-NET June 2022**: In linear probing, the probe sequence is:
>
> **Solution**: **h(k), h(k)+1, h(k)+2, ...** or h(k,i) = (h(k) + i) mod m

> **UGC-NET Dec 2021**: The load factor of a hash table with n elements and m slots is:
>
> **Solution**: **n/m**

> **UGC-NET June 2021**: Which of the following causes primary clustering?
>
> **Solution**: **Linear Probing**

---

*Add your own notes below:*
