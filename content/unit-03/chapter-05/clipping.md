---
title: Clipping Algorithms
lastUpdated: 2026-02-10
---

# Clipping Algorithms

Clipping is the process of removing portions of graphics primitives that lie outside a defined region called the clipping window or viewport. This is essential for efficient rendering and proper display of graphics.

---

## Overview of Clipping

```
CLIPPING CONCEPT:

        World Coordinates              After Clipping
+--------------------------------+    +-----------+
|                                |    |           |
|      *---------*               |    |   *---*   |
|     /           \              |    |  /     \  |
|    /   +-----+   \     -->     |    | +---------+
|   *    |     |    *            |    | |         |
|    \   |VIEW |   /             |    | |         |
|     \  |PORT |  /              |    | +---------+
|      \ +-----+ /               |    |  \     /  |
|       \       /                |    |   *---*   |
|        *-----*                 |    |           |
+--------------------------------+    +-----------+

Only visible portion is kept
```

---

## Types of Clipping

```
CLIPPING TYPES:
+------------------+------------------------+
|      Type        |        Primitives      |
+------------------+------------------------+
| Point Clipping   | Individual points      |
| Line Clipping    | Line segments          |
| Polygon Clipping | Polygons               |
| Curve Clipping   | Curves and circles     |
| Text Clipping    | Character strings      |
+------------------+------------------------+
```

---

## 1. Point Clipping

The simplest form of clipping.

```
POINT CLIPPING:
Given clip window: xmin, xmax, ymin, ymax
Point P(x, y) is INSIDE if:
    xmin <= x <= xmax  AND  ymin <= y <= ymax

        ymax +---+---+---+---+
             |   |   |   |   |
        ymin +---+---+---+---+
             xmin         xmax

ALGORITHM:
if (x >= xmin && x <= xmax && y >= ymin && y <= ymax)
    display(point)
else
    discard(point)
```

---

## 2. Cohen-Sutherland Line Clipping

An efficient algorithm that uses region codes to quickly classify lines.

### Region Codes

```
REGION CODE SYSTEM (4-bit code):
Each region is assigned a 4-bit code: TBRL

T (Top):    bit 3 = (y > ymax) ? 1 : 0
B (Bottom): bit 2 = (y < ymin) ? 1 : 0
R (Right):  bit 1 = (x > xmax) ? 1 : 0
L (Left):   bit 0 = (x < xmin) ? 1 : 0

REGION MAP:
+------+------+------+
| 1001 | 1000 | 1010 |
| (TL) |  (T) | (TR) |
+------+------+------+
| 0001 | 0000 | 0010 |
|  (L) | CLIP |  (R) |
|      |WINDOW|      |
+------+------+------+
| 0101 | 0100 | 0110 |
| (BL) |  (B) | (BR) |
+------+------+------+
```

### Cohen-Sutherland Algorithm

```
ALGORITHM: Cohen-Sutherland Line Clipping

INPUT: Line endpoints P1(x1,y1), P2(x2,y2), clip window
OUTPUT: Clipped line or rejection

PSEUDOCODE:
-------------------------------------------
procedure CohenSutherland(x1, y1, x2, y2):
    repeat
        code1 = computeCode(x1, y1)
        code2 = computeCode(x2, y2)

        if code1 OR code2 == 0 then
            // TRIVIALLY ACCEPT
            // Both endpoints inside
            drawLine(x1, y1, x2, y2)
            return ACCEPT

        else if code1 AND code2 != 0 then
            // TRIVIALLY REJECT
            // Both endpoints in same outside region
            return REJECT

        else
            // PARTIALLY INSIDE
            // Line needs clipping
            // Choose endpoint outside window
            if code1 != 0 then
                codeOut = code1
            else
                codeOut = code2
            end if

            // Find intersection with clip boundary
            if codeOut AND TOP then
                x = x1 + (x2-x1)*(ymax-y1)/(y2-y1)
                y = ymax
            else if codeOut AND BOTTOM then
                x = x1 + (x2-x1)*(ymin-y1)/(y2-y1)
                y = ymin
            else if codeOut AND RIGHT then
                y = y1 + (y2-y1)*(xmax-x1)/(x2-x1)
                x = xmax
            else if codeOut AND LEFT then
                y = y1 + (y2-y1)*(xmin-x1)/(x2-x1)
                x = xmin
            end if

            // Replace outside point
            if codeOut == code1 then
                x1 = x
                y1 = y
            else
                x2 = x
                y2 = y
            end if
        end if
    until line is accepted or rejected
end procedure

procedure computeCode(x, y):
    code = 0
    if y > ymax then code = code OR TOP
    if y < ymin then code = code OR BOTTOM
    if x > xmax then code = code OR RIGHT
    if x < xmin then code = code OR LEFT
    return code
end procedure
-------------------------------------------
```

### Cohen-Sutherland Example

```
EXAMPLE: Clip line from (2, 3) to (12, 8)
Clip window: xmin=4, xmax=10, ymin=2, ymax=6

Step 1: Compute region codes
P1(2, 3):  x<xmin, ymin<y<ymax -> code1 = 0001 (Left)
P2(12, 8): x>xmax, y>ymax     -> code2 = 1010 (Top+Right)

Step 2: Check
code1 | code2 = 0001 | 1010 = 1011 != 0 (not trivially accept)
code1 & code2 = 0001 & 1010 = 0000 = 0  (not trivially reject)

Step 3: Clip against boundaries
First, clip P1 against Left (x = 4):
y = 3 + (8-3)*(4-2)/(12-2) = 3 + 5*2/10 = 3 + 1 = 4
New P1 = (4, 4), code1 = 0000

Check: code1 | code2 = 1010 (not accept)
       code1 & code2 = 0000 (not reject)

Clip P2 against Top (y = 6):
x = 2 + (12-2)*(6-3)/(8-3) = 2 + 10*3/5 = 2 + 6 = 8
New P2 = (8, 6), code2 = 0000

Check: code1 | code2 = 0000 (ACCEPT!)

Result: Clipped line from (4, 4) to (8, 6)

VISUALIZATION:
        +---+---+---+---+---+---+---+
   8    |   |   |   |   |   |   |   * P2(12,8)
        +---+---+---+---+---+---+--/+
   6    |   |   |   |   +--*---+/  |  <- Clip boundary
        +---+---+---+---+--|---+---+
   4    |   |   +---*---+--+   |   |
        +---+---+---|---+------+---+
   2    |   |   +---+---+------+---+  <- ymin
        +---+---+---+---+---+---+---+
   0  * |   |   |   |   |   |   |   |
     P1(2,3)    4       10
                xmin    xmax
```

### Implementation

```c
// C Implementation
#define INSIDE 0  // 0000
#define LEFT   1  // 0001
#define RIGHT  2  // 0010
#define BOTTOM 4  // 0100
#define TOP    8  // 1000

int computeCode(double x, double y,
                double xmin, double xmax,
                double ymin, double ymax) {
    int code = INSIDE;
    if (x < xmin) code |= LEFT;
    else if (x > xmax) code |= RIGHT;
    if (y < ymin) code |= BOTTOM;
    else if (y > ymax) code |= TOP;
    return code;
}

void cohenSutherland(double x1, double y1, double x2, double y2,
                     double xmin, double xmax,
                     double ymin, double ymax) {
    int code1 = computeCode(x1, y1, xmin, xmax, ymin, ymax);
    int code2 = computeCode(x2, y2, xmin, xmax, ymin, ymax);
    int accept = 0;

    while (1) {
        if ((code1 | code2) == 0) {
            accept = 1;
            break;
        } else if (code1 & code2) {
            break;
        } else {
            double x, y;
            int codeOut = code1 ? code1 : code2;

            if (codeOut & TOP) {
                x = x1 + (x2 - x1) * (ymax - y1) / (y2 - y1);
                y = ymax;
            } else if (codeOut & BOTTOM) {
                x = x1 + (x2 - x1) * (ymin - y1) / (y2 - y1);
                y = ymin;
            } else if (codeOut & RIGHT) {
                y = y1 + (y2 - y1) * (xmax - x1) / (x2 - x1);
                x = xmax;
            } else {
                y = y1 + (y2 - y1) * (xmin - x1) / (x2 - x1);
                x = xmin;
            }

            if (codeOut == code1) {
                x1 = x; y1 = y;
                code1 = computeCode(x1, y1, xmin, xmax, ymin, ymax);
            } else {
                x2 = x; y2 = y;
                code2 = computeCode(x2, y2, xmin, xmax, ymin, ymax);
            }
        }
    }

    if (accept) {
        drawLine(x1, y1, x2, y2);
    }
}
```

---

## 3. Liang-Barsky Line Clipping

A more efficient algorithm using parametric line representation.

### Parametric Line Equation

```
PARAMETRIC LINE:
x = x1 + t * (x2 - x1) = x1 + t * dx
y = y1 + t * (y2 - y1) = y1 + t * dy

Where: 0 <= t <= 1

t = 0 gives (x1, y1)
t = 1 gives (x2, y2)
0 < t < 1 gives points between

CLIPPING CONDITIONS:
xmin <= x1 + t*dx <= xmax
ymin <= y1 + t*dy <= ymax

Rewritten as:
t * pk <= qk  for k = 1, 2, 3, 4

Where:
p1 = -dx,  q1 = x1 - xmin  (Left)
p2 =  dx,  q2 = xmax - x1  (Right)
p3 = -dy,  q3 = y1 - ymin  (Bottom)
p4 =  dy,  q4 = ymax - y1  (Top)
```

### Liang-Barsky Algorithm

```
ALGORITHM: Liang-Barsky Line Clipping

PSEUDOCODE:
-------------------------------------------
procedure LiangBarsky(x1, y1, x2, y2):
    dx = x2 - x1
    dy = y2 - y1

    // Initialize parameter bounds
    t0 = 0.0   // entering parameter
    t1 = 1.0   // leaving parameter

    // p and q values for each boundary
    p[1] = -dx;  q[1] = x1 - xmin   // Left
    p[2] =  dx;  q[2] = xmax - x1   // Right
    p[3] = -dy;  q[3] = y1 - ymin   // Bottom
    p[4] =  dy;  q[4] = ymax - y1   // Top

    for k = 1 to 4 do
        if pk = 0 then
            // Line is parallel to boundary
            if qk < 0 then
                // Line is outside
                return REJECT
            end if
            // else: line is inside, continue

        else if pk < 0 then
            // Line enters at this boundary
            t = qk / pk
            if t > t1 then
                return REJECT
            else if t > t0 then
                t0 = t
            end if

        else  // pk > 0
            // Line leaves at this boundary
            t = qk / pk
            if t < t0 then
                return REJECT
            else if t < t1 then
                t1 = t
            end if
        end if
    end for

    // Calculate clipped endpoints
    if t0 < t1 then
        x1' = x1 + t0 * dx
        y1' = y1 + t0 * dy
        x2' = x1 + t1 * dx
        y2' = y1 + t1 * dy
        drawLine(x1', y1', x2', y2')
        return ACCEPT
    end if

    return REJECT
end procedure
-------------------------------------------
```

### Liang-Barsky Example

```
EXAMPLE: Clip line from (0, 0) to (10, 5)
Window: xmin=2, xmax=8, ymin=1, ymax=4

Calculate:
dx = 10 - 0 = 10
dy = 5 - 0 = 5

p and q values:
k=1 (Left):   p1 = -10, q1 = 0 - 2 = -2
k=2 (Right):  p2 = 10,  q2 = 8 - 0 = 8
k=3 (Bottom): p3 = -5,  q3 = 0 - 1 = -1
k=4 (Top):    p4 = 5,   q4 = 4 - 0 = 4

Initialize: t0 = 0, t1 = 1

Process each boundary:
k=1: p1=-10<0 (enters), t=-2/-10=0.2, t0=max(0,0.2)=0.2
k=2: p2=10>0 (leaves),  t=8/10=0.8,   t1=min(1,0.8)=0.8
k=3: p3=-5<0 (enters),  t=-1/-5=0.2,  t0=max(0.2,0.2)=0.2
k=4: p4=5>0 (leaves),   t=4/5=0.8,    t1=min(0.8,0.8)=0.8

Final: t0=0.2, t1=0.8 (t0 < t1, so accept)

Clipped endpoints:
x1' = 0 + 0.2*10 = 2,  y1' = 0 + 0.2*5 = 1
x2' = 0 + 0.8*10 = 8,  y2' = 0 + 0.8*5 = 4

Result: Line from (2, 1) to (8, 4)
```

---

## 4. Sutherland-Hodgman Polygon Clipping

Clips a polygon against each edge of a rectangular clip window.

```
ALGORITHM CONCEPT:
Clip polygon against each window edge in turn:
1. Clip against Left edge
2. Clip against Right edge
3. Clip against Bottom edge
4. Clip against Top edge

        Original              After Left         After Right
        +--------+            +------+           +------+
       /    +    |\          /   +   |           |   +  |
      /     |    | \        /    |   |           |   |  |
     /      +----+  \      /     +---+           +---+--+
    +---------------+     +----------+           |      |
                                                 +------+
```

### Sutherland-Hodgman Algorithm

```
ALGORITHM: Sutherland-Hodgman Polygon Clipping

INPUT: Input polygon vertices, clip window edges
OUTPUT: Clipped polygon vertices

PSEUDOCODE:
-------------------------------------------
procedure SutherlandHodgman(polygon, clipWindow):
    output = polygon

    for each edge of clipWindow do
        if output is empty then
            return empty
        end if

        input = output
        output = empty list

        S = last vertex of input  // Start with last vertex

        for each vertex P of input do
            if P is inside edge then
                if S is outside edge then
                    // Entering: add intersection
                    output.add(intersection(S, P, edge))
                end if
                output.add(P)
            else if S is inside edge then
                // Leaving: add intersection
                output.add(intersection(S, P, edge))
            end if

            S = P  // Advance to next edge
        end for
    end for

    return output
end procedure
-------------------------------------------

FOUR CASES FOR EACH EDGE:
+------------------+--------------------+
|      Case        |      Output        |
+------------------+--------------------+
| S inside         | Add: P             |
| P inside         |                    |
+------------------+--------------------+
| S inside         | Add: intersection  |
| P outside        |                    |
+------------------+--------------------+
| S outside        | Add: intersection  |
| P inside         | Add: P             |
+------------------+--------------------+
| S outside        | (nothing)          |
| P outside        |                    |
+------------------+--------------------+
```

### Sutherland-Hodgman Example

```
EXAMPLE: Clip triangle against window

Original triangle: A(1,2), B(3,5), C(6,2)
Clip window: xmin=2, xmax=5, ymin=1, ymax=4

Step 1: Clip against LEFT (x = 2)
Edges: A->B, B->C, C->A

A(1,2)->B(3,5): A outside, B inside
    Intersection at x=2: (2, 3)
    Output: (2,3), B(3,5)

B(3,5)->C(6,2): B inside, C inside
    Output: B(3,5), C(6,2)

C(6,2)->A(1,2): C inside, A outside
    Intersection at x=2: (2, 2)
    Output: C(6,2), (2,2)

After LEFT: (2,3), (3,5), (6,2), (2,2)

Step 2: Clip against RIGHT (x = 5)
Similar process...

After RIGHT: (2,3), (3,5), (5,3.5), (5,2), (2,2)

Step 3: Clip against BOTTOM (y = 1)
No vertices below y=1, no change

Step 4: Clip against TOP (y = 4)
Vertices above y=4 clipped...

Final polygon: (2,3), (2.5,4), (4.5,4), (5,3.5), (5,2), (2,2)
```

---

## 5. Viewport Transformation

Mapping clipped coordinates to screen coordinates.

```
VIEWPORT TRANSFORMATION:
Convert from window coordinates to viewport (screen) coordinates

WINDOW:                    VIEWPORT:
(world coordinates)        (screen coordinates)
+-------------+            +-----------+
|ymax         |            |           |
|             |    --->    |           |
|             |            |           |
|ymin         |            |           |
+-------------+            +-----------+
xmin      xmax             0     width

TRANSFORMATION EQUATIONS:
x_viewport = ((x - xmin) / (xmax - xmin)) * viewport_width
y_viewport = ((y - ymin) / (ymax - ymin)) * viewport_height

MATRIX FORM:
| sx  0  tx |
| 0   sy ty |
| 0   0   1 |

Where:
sx = viewport_width / (xmax - xmin)
sy = viewport_height / (ymax - ymin)
tx = -xmin * sx
ty = -ymin * sy
```

---

## 6. 3D Clipping

Extension of clipping to three dimensions.

```
3D VIEW VOLUME:
        +-------------+
       /|            /|
      / |           / |
     +--+---------+   |
     |  |         |   |
     |  |   Near  |   |
     |  |  plane  |   |
     |  +---------|---+
     | /          |  /
     |/           | /
     +------------+
     Far plane

Six clipping planes:
- Left, Right
- Top, Bottom
- Near, Far

3D REGION CODES (6-bit):
Far:    bit 5
Near:   bit 4
Top:    bit 3
Bottom: bit 2
Right:  bit 1
Left:   bit 0
```

---

## Algorithm Comparison

```
+-------------------+------------+-------------+--------------+
|    Algorithm      | Efficiency | Complexity  | Best For     |
+-------------------+------------+-------------+--------------+
| Cohen-Sutherland  | Good       | Moderate    | Line clipping|
|                   |            |             | Many rejections|
+-------------------+------------+-------------+--------------+
| Liang-Barsky      | Better     | Simple      | General line |
|                   |            |             | clipping     |
+-------------------+------------+-------------+--------------+
| Sutherland-Hodgman| Good       | Moderate    | Convex       |
|                   |            |             | polygon clip |
+-------------------+------------+-------------+--------------+

OPERATIONS COMPARISON:
+-------------------+--------+---------+----------+
| Algorithm         | Mult   | Divide  | Compare  |
+-------------------+--------+---------+----------+
| Cohen-Sutherland  | ~2/edge| ~2/edge | Many     |
| Liang-Barsky      | 2      | 4       | 8        |
+-------------------+--------+---------+----------+
```

---

## Key Takeaways

1. **Clipping** removes invisible portions of graphics primitives
2. **Cohen-Sutherland** uses region codes for efficient line clipping
3. **Trivial accept/reject** quickly handles common cases
4. **Liang-Barsky** uses parametric equations for efficiency
5. **Sutherland-Hodgman** clips polygons edge by edge
6. **Viewport transformation** maps clipped coordinates to screen
7. **3D clipping** extends to six clipping planes
8. Choose algorithm based on expected input characteristics
