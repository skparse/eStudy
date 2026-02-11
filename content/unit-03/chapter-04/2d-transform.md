---
title: 2D Transformations
lastUpdated: 2026-02-10
---

# 2D Transformations

Transformations modify the position, size, or orientation of objects in a 2D coordinate system. Understanding these operations is fundamental to computer graphics, animation, and image processing.

---

## Overview of 2D Transformations

```
BASIC 2D TRANSFORMATIONS:

TRANSLATION              ROTATION               SCALING
(Move position)          (Rotate around point)  (Change size)

    *--*                      *                  *----*
    |  |  --> *--*           /|                  |    |
    *--*      |  |          / |     -->         *------*
              *--*         *--*                 |      |
                                               *------*

REFLECTION               SHEAR
(Mirror image)           (Skew shape)

    *--*      *--*           *--*      *----*
    |  |  --> |  |           |  |  --> |    /
    *--*      *--*           *--*      *---*
   (original) (reflected)
```

---

## 1. Translation

Translation moves an object from one position to another.

```
TRANSLATION:
                Y
                ^
                |      P'(x', y')
                |       *
                |      /|
                |     / | ty
                |    /  |
                |   *---+
                |  P(x,y)  tx
                |
                +-----------------> X

Formulas:
    x' = x + tx
    y' = y + ty

Where:
    tx = translation distance in x direction
    ty = translation distance in y direction
```

### Translation Matrix (Homogeneous Coordinates)

```
To use matrices for translation, we use homogeneous coordinates:
Point (x, y) becomes (x, y, 1)

TRANSLATION MATRIX:
+----+----+----+     +---+     +----+
| 1  | 0  | tx |     | x |     | x' |
+----+----+----+  x  +---+  =  +----+
| 0  | 1  | ty |     | y |     | y' |
+----+----+----+     +---+     +----+
| 0  | 0  | 1  |     | 1 |     | 1  |
+----+----+----+     +---+     +----+

    T              P       =    P'

EXAMPLE: Translate point (3, 4) by (5, 2)

| 1  0  5 |   | 3 |   | 3 + 5 |   | 8 |
| 0  1  2 | x | 4 | = | 4 + 2 | = | 6 |
| 0  0  1 |   | 1 |   |   1   |   | 1 |

Result: (3, 4) -> (8, 6)
```

### Translation Example

```
TRANSLATING A TRIANGLE:
Original vertices: A(1,1), B(3,1), C(2,3)
Translation: tx = 4, ty = 2

Before:                  After:
      Y                        Y
      ^                        ^
    4 |                      6 |         C'
    3 |     C                5 |        /\
    2 |    /\                4 |       /  \
    1 |   /  \               3 |      A'--B'
    0 |  A----B              2 |
      +---------> X            +-----------> X
        0 1 2 3 4              0 2 4 6 8

A'(1+4, 1+2) = A'(5, 3)
B'(3+4, 1+2) = B'(7, 3)
C'(2+4, 3+2) = C'(6, 5)
```

---

## 2. Scaling

Scaling changes the size of an object.

```
SCALING:
                Y
                ^
                |
                |     *----*  P'(x', y')
                |     |    |
                |     *----*
                |    *-*  P(x, y)
                |    | |
                |    *-*
                +-----------------> X

Formulas:
    x' = x * Sx
    y' = y * Sy

Where:
    Sx = scale factor in x direction
    Sy = scale factor in y direction

Sx > 1: Enlarge in x
Sx < 1: Shrink in x
Sy > 1: Enlarge in y
Sy < 1: Shrink in y
```

### Scaling Matrix

```
SCALING MATRIX:
+----+----+----+     +---+     +-------+
| Sx | 0  | 0  |     | x |     | x*Sx  |
+----+----+----+  x  +---+  =  +-------+
| 0  | Sy | 0  |     | y |     | y*Sy  |
+----+----+----+     +---+     +-------+
| 0  | 0  | 1  |     | 1 |     |   1   |
+----+----+----+     +---+     +-------+

    S              P       =     P'

EXAMPLE: Scale point (4, 3) by Sx=2, Sy=3

| 2  0  0 |   | 4 |   | 4*2 |   | 8 |
| 0  3  0 | x | 3 | = | 3*3 | = | 9 |
| 0  0  1 |   | 1 |   |  1  |   | 1 |

Result: (4, 3) -> (8, 9)
```

### Scaling About a Fixed Point

```
SCALING ABOUT POINT (Px, Py):

To scale about a point other than origin:
1. Translate object so fixed point is at origin
2. Scale
3. Translate back

Combined Matrix:
T(-Px,-Py) * S(Sx,Sy) * T(Px,Py)

| 1  0  Px |   | Sx 0  0 |   | 1  0 -Px |
| 0  1  Py | x | 0  Sy 0 | x | 0  1 -Py |
| 0  0  1  |   | 0  0  1 |   | 0  0  1  |

RESULT:
| Sx  0  Px(1-Sx) |
| 0   Sy Py(1-Sy) |
| 0   0     1     |
```

### Scaling Example

```
SCALING A SQUARE:
Original: vertices at (1,1), (3,1), (3,3), (1,3)
Scale: Sx = 2, Sy = 0.5 (about origin)

Before:                    After:
      Y                          Y
    4 |                        4 |
    3 | *---*                  3 |
    2 | |   |                  2 |
    1 | *---*                1.5 | *---------*
    0 +--------> X           0.5 | *---------*
      0 1 2 3 4                  +-------------> X
                                 0  2  4  6

(1,1) -> (2, 0.5)
(3,1) -> (6, 0.5)
(3,3) -> (6, 1.5)
(1,3) -> (2, 1.5)
```

---

## 3. Rotation

Rotation turns an object around a point (usually the origin).

```
ROTATION ABOUT ORIGIN:

                Y
                ^
                |    P'(x', y')
                |   /
                |  /
                | / ) theta
                |/)
                +----P(x,y)-----> X

Formulas:
    x' = x * cos(theta) - y * sin(theta)
    y' = x * sin(theta) + y * cos(theta)

Where:
    theta = rotation angle
    Positive theta = counter-clockwise
    Negative theta = clockwise
```

### Rotation Matrix

```
ROTATION MATRIX:
+----------+-----------+---+     +---+     +----+
| cos(th)  | -sin(th)  | 0 |     | x |     | x' |
+----------+-----------+---+  x  +---+  =  +----+
| sin(th)  |  cos(th)  | 0 |     | y |     | y' |
+----------+-----------+---+     +---+     +----+
|    0     |     0     | 1 |     | 1 |     | 1  |
+----------+-----------+---+     +---+     +----+

    R(theta)           P       =    P'

COMMON ROTATION ANGLES:
+--------+--------+--------+
| Angle  | cos    | sin    |
+--------+--------+--------+
|   0    |   1    |   0    |
|  30    | 0.866  |  0.5   |
|  45    | 0.707  | 0.707  |
|  60    |  0.5   | 0.866  |
|  90    |   0    |   1    |
| 180    |  -1    |   0    |
| 270    |   0    |  -1    |
+--------+--------+--------+
```

### Rotation About a Fixed Point

```
ROTATION ABOUT POINT (Px, Py):

1. Translate so (Px, Py) is at origin
2. Rotate
3. Translate back

Combined Matrix:
T(Px,Py) * R(theta) * T(-Px,-Py)

| cos(th) -sin(th)  Px(1-cos(th)) + Py*sin(th) |
| sin(th)  cos(th)  Py(1-cos(th)) - Px*sin(th) |
|    0        0                1               |
```

### Rotation Example

```
ROTATING A POINT:
Point P(4, 0), Rotate 90 degrees CCW about origin

R(90) = | cos(90)  -sin(90)  0 |   | 0  -1  0 |
        | sin(90)   cos(90)  0 | = | 1   0  0 |
        |    0         0     1 |   | 0   0  1 |

| 0  -1  0 |   | 4 |   | 0*4 + (-1)*0 |   | 0 |
| 1   0  0 | x | 0 | = | 1*4 +   0*0  | = | 4 |
| 0   0  1 |   | 1 |   |      1       |   | 1 |

Result: (4, 0) -> (0, 4)

VISUALIZATION:
        Y
        ^
        |   * P'(0,4)
        |   |
        |   |
        +---+---*-------> X
                P(4,0)
```

---

## 4. Reflection

Reflection creates a mirror image across a line.

```
REFLECTION TYPES:

About X-axis:           About Y-axis:
    *                       *   *
    |                       |\ /|
    |                       | X |
----+----             ------+---+------
    |                       |   |
    |                       |   |
    *                       *   *

About Origin:           About line y=x:
    *                         /
    |\                       / *
    | \                     /  |
----+--\----           ----+---+----
       |\                 /    |
        \               */     |
         *                    /
```

### Reflection Matrices

```
REFLECTION ABOUT X-AXIS:
| 1   0  0 |     x' = x
| 0  -1  0 |     y' = -y
| 0   0  1 |

REFLECTION ABOUT Y-AXIS:
| -1  0  0 |     x' = -x
| 0   1  0 |     y' = y
| 0   0  1 |

REFLECTION ABOUT ORIGIN:
| -1   0  0 |    x' = -x
| 0   -1  0 |    y' = -y
| 0    0  1 |

REFLECTION ABOUT LINE y = x:
| 0  1  0 |      x' = y
| 1  0  0 |      y' = x
| 0  0  1 |

REFLECTION ABOUT LINE y = -x:
| 0  -1  0 |     x' = -y
| -1  0  0 |     y' = -x
| 0   0  1 |
```

### Reflection Example

```
REFLECTING ABOUT Y-AXIS:
Original triangle: A(2,1), B(4,1), C(3,3)

Before:             After:
      Y                  Y
      ^                  ^
    3 |     C          3 |   C'    C
    2 |    /\          2 |  /\    /\
    1 |   /  \         1 | /  \  /  \
    0 |  A----B        0 |A'--B' B---A
      +---------> X      +------------> X
      -4 -2 0 2 4        -4 -2  0  2  4

A(2,1) -> A'(-2,1)
B(4,1) -> B'(-4,1)
C(3,3) -> C'(-3,3)
```

---

## 5. Shearing

Shearing distorts an object by shifting coordinates in one direction based on another.

```
SHEARING TYPES:

X-SHEAR (shifts x based on y):
+----+     +------+
|    | --> |     /
|    |     |    /
+----+     +---+

Y-SHEAR (shifts y based on x):
+----+     +----+
|    | --> |   /|
|    |     |  / |
+----+     +/---+
```

### Shear Matrices

```
X-SHEAR:
| 1  Shx  0 |     x' = x + Shx * y
| 0   1   0 |     y' = y
| 0   0   1 |

Y-SHEAR:
| 1   0   0 |     x' = x
| Shy 1   0 |     y' = Shy * x + y
| 0   0   1 |

COMBINED SHEAR:
| 1   Shx  0 |
| Shy  1   0 |
| 0    0   1 |

EXAMPLE: X-shear with Shx = 0.5

| 1  0.5  0 |   | 2 |   | 2 + 0.5*4 |   | 4 |
| 0   1   0 | x | 4 | = |     4     | = | 4 |
| 0   0   1 |   | 1 |   |     1     |   | 1 |

Result: (2, 4) -> (4, 4)
```

### Shearing Example

```
SHEARING A SQUARE:
Original: (0,0), (1,0), (1,1), (0,1)
X-shear: Shx = 1

Before:          After (parallelogram):
+---+            +----+
|   |   -->     /    /
|   |          /    /
+---+         +----+

(0,0) -> (0+1*0, 0) = (0, 0)
(1,0) -> (1+1*0, 0) = (1, 0)
(1,1) -> (1+1*1, 1) = (2, 1)
(0,1) -> (0+1*1, 1) = (1, 1)
```

---

## 6. Composite Transformations

Multiple transformations can be combined using matrix multiplication.

```
COMPOSITE TRANSFORMATION:

To apply T1 then T2 then T3:
    P' = T3 * T2 * T1 * P

Note: Matrix multiplication is NOT commutative!
    T1 * T2  !=  T2 * T1

EXAMPLE: Rotate 45 then translate (3,2)

First rotate:  R(45) = | 0.707 -0.707  0 |
                       | 0.707  0.707  0 |
                       |   0      0    1 |

Then translate: T(3,2) = | 1  0  3 |
                         | 0  1  2 |
                         | 0  0  1 |

Combined: M = T * R (translate AFTER rotate)

| 1  0  3 |   | 0.707 -0.707  0 |   | 0.707 -0.707  3 |
| 0  1  2 | x | 0.707  0.707  0 | = | 0.707  0.707  2 |
| 0  0  1 |   |   0      0    1 |   |   0      0    1 |
```

### Order of Transformations

```
TRANSFORMATION ORDER MATTERS:

Rotate then Translate:     Translate then Rotate:
                               (Different result!)

      Y                         Y
      ^     *P'                 ^
      |    /                    |      *P'
      |   /                     |     /
      |  /                      |    /
      +-*P-----> X              +---+-----> X
        origin                  |  origin
                               P*

The point follows different paths!
```

### Practical Example: Rotation About Object Center

```
ROTATE RECTANGLE ABOUT ITS CENTER:
Rectangle center at (4, 3), rotate 90 degrees

Step 1: Translate center to origin  T(-4, -3)
Step 2: Rotate 90 degrees           R(90)
Step 3: Translate back              T(4, 3)

Combined: M = T(4,3) * R(90) * T(-4,-3)

| 1 0 4 |   | 0 -1 0 |   | 1 0 -4 |
| 0 1 3 | x | 1  0 0 | x | 0 1 -3 |
| 0 0 1 |   | 0  0 1 |   | 0 0  1 |

Final Matrix:
| 0 -1  7 |
| 1  0 -1 |
| 0  0  1 |

Apply to any point on the rectangle:
P' = M * P
```

---

## 7. Summary of Transformation Matrices

```
TRANSFORMATION MATRICES (HOMOGENEOUS COORDINATES):

+---------------+---------------------------+
| Transformation|         Matrix            |
+---------------+---------------------------+
| Translation   | | 1   0   tx |            |
|               | | 0   1   ty |            |
|               | | 0   0    1 |            |
+---------------+---------------------------+
| Scaling       | | Sx  0   0  |            |
|               | | 0   Sy  0  |            |
|               | | 0   0   1  |            |
+---------------+---------------------------+
| Rotation      | | cos -sin 0 |            |
|               | | sin  cos 0 |            |
|               | | 0    0   1 |            |
+---------------+---------------------------+
| X-Reflection  | | 1   0   0  |            |
|               | | 0  -1   0  |            |
|               | | 0   0   1  |            |
+---------------+---------------------------+
| Y-Reflection  | | -1  0   0  |            |
|               | | 0   1   0  |            |
|               | | 0   0   1  |            |
+---------------+---------------------------+
| X-Shear       | | 1  Shx  0  |            |
|               | | 0   1   0  |            |
|               | | 0   0   1  |            |
+---------------+---------------------------+
| Y-Shear       | | 1   0   0  |            |
|               | | Shy 1   0  |            |
|               | | 0   0   1  |            |
+---------------+---------------------------+
```

---

## Key Takeaways

1. **Translation** moves objects without changing shape or orientation
2. **Scaling** changes size (uniform or non-uniform)
3. **Rotation** turns objects around a point
4. **Reflection** creates mirror images
5. **Shearing** distorts by shifting coordinates proportionally
6. **Homogeneous coordinates** allow all transformations as matrix multiplication
7. **Composite transformations** combine multiple operations
8. **Order matters** when combining transformations
