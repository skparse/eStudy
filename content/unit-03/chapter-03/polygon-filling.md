---
title: Polygon Filling
lastUpdated: 2026-02-10
---

# Polygon Filling Algorithms

Polygon filling determines which pixels lie inside a polygon and colors them accordingly. This chapter covers the main algorithms used for filling polygons and arbitrary regions.

---

## Overview of Filling Methods

```
POLYGON FILLING METHODS:
+---------------------+---------------------+
|   SCAN-LINE BASED   |    SEED-FILL BASED  |
+---------------------+---------------------+
| - Scan-line fill    | - Flood fill        |
| - Edge table        | - Boundary fill     |
| - Efficient for     | - Efficient for     |
|   convex/complex    |   irregular regions |
|   polygons          |                     |
+---------------------+---------------------+
         |                      |
         v                      v
    Process line           Start from a
    by line                 seed point
```

---

## 1. Scan-Line Fill Algorithm

The scan-line algorithm fills polygons by processing one horizontal line at a time.

### Basic Concept

```
SCAN-LINE CONCEPT:
        +--------+
       /          \
      /            \
     /              \
    +                +
     \              /
      \            /
       \          /
        +--------+

Scan line y = 5:
    +--------+
   /          \
  /            \
 /--------------\  <-- Scan line intersects edges
+                +
 \              /
  \            /
   \          /
    +--------+

For each scan line:
1. Find intersections with polygon edges
2. Sort intersections by x-coordinate
3. Fill between pairs of intersections
```

### Scan-Line Algorithm

```
ALGORITHM: Scan-Line Polygon Fill

INPUT: Polygon vertices, fill color
OUTPUT: Filled polygon on screen

PSEUDOCODE:
-------------------------------------------
procedure ScanLine_Fill(polygon):
    // Find y-extent of polygon
    y_min = minimum y of all vertices
    y_max = maximum y of all vertices

    // Process each scan line
    for y = y_min to y_max do
        // Find all intersections with edges
        intersections = []

        for each edge in polygon do
            if edge crosses scan line y then
                x = calculate_intersection(edge, y)
                add x to intersections
            end if
        end for

        // Sort intersections by x
        sort(intersections)

        // Fill between pairs
        for i = 0 to length(intersections) - 1 step 2 do
            x_start = intersections[i]
            x_end = intersections[i + 1]
            draw_horizontal_line(x_start, x_end, y)
        end for
    end for
end procedure
-------------------------------------------
```

### Edge Table Approach

For efficiency, we use an Edge Table (ET) and Active Edge List (AEL).

```
EDGE TABLE STRUCTURE:

For polygon with vertices:
A(2,1), B(5,5), C(8,3), D(10,7), E(7,1)

                D(10,7)
                 *
                /|
               / |
        B(5,5)*  |
             /\  |
            /  \ |
     C(8,3)*    \|
          /      *E(7,1)
         /      /
        /      /
       *------*
      A(2,1)

EDGE TABLE (ET) organized by y_min:
+-------+----------------------------------------+
| y_min |  Edges (y_max, x_at_y_min, 1/slope)   |
+-------+----------------------------------------+
|   1   | Edge AE: (1, 2, -)                     |
|       | Edge AB: (5, 2, 0.75)                  |
|       | Edge EC: (3, 7, -0.5)                  |
+-------+----------------------------------------+
|   3   | Edge BC: (5, 8, -1.5)                  |
|       | Edge CD: (7, 8, 0.5)                   |
+-------+----------------------------------------+
|   5   | Edge BD: (7, 5, 2.5)                   |
+-------+----------------------------------------+
```

### Active Edge List Processing

```
ACTIVE EDGE LIST (AEL) ALGORITHM:

procedure ScanLine_Fill_EdgeTable(polygon):
    Build Edge Table (ET) from polygon
    Initialize Active Edge List (AEL) = empty
    y = minimum y in ET

    while AEL is not empty OR ET has entries do
        // Move edges from ET to AEL for current y
        move edges with y_min = y from ET to AEL

        // Remove edges with y_max = y from AEL
        remove completed edges from AEL

        // Sort AEL by x
        sort AEL by current x value

        // Fill scan line
        for i = 0 to length(AEL) - 1 step 2 do
            fill from AEL[i].x to AEL[i+1].x at y
        end for

        // Increment y
        y = y + 1

        // Update x values in AEL
        for each edge in AEL do
            edge.x = edge.x + edge.inverse_slope
        end for
    end while
end procedure
```

### Scan-Line Example

```
EXAMPLE: Fill triangle (2,2), (8,2), (5,7)

          (5,7)
            *
           /|\
          / | \
         /  |  \
        /   |   \
       /    |    \
      *-----+-----*
    (2,2)       (8,2)

Scan lines:
y=2: Intersections at x=2, x=8  -> Fill [2,8]
y=3: Intersections at x=2.6, x=7.4 -> Fill [3,7]
y=4: Intersections at x=3.2, x=6.8 -> Fill [3,7]
y=5: Intersections at x=3.8, x=6.2 -> Fill [4,6]
y=6: Intersections at x=4.4, x=5.6 -> Fill [4,6]
y=7: Intersections at x=5 (apex)

Result:
y=7     +---+---+---+---+---+---+---+
        |   |   |   | * |   |   |   |
y=6     +---+---+---+---+---+---+---+
        |   |   |   |***|   |   |   |
y=5     +---+---+---+---+---+---+---+
        |   |   | ***** |   |   |   |
y=4     +---+---+---+---+---+---+---+
        |   |   |*******|   |   |   |
y=3     +---+---+---+---+---+---+---+
        |   | ********* |   |   |   |
y=2     +---+---+---+---+---+---+---+
        | ************* |   |   |   |
        +---+---+---+---+---+---+---+
          2   3   4   5   6   7   8
```

### Handling Special Cases

```
HORIZONTAL EDGES:
- Exclude horizontal edges from edge table
- They are filled automatically

VERTEX HANDLING:
+----*----+     Count intersection once
    /|\         if edges are on same side
   / | \
  /  |  \
-+---+---+-     Count twice if edges are
              on opposite sides

LOCAL MAXIMUM/MINIMUM:
     *            * (local max)
    / \          /|\
   /   \        / | \
  /     \      /  |  \
         Shorten edge by 1 pixel at top
         to avoid double counting
```

---

## 2. Flood Fill Algorithm

Flood fill starts from a seed point and fills all connected pixels with the same color.

```
FLOOD FILL CONCEPT:

Before:                After:
+---+---+---+---+     +---+---+---+---+
| # | # | # | # |     | # | # | # | # |
+---+---+---+---+     +---+---+---+---+
| # |   |   | # |     | # | * | * | # |
+---+---+---+---+     +---+---+---+---+
| # |   | S | # |  -> | # | * | * | # |  S = Seed
+---+---+---+---+     +---+---+---+---+
| # |   |   | # |     | # | * | * | # |
+---+---+---+---+     +---+---+---+---+
| # | # | # | # |     | # | # | # | # |
+---+---+---+---+     +---+---+---+---+

# = boundary
* = filled area
```

### 4-Connected vs 8-Connected

```
4-CONNECTED:              8-CONNECTED:
    +---+                 +---+---+---+
    | N |                 | NW| N | NE|
+---+---+---+             +---+---+---+
| W | C | E |             | W | C | E |
+---+---+---+             +---+---+---+
    | S |                 | SW| S | SE|
    +---+                 +---+---+---+

Neighbors: 4              Neighbors: 8
(North, South,            (includes diagonals)
 East, West)

4-connected fills       8-connected can
only orthogonal         "leak" through
neighbors               diagonal boundaries
```

### Flood Fill Algorithm (Recursive)

```
ALGORITHM: Flood Fill (Recursive 4-Connected)

INPUT: Seed point (x, y), fill color, target color
OUTPUT: Region filled with fill color

PSEUDOCODE:
-------------------------------------------
procedure FloodFill(x, y, fillColor, targetColor):
    // Base case: out of bounds
    if x < 0 OR x >= width OR y < 0 OR y >= height then
        return
    end if

    // Base case: not target color
    if getPixel(x, y) != targetColor then
        return
    end if

    // Fill current pixel
    setPixel(x, y, fillColor)

    // Recurse in 4 directions
    FloodFill(x + 1, y, fillColor, targetColor)  // East
    FloodFill(x - 1, y, fillColor, targetColor)  // West
    FloodFill(x, y + 1, fillColor, targetColor)  // North
    FloodFill(x, y - 1, fillColor, targetColor)  // South
end procedure
-------------------------------------------
```

### Flood Fill (Iterative with Stack)

```
ALGORITHM: Flood Fill (Iterative)

procedure FloodFill_Stack(x, y, fillColor, targetColor):
    if getPixel(x, y) != targetColor then
        return
    end if

    stack = new Stack()
    stack.push((x, y))

    while stack is not empty do
        (cx, cy) = stack.pop()

        if cx < 0 OR cx >= width OR cy < 0 OR cy >= height then
            continue
        end if

        if getPixel(cx, cy) != targetColor then
            continue
        end if

        setPixel(cx, cy, fillColor)

        // Push neighbors
        stack.push((cx + 1, cy))
        stack.push((cx - 1, cy))
        stack.push((cx, cy + 1))
        stack.push((cx, cy - 1))
    end while
end procedure
```

### Implementation

```c
// C Implementation - Recursive
void floodFill(int x, int y, int fillColor, int targetColor) {
    if (x < 0 || x >= WIDTH || y < 0 || y >= HEIGHT)
        return;
    if (getPixel(x, y) != targetColor)
        return;

    setPixel(x, y, fillColor);

    floodFill(x + 1, y, fillColor, targetColor);
    floodFill(x - 1, y, fillColor, targetColor);
    floodFill(x, y + 1, fillColor, targetColor);
    floodFill(x, y - 1, fillColor, targetColor);
}

// C Implementation - Iterative (more memory efficient)
void floodFillIterative(int startX, int startY, int fillColor, int targetColor) {
    if (getPixel(startX, startY) != targetColor)
        return;

    int stack[MAX_STACK_SIZE][2];
    int top = 0;

    stack[top][0] = startX;
    stack[top][1] = startY;
    top++;

    while (top > 0) {
        top--;
        int x = stack[top][0];
        int y = stack[top][1];

        if (x < 0 || x >= WIDTH || y < 0 || y >= HEIGHT)
            continue;
        if (getPixel(x, y) != targetColor)
            continue;

        setPixel(x, y, fillColor);

        if (top + 4 < MAX_STACK_SIZE) {
            stack[top][0] = x + 1; stack[top][1] = y; top++;
            stack[top][0] = x - 1; stack[top][1] = y; top++;
            stack[top][0] = x; stack[top][1] = y + 1; top++;
            stack[top][0] = x; stack[top][1] = y - 1; top++;
        }
    }
}
```

---

## 3. Boundary Fill Algorithm

Boundary fill fills until it hits a boundary of a specific color.

```
BOUNDARY FILL CONCEPT:

Fill all pixels that are NOT the boundary color
starting from seed point.

+---+---+---+---+---+
| B | B | B | B | B |   B = Boundary (red)
+---+---+---+---+---+
| B |   |   |   | B |     = Interior (white)
+---+---+---+---+---+
| B |   | S |   | B |   S = Seed point
+---+---+---+---+---+
| B |   |   |   | B |
+---+---+---+---+---+
| B | B | B | B | B |

Fill color: blue
Stop when: pixel == boundary color OR pixel == fill color
```

### Boundary Fill Algorithm

```
ALGORITHM: Boundary Fill (Recursive)

INPUT: Seed (x, y), fill color, boundary color
OUTPUT: Region filled with fill color

PSEUDOCODE:
-------------------------------------------
procedure BoundaryFill(x, y, fillColor, boundaryColor):
    currentColor = getPixel(x, y)

    // If not boundary and not already filled
    if currentColor != boundaryColor AND currentColor != fillColor then
        setPixel(x, y, fillColor)

        // Recurse in 4 directions
        BoundaryFill(x + 1, y, fillColor, boundaryColor)
        BoundaryFill(x - 1, y, fillColor, boundaryColor)
        BoundaryFill(x, y + 1, fillColor, boundaryColor)
        BoundaryFill(x, y - 1, fillColor, boundaryColor)
    end if
end procedure
-------------------------------------------
```

### 8-Connected Boundary Fill

```
procedure BoundaryFill_8Connected(x, y, fillColor, boundaryColor):
    currentColor = getPixel(x, y)

    if currentColor != boundaryColor AND currentColor != fillColor then
        setPixel(x, y, fillColor)

        // 8 neighbors
        BoundaryFill_8Connected(x + 1, y, fillColor, boundaryColor)
        BoundaryFill_8Connected(x - 1, y, fillColor, boundaryColor)
        BoundaryFill_8Connected(x, y + 1, fillColor, boundaryColor)
        BoundaryFill_8Connected(x, y - 1, fillColor, boundaryColor)
        BoundaryFill_8Connected(x + 1, y + 1, fillColor, boundaryColor)
        BoundaryFill_8Connected(x - 1, y + 1, fillColor, boundaryColor)
        BoundaryFill_8Connected(x + 1, y - 1, fillColor, boundaryColor)
        BoundaryFill_8Connected(x - 1, y - 1, fillColor, boundaryColor)
    end if
end procedure
```

---

## 4. Scan-Line Seed Fill

Optimized fill combining scan-line and seed approaches.

```
SCAN-LINE SEED FILL:

Start at seed, fill entire horizontal span,
then push spans above and below to stack.

Initial:         Step 1:          Step 2:
+---+---+---+    +---+---+---+    +---+---+---+
|   |   |   |    |   |   |   |    |***|***|***|
+---+---+---+    +---+---+---+    +---+---+---+
|   | S |   | -> |***|***|***| -> |***|***|***|
+---+---+---+    +---+---+---+    +---+---+---+
|   |   |   |    |   |   |   |    |***|***|***|
+---+---+---+    +---+---+---+    +---+---+---+

Fill horizontal    Push seeds for
span first         rows above/below
```

### Scan-Line Seed Fill Algorithm

```
ALGORITHM: Scan-Line Seed Fill

procedure ScanLineSeedFill(x, y, fillColor, targetColor):
    if getPixel(x, y) != targetColor then
        return
    end if

    stack = new Stack()
    stack.push((x, y))

    while stack is not empty do
        (cx, cy) = stack.pop()

        // Find left boundary of span
        lx = cx
        while lx > 0 AND getPixel(lx - 1, cy) == targetColor do
            lx = lx - 1
        end while

        // Fill span and find right boundary
        rx = lx
        while rx < width AND getPixel(rx, cy) == targetColor do
            setPixel(rx, cy, fillColor)
            rx = rx + 1
        end while

        // Scan lines above and below
        scanLine(stack, lx, rx - 1, cy + 1, fillColor, targetColor)
        scanLine(stack, lx, rx - 1, cy - 1, fillColor, targetColor)
    end while
end procedure

procedure scanLine(stack, lx, rx, y, fillColor, targetColor):
    if y < 0 OR y >= height then
        return
    end if

    inSpan = false
    for x = lx to rx do
        if getPixel(x, y) == targetColor then
            if NOT inSpan then
                stack.push((x, y))
                inSpan = true
            end if
        else
            inSpan = false
        end if
    end for
end procedure
```

---

## 5. Pattern Fill

Fill regions with patterns instead of solid colors.

```
PATTERN FILL:

Pattern (4x4):        Applied:
+---+---+---+---+     +---+---+---+---+---+---+
| # |   | # |   |     | # |   | # |   | # |   |
+---+---+---+---+     +---+---+---+---+---+---+
|   | # |   | # |     |   | # |   | # |   | # |
+---+---+---+---+     +---+---+---+---+---+---+
| # |   | # |   |     | # |   | # |   | # |   |
+---+---+---+---+     +---+---+---+---+---+---+
|   | # |   | # |     |   | # |   | # |   | # |
+---+---+---+---+     +---+---+---+---+---+---+
                      (pattern repeats)

PATTERN LOOKUP:
pixelColor = pattern[y % patternHeight][x % patternWidth]
```

### Pattern Fill Implementation

```c
// Pattern definition
int pattern[4][4] = {
    {1, 0, 1, 0},
    {0, 1, 0, 1},
    {1, 0, 1, 0},
    {0, 1, 0, 1}
};

int patternWidth = 4;
int patternHeight = 4;

// Modified fill with pattern
void patternFill(int x, int y, int fillColor1, int fillColor2, int targetColor) {
    if (getPixel(x, y) != targetColor)
        return;

    // Determine color from pattern
    int patternValue = pattern[y % patternHeight][x % patternWidth];
    int fillColor = (patternValue == 1) ? fillColor1 : fillColor2;

    setPixel(x, y, fillColor);

    // Continue recursively
    patternFill(x + 1, y, fillColor1, fillColor2, targetColor);
    patternFill(x - 1, y, fillColor1, fillColor2, targetColor);
    patternFill(x, y + 1, fillColor1, fillColor2, targetColor);
    patternFill(x, y - 1, fillColor1, fillColor2, targetColor);
}
```

---

## 6. Algorithm Comparison

```
+-------------------+-----------+-----------+-------------+
|    Algorithm      |  Memory   |   Speed   | Use Case    |
+-------------------+-----------+-----------+-------------+
| Scan-line fill    | Low       | Fast      | Polygons    |
| Flood fill        | High*     | Moderate  | Irregular   |
|                   |           |           | regions     |
| Boundary fill     | High*     | Moderate  | Bounded     |
|                   |           |           | regions     |
| Scan-line seed    | Moderate  | Fast      | Large areas |
+-------------------+-----------+-----------+-------------+
* Stack/recursion depth can be very high for large regions

CHOOSING THE RIGHT ALGORITHM:
+------------------------+--------------------+
| Situation              | Recommended        |
+------------------------+--------------------+
| Simple convex polygon  | Scan-line fill     |
| Complex polygon        | Scan-line fill     |
| Irregular boundary     | Flood/Boundary     |
| User-drawn regions     | Scan-line seed     |
| Pattern filling        | Modified scan-line |
+------------------------+--------------------+
```

---

## Key Takeaways

1. **Scan-line fill** processes polygons efficiently line by line
2. **Edge tables** optimize scan-line by tracking active edges
3. **Flood fill** fills connected regions from a seed point
4. **Boundary fill** stops at a specific boundary color
5. **4-connected** fills orthogonal neighbors; **8-connected** includes diagonals
6. **Scan-line seed fill** combines efficiency with flexibility
7. **Pattern fill** allows textured fills instead of solid colors
8. Choose algorithm based on region type and performance needs
