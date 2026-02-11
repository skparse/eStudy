---
title: Line and Circle Algorithms
lastUpdated: 2026-02-10
---

# Line and Circle Drawing Algorithms

Efficient algorithms for drawing basic primitives are fundamental to computer graphics. This chapter covers the most important algorithms for line and circle generation.

---

## Line Drawing Overview

The goal is to determine which pixels best approximate a line between two points.

```
IDEAL LINE vs RASTERIZED LINE:

Ideal Line:              Rasterized Approximation:
                         +---+
    /                    |   |+---+
   /                     +---+|   |+---+
  /                           +---+|   |+---+
 /                                 +---+|   |
/                                       +---+

Challenge: Select pixels that best represent
the continuous line using discrete coordinates
```

---

## 1. Digital Differential Analyzer (DDA)

The DDA algorithm uses incremental calculations based on the line equation.

### Line Equation

```
Line equation: y = mx + b

Where:
  m = slope = (y2 - y1) / (x2 - x1) = dy / dx
  b = y-intercept

For each x increment of 1:
  y(new) = y(old) + m

ALGORITHM CONCEPT:
+-------+-------+-------+-------+-------+
|       |       |       |   *   |       |  Step 4: round(y)
+-------+-------+-------+-------+-------+
|       |       |   *   |       |       |  Step 3: y += m
+-------+-------+-------+-------+-------+
|       |   *   |       |       |       |  Step 2: y += m
+-------+-------+-------+-------+-------+
|   *   |       |       |       |       |  Step 1: Start
+-------+-------+-------+-------+-------+
  x=0     x=1     x=2     x=3     x=4
```

### DDA Algorithm

```
ALGORITHM: DDA Line Drawing

INPUT: Start point (x1, y1), End point (x2, y2)
OUTPUT: Pixels along the line

PSEUDOCODE:
-------------------------------------------
procedure DDA_Line(x1, y1, x2, y2):
    dx = x2 - x1
    dy = y2 - y1

    // Determine number of steps
    if |dx| > |dy| then
        steps = |dx|
    else
        steps = |dy|
    end if

    // Calculate increments
    x_increment = dx / steps
    y_increment = dy / steps

    // Initialize starting point
    x = x1
    y = y1

    // Draw pixels
    for i = 0 to steps do
        plot(round(x), round(y))
        x = x + x_increment
        y = y + y_increment
    end for
end procedure
-------------------------------------------
```

### DDA Example

```
EXAMPLE: Draw line from (2, 3) to (9, 7)

Calculate:
  dx = 9 - 2 = 7
  dy = 7 - 3 = 4
  steps = max(|7|, |4|) = 7
  x_increment = 7 / 7 = 1.0
  y_increment = 4 / 7 = 0.571

Step-by-step:
+------+--------+--------+----------------+
| Step |    x   |    y   | Pixel Plotted  |
+------+--------+--------+----------------+
|  0   |  2.000 |  3.000 |     (2, 3)     |
|  1   |  3.000 |  3.571 |     (3, 4)     |
|  2   |  4.000 |  4.143 |     (4, 4)     |
|  3   |  5.000 |  4.714 |     (5, 5)     |
|  4   |  6.000 |  5.286 |     (6, 5)     |
|  5   |  7.000 |  5.857 |     (7, 6)     |
|  6   |  8.000 |  6.429 |     (8, 6)     |
|  7   |  9.000 |  7.000 |     (9, 7)     |
+------+--------+--------+----------------+

Resulting pixels:
      +---+---+---+---+---+---+---+---+---+---+
  7   |   |   |   |   |   |   |   |   |   | * |
      +---+---+---+---+---+---+---+---+---+---+
  6   |   |   |   |   |   |   |   | * | * |   |
      +---+---+---+---+---+---+---+---+---+---+
  5   |   |   |   |   |   | * | * |   |   |   |
      +---+---+---+---+---+---+---+---+---+---+
  4   |   |   |   | * | * |   |   |   |   |   |
      +---+---+---+---+---+---+---+---+---+---+
  3   |   |   | * |   |   |   |   |   |   |   |
      +---+---+---+---+---+---+---+---+---+---+
        0   1   2   3   4   5   6   7   8   9
```

### DDA Implementation

```c
// C Implementation
void DDA_Line(int x1, int y1, int x2, int y2) {
    int dx = x2 - x1;
    int dy = y2 - y1;

    int steps = abs(dx) > abs(dy) ? abs(dx) : abs(dy);

    float x_inc = (float)dx / steps;
    float y_inc = (float)dy / steps;

    float x = x1;
    float y = y1;

    for (int i = 0; i <= steps; i++) {
        putPixel(round(x), round(y));
        x += x_inc;
        y += y_inc;
    }
}
```

### DDA Advantages and Disadvantages

| Advantages | Disadvantages |
|------------|---------------|
| Simple to understand | Uses floating-point arithmetic |
| Works for any slope | Rounding errors accumulate |
| | Slower due to float operations |

---

## 2. Bresenham's Line Algorithm

Bresenham's algorithm uses only integer arithmetic, making it more efficient.

### Core Concept

```
DECISION PARAMETER CONCEPT:

For line with slope 0 < m < 1:
At each x, decide: go to (x+1, y) or (x+1, y+1)?

                    d_upper = (y + 1) - y_actual
                        *
                       /|
                      / |
                     /  |
        y_actual -> *   |
                   /|   |
                  / |   |
                 /  |   |
            ----+---+---+----
               x  x+1

        d_lower = y_actual - y

Decision: Choose pixel with smaller distance
If d_lower < d_upper: plot (x+1, y)
If d_upper < d_lower: plot (x+1, y+1)
```

### Bresenham's Algorithm

```
ALGORITHM: Bresenham's Line Drawing

INPUT: Start (x1, y1), End (x2, y2) where x1 < x2
OUTPUT: Pixels along the line

PSEUDOCODE:
-------------------------------------------
procedure Bresenham_Line(x1, y1, x2, y2):
    dx = x2 - x1
    dy = y2 - y1

    // Initial decision parameter
    p = 2*dy - dx

    x = x1
    y = y1

    plot(x, y)

    while x < x2 do
        x = x + 1

        if p < 0 then
            // Choose lower pixel
            p = p + 2*dy
        else
            // Choose upper pixel
            y = y + 1
            p = p + 2*dy - 2*dx
        end if

        plot(x, y)
    end while
end procedure
-------------------------------------------

DECISION PARAMETER UPDATE:
  If p < 0:  p_new = p + 2*dy
  If p >= 0: p_new = p + 2*(dy - dx)
             y = y + 1
```

### Bresenham's Example

```
EXAMPLE: Draw line from (0, 0) to (7, 4)

Initialize:
  dx = 7, dy = 4
  p0 = 2*dy - dx = 2*4 - 7 = 1

+------+-----+-----+--------+---------------+
| Step |  x  |  y  |   p    | Decision      |
+------+-----+-----+--------+---------------+
|  0   |  0  |  0  |   1    | Plot (0,0)    |
|  1   |  1  |  1  | 1-6=-5 | p>=0: y++     |
|  2   |  2  |  1  | -5+8=3 | p<0: y same   |
|  3   |  3  |  2  | 3-6=-3 | p>=0: y++     |
|  4   |  4  |  2  | -3+8=5 | p<0: y same   |
|  5   |  5  |  3  | 5-6=-1 | p>=0: y++     |
|  6   |  6  |  3  | -1+8=7 | p<0: y same   |
|  7   |  7  |  4  |        | p>=0: y++     |
+------+-----+-----+--------+---------------+

Result:
      +---+---+---+---+---+---+---+---+
  4   |   |   |   |   |   |   |   | * |
      +---+---+---+---+---+---+---+---+
  3   |   |   |   |   |   | * | * |   |
      +---+---+---+---+---+---+---+---+
  2   |   |   |   | * | * |   |   |   |
      +---+---+---+---+---+---+---+---+
  1   |   | * | * |   |   |   |   |   |
      +---+---+---+---+---+---+---+---+
  0   | * |   |   |   |   |   |   |   |
      +---+---+---+---+---+---+---+---+
        0   1   2   3   4   5   6   7
```

### Bresenham's Implementation

```c
// C Implementation for slope 0 < m < 1
void Bresenham_Line(int x1, int y1, int x2, int y2) {
    int dx = x2 - x1;
    int dy = y2 - y1;
    int p = 2 * dy - dx;
    int x = x1, y = y1;

    putPixel(x, y);

    while (x < x2) {
        x++;
        if (p < 0) {
            p = p + 2 * dy;
        } else {
            y++;
            p = p + 2 * dy - 2 * dx;
        }
        putPixel(x, y);
    }
}

// Complete implementation handling all slopes
void Bresenham_Line_Complete(int x1, int y1, int x2, int y2) {
    int dx = abs(x2 - x1);
    int dy = abs(y2 - y1);
    int sx = (x1 < x2) ? 1 : -1;
    int sy = (y1 < y2) ? 1 : -1;
    int err = dx - dy;
    int x = x1, y = y1;

    while (1) {
        putPixel(x, y);

        if (x == x2 && y == y2) break;

        int e2 = 2 * err;
        if (e2 > -dy) {
            err -= dy;
            x += sx;
        }
        if (e2 < dx) {
            err += dx;
            y += sy;
        }
    }
}
```

---

## 3. Midpoint Circle Algorithm

The midpoint algorithm efficiently draws circles using integer arithmetic.

### Circle Equation

```
Circle equation: x² + y² = r²

For point on circle:
  f(x, y) = x² + y² - r² = 0

Decision:
  f(x, y) < 0 : Point is inside circle
  f(x, y) > 0 : Point is outside circle
  f(x, y) = 0 : Point is on circle

8-WAY SYMMETRY:
We only need to calculate one octant!

          Y
          |     (x, y)
    (-x,y)|    /
      \   |   /
       \  |  /
        \ | /
         \|/
    ------+------ X
         /|\
        / | \
       /  |  \
      /   |   \
    (-x,-y)   (x,-y)

From one point (x, y), we can derive:
(x, y), (-x, y), (x, -y), (-x, -y)
(y, x), (-y, x), (y, -x), (-y, -x)
```

### Midpoint Circle Algorithm

```
ALGORITHM: Midpoint Circle Drawing

INPUT: Center (xc, yc), Radius r
OUTPUT: Circle pixels

PSEUDOCODE:
-------------------------------------------
procedure Midpoint_Circle(xc, yc, r):
    x = 0
    y = r
    p = 1 - r    // Initial decision parameter

    // Plot initial point and its symmetric points
    plot_circle_points(xc, yc, x, y)

    while x < y do
        x = x + 1

        if p < 0 then
            // Midpoint inside circle
            // Choose E (East)
            p = p + 2*x + 1
        else
            // Midpoint outside circle
            // Choose SE (South-East)
            y = y - 1
            p = p + 2*x - 2*y + 1
        end if

        plot_circle_points(xc, yc, x, y)
    end while
end procedure

procedure plot_circle_points(xc, yc, x, y):
    // 8-way symmetry
    plot(xc + x, yc + y)
    plot(xc - x, yc + y)
    plot(xc + x, yc - y)
    plot(xc - x, yc - y)
    plot(xc + y, yc + x)
    plot(xc - y, yc + x)
    plot(xc + y, yc - x)
    plot(xc - y, yc - x)
end procedure
-------------------------------------------
```

### Midpoint Circle Example

```
EXAMPLE: Circle with center (0, 0), radius = 10

Initial: x = 0, y = 10, p = 1 - 10 = -9

+------+-----+-----+--------+--------------------+
| Step |  x  |  y  |   p    | Decision           |
+------+-----+-----+--------+--------------------+
|  0   |  0  | 10  |  -9    | Plot (0,10)        |
|  1   |  1  | 10  | -9+3=-6| p<0: y unchanged   |
|  2   |  2  | 10  | -6+5=-1| p<0: y unchanged   |
|  3   |  3  | 10  | -1+7=6 | p<0: y unchanged   |
|  4   |  4  |  9  | 6+9-18=-3| p>=0: y--        |
|  5   |  5  |  9  | -3+11=8| p<0: y unchanged   |
|  6   |  6  |  8  | 8+13-16=5| p>=0: y--        |
|  7   |  7  |  7  | 5+15-14=6| p>=0: y--        |
+------+-----+-----+--------+--------------------+
Stop when x >= y

Circle points for first octant:
(0,10), (1,10), (2,10), (3,10), (4,9), (5,9), (6,8), (7,7)

Using 8-way symmetry, derive all other points.
```

### Midpoint Circle Implementation

```c
// C Implementation
void plotCirclePoints(int xc, int yc, int x, int y) {
    putPixel(xc + x, yc + y);
    putPixel(xc - x, yc + y);
    putPixel(xc + x, yc - y);
    putPixel(xc - x, yc - y);
    putPixel(xc + y, yc + x);
    putPixel(xc - y, yc + x);
    putPixel(xc + y, yc - x);
    putPixel(xc - y, yc - x);
}

void Midpoint_Circle(int xc, int yc, int r) {
    int x = 0;
    int y = r;
    int p = 1 - r;

    plotCirclePoints(xc, yc, x, y);

    while (x < y) {
        x++;
        if (p < 0) {
            p = p + 2 * x + 1;
        } else {
            y--;
            p = p + 2 * x - 2 * y + 1;
        }
        plotCirclePoints(xc, yc, x, y);
    }
}
```

---

## 4. Midpoint Ellipse Algorithm

Extension of circle algorithm for ellipses.

```
ELLIPSE EQUATION:
(x/a)² + (y/b)² = 1

Or: b²x² + a²y² = a²b²

Where: a = semi-major axis
       b = semi-minor axis

ELLIPSE DRAWING REGIONS:
          Region 1
         /--------\
        /   |      \
       /    |       \
      |     |        |
      |-----+--------|  Region 2
      |     |        |
       \    |       /
        \   |      /
         \--------/

Region 1: |slope| < 1 (increment x)
Region 2: |slope| > 1 (increment y)

Boundary: 2b²x = 2a²y
```

### Midpoint Ellipse Algorithm

```
ALGORITHM: Midpoint Ellipse Drawing

INPUT: Center (xc, yc), Semi-axes a, b
OUTPUT: Ellipse pixels

PSEUDOCODE:
-------------------------------------------
procedure Midpoint_Ellipse(xc, yc, a, b):
    x = 0
    y = b

    // Region 1
    p1 = b² - a²b + a²/4

    while 2*b²*x < 2*a²*y do
        plot_ellipse_points(xc, yc, x, y)
        x = x + 1

        if p1 < 0 then
            p1 = p1 + 2*b²*x + b²
        else
            y = y - 1
            p1 = p1 + 2*b²*x - 2*a²*y + b²
        end if
    end while

    // Region 2
    p2 = b²(x + 0.5)² + a²(y - 1)² - a²b²

    while y >= 0 do
        plot_ellipse_points(xc, yc, x, y)
        y = y - 1

        if p2 > 0 then
            p2 = p2 - 2*a²*y + a²
        else
            x = x + 1
            p2 = p2 + 2*b²*x - 2*a²*y + a²
        end if
    end while
end procedure

procedure plot_ellipse_points(xc, yc, x, y):
    // 4-way symmetry
    plot(xc + x, yc + y)
    plot(xc - x, yc + y)
    plot(xc + x, yc - y)
    plot(xc - x, yc - y)
end procedure
-------------------------------------------
```

---

## 5. Algorithm Comparison

```
+----------------+-------------+-------------+-------------+
|   Algorithm    |  Arithmetic |   Speed     |  Accuracy   |
+----------------+-------------+-------------+-------------+
| DDA            | Floating    | Moderate    | Good        |
| Bresenham Line | Integer     | Fast        | Excellent   |
| Midpoint Circle| Integer     | Fast        | Excellent   |
| Midpoint Ellipse| Integer    | Fast        | Excellent   |
+----------------+-------------+-------------+-------------+

OPERATIONS PER PIXEL:
+----------------+--------+---------+--------+----------+
|   Algorithm    |  Add   | Multiply| Divide | Compare  |
+----------------+--------+---------+--------+----------+
| DDA            |   2    |    0    |   2*   |    1     |
| Bresenham      |   2-3  |    0    |   0    |    1     |
| Midpoint Circle|   2-4  |    0    |   0    |    1     |
+----------------+--------+---------+--------+----------+
* DDA: division only in initialization
```

### Visual Comparison

```
DDA LINE:                    BRESENHAM LINE:
(Potential error accumulation)    (Precise integer math)

+---+---+---+---+---+        +---+---+---+---+---+
|   |   |   |   | * |        |   |   |   |   | * |
+---+---+---+---+---+        +---+---+---+---+---+
|   |   |   | * |   |        |   |   |   | * |   |
+---+---+---+---+---+        +---+---+---+---+---+
|   |   | * |   |   |        |   |   | * |   |   |
+---+---+---+---+---+        +---+---+---+---+---+
|   | * |   |   |   |        |   | * |   |   |   |
+---+---+---+---+---+        +---+---+---+---+---+
| * |   |   |   |   |        | * |   |   |   |   |
+---+---+---+---+---+        +---+---+---+---+---+

Results often identical, but Bresenham
is more efficient and precise
```

---

## Key Takeaways

1. **DDA** is simple but uses floating-point arithmetic
2. **Bresenham's algorithm** uses only integers for efficiency
3. **Midpoint algorithms** leverage symmetry to reduce calculations
4. **Decision parameters** determine pixel selection
5. **8-way symmetry** in circles reduces computation by 8x
6. **4-way symmetry** in ellipses reduces computation by 4x
7. Integer algorithms are preferred for hardware implementation
