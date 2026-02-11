---
title: 3D Transformations
lastUpdated: 2026-02-10
---

# 3D Transformations

3D transformations extend 2D concepts into three-dimensional space, adding complexity for the third axis and introducing perspective projection for displaying 3D scenes on 2D screens.

---

## 3D Coordinate Systems

```
RIGHT-HANDED SYSTEM:        LEFT-HANDED SYSTEM:
      Y                           Y
      ^                           ^
      |                           |
      |                           |
      +-----> X                   +-----> X
     /                             \
    /                               \
   v                                 v
   Z (towards viewer)                Z (into screen)

THUMB = X, INDEX = Y, MIDDLE = Z
(Right hand vs Left hand)
```

---

## 1. Homogeneous Coordinates in 3D

```
3D HOMOGENEOUS COORDINATES:
Point (x, y, z) becomes (x, y, z, 1)

4x4 TRANSFORMATION MATRIX:
+----+----+----+----+     +---+     +----+
| a  | b  | c  | tx |     | x |     | x' |
+----+----+----+----+     +---+     +----+
| d  | e  | f  | ty |  x  | y |  =  | y' |
+----+----+----+----+     +---+     +----+
| g  | h  | i  | tz |     | z |     | z' |
+----+----+----+----+     +---+     +----+
| 0  | 0  | 0  | 1  |     | 1 |     | 1  |
+----+----+----+----+     +---+     +----+
```

---

## 2. Translation in 3D

```
3D TRANSLATION:
Move point by (tx, ty, tz)

Formulas:
    x' = x + tx
    y' = y + ty
    z' = z + tz

TRANSLATION MATRIX T(tx, ty, tz):
+----+----+----+----+
| 1  | 0  | 0  | tx |
+----+----+----+----+
| 0  | 1  | 0  | ty |
+----+----+----+----+
| 0  | 0  | 1  | tz |
+----+----+----+----+
| 0  | 0  | 0  | 1  |
+----+----+----+----+

INVERSE TRANSLATION T(-tx, -ty, -tz):
+----+----+----+-----+
| 1  | 0  | 0  | -tx |
+----+----+----+-----+
| 0  | 1  | 0  | -ty |
+----+----+----+-----+
| 0  | 0  | 1  | -tz |
+----+----+----+-----+
| 0  | 0  | 0  |  1  |
+----+----+----+-----+
```

### Translation Example

```
EXAMPLE: Translate point (2, 3, 4) by (5, -2, 3)

| 1  0  0  5 |   | 2 |   | 2+5  |   | 7 |
| 0  1  0 -2 | x | 3 | = | 3-2  | = | 1 |
| 0  0  1  3 |   | 4 |   | 4+3  |   | 7 |
| 0  0  0  1 |   | 1 |   |  1   |   | 1 |

Result: (2, 3, 4) -> (7, 1, 7)
```

---

## 3. Scaling in 3D

```
3D SCALING:
Scale by factors (Sx, Sy, Sz)

Formulas:
    x' = x * Sx
    y' = y * Sy
    z' = z * Sz

SCALING MATRIX S(Sx, Sy, Sz):
+----+----+----+----+
| Sx | 0  | 0  | 0  |
+----+----+----+----+
| 0  | Sy | 0  | 0  |
+----+----+----+----+
| 0  | 0  | Sz | 0  |
+----+----+----+----+
| 0  | 0  | 0  | 1  |
+----+----+----+----+

UNIFORM SCALING: Sx = Sy = Sz (preserves shape)
NON-UNIFORM: Different values (distorts shape)
```

### Scaling About a Fixed Point

```
SCALING ABOUT POINT (Px, Py, Pz):

Combined Matrix = T(Px,Py,Pz) * S(Sx,Sy,Sz) * T(-Px,-Py,-Pz)

Result:
+----+----+----+---------------+
| Sx | 0  | 0  | Px(1-Sx)      |
+----+----+----+---------------+
| 0  | Sy | 0  | Py(1-Sy)      |
+----+----+----+---------------+
| 0  | 0  | Sz | Pz(1-Sz)      |
+----+----+----+---------------+
| 0  | 0  | 0  |      1        |
+----+----+----+---------------+
```

---

## 4. Rotation in 3D

3D rotation is more complex because we can rotate around any of the three axes.

### Rotation About X-Axis

```
ROTATION ABOUT X-AXIS (Rx):
Y-Z plane rotates, X unchanged

        Y                   Y
        ^                   ^  P'
        |    P              | /
        |   /               |/
        +-------> Z   -->   +-------> Z

Rx(theta):
+----+---------+----------+----+
| 1  |    0    |    0     | 0  |
+----+---------+----------+----+
| 0  | cos(th) | -sin(th) | 0  |
+----+---------+----------+----+
| 0  | sin(th) |  cos(th) | 0  |
+----+---------+----------+----+
| 0  |    0    |    0     | 1  |
+----+---------+----------+----+

Formulas:
    x' = x
    y' = y*cos(theta) - z*sin(theta)
    z' = y*sin(theta) + z*cos(theta)
```

### Rotation About Y-Axis

```
ROTATION ABOUT Y-AXIS (Ry):
X-Z plane rotates, Y unchanged

        Y                   Y
        ^                   ^
        |                   |
        +-------> X   -->   +-------> X
       /                   /
      v                   v  P'
      Z              Z

Ry(theta):
+----------+----+---------+----+
|  cos(th) | 0  | sin(th) | 0  |
+----------+----+---------+----+
|    0     | 1  |    0    | 0  |
+----------+----+---------+----+
| -sin(th) | 0  | cos(th) | 0  |
+----------+----+---------+----+
|    0     | 0  |    0    | 1  |
+----------+----+---------+----+

Formulas:
    x' = x*cos(theta) + z*sin(theta)
    y' = y
    z' = -x*sin(theta) + z*cos(theta)
```

### Rotation About Z-Axis

```
ROTATION ABOUT Z-AXIS (Rz):
X-Y plane rotates, Z unchanged

        Y                   Y  P'
        ^    P              ^ /
        |   /               |/
        +-------> X   -->   +-------> X

Rz(theta):
+---------+----------+----+----+
| cos(th) | -sin(th) | 0  | 0  |
+---------+----------+----+----+
| sin(th) |  cos(th) | 0  | 0  |
+---------+----------+----+----+
|    0    |     0    | 1  | 0  |
+---------+----------+----+----+
|    0    |     0    | 0  | 1  |
+---------+----------+----+----+

Formulas:
    x' = x*cos(theta) - y*sin(theta)
    y' = x*sin(theta) + y*cos(theta)
    z' = z
```

### Rotation Example

```
EXAMPLE: Rotate point (1, 0, 0) by 90 degrees about Z-axis

Rz(90):         cos(90) = 0, sin(90) = 1

| 0  -1  0  0 |   | 1 |   | 0*1 + (-1)*0 |   | 0 |
| 1   0  0  0 | x | 0 | = | 1*1 +   0*0  | = | 1 |
| 0   0  1  0 |   | 0 |   |      0       |   | 0 |
| 0   0  0  1 |   | 1 |   |      1       |   | 1 |

Result: (1, 0, 0) -> (0, 1, 0)
```

### Rotation About Arbitrary Axis

```
ROTATION ABOUT ARBITRARY AXIS:
To rotate about axis through origin with direction (a, b, c):

1. Rotate axis to align with Z-axis
2. Perform rotation about Z
3. Rotate back

General formula (Rodrigues' rotation):
For unit axis u = (ux, uy, uz) and angle theta:

R = I*cos(th) + (1-cos(th))*u*u^T + sin(th)*[u]x

Where [u]x is the skew-symmetric matrix:
|  0  -uz  uy |
|  uz  0  -ux |
| -uy  ux  0  |
```

---

## 5. Reflection in 3D

```
REFLECTION ABOUT XY PLANE (z = 0):
+----+----+----+----+
| 1  | 0  | 0  | 0  |
+----+----+----+----+
| 0  | 1  | 0  | 0  |
+----+----+----+----+
| 0  | 0  | -1 | 0  |
+----+----+----+----+
| 0  | 0  | 0  | 1  |
+----+----+----+----+

REFLECTION ABOUT XZ PLANE (y = 0):
+----+----+----+----+
| 1  | 0  | 0  | 0  |
+----+----+----+----+
| 0  | -1 | 0  | 0  |
+----+----+----+----+
| 0  | 0  | 1  | 0  |
+----+----+----+----+
| 0  | 0  | 0  | 1  |
+----+----+----+----+

REFLECTION ABOUT YZ PLANE (x = 0):
+----+----+----+----+
| -1 | 0  | 0  | 0  |
+----+----+----+----+
| 0  | 1  | 0  | 0  |
+----+----+----+----+
| 0  | 0  | 1  | 0  |
+----+----+----+----+
| 0  | 0  | 0  | 1  |
+----+----+----+----+
```

---

## 6. Shearing in 3D

```
3D SHEAR (X direction based on Y and Z):
+----+------+------+----+
| 1  | SHxy | SHxz | 0  |
+----+------+------+----+
| 0  |  1   |  0   | 0  |
+----+------+------+----+
| 0  |  0   |  1   | 0  |
+----+------+------+----+
| 0  |  0   |  0   | 1  |
+----+------+------+----+

x' = x + SHxy*y + SHxz*z
y' = y
z' = z

Similar matrices for Y-shear and Z-shear
```

---

## 7. 3D Projections

Projections transform 3D objects onto a 2D viewing surface.

### Projection Types

```
PROJECTION CLASSIFICATION:

                PROJECTIONS
                     |
         +-----------+-----------+
         |                       |
     PARALLEL               PERSPECTIVE
         |                       |
    +----+----+             +----+----+
    |         |             |         |
ORTHOGRAPHIC OBLIQUE    ONE-POINT TWO-POINT
    |                       THREE-POINT
+---+---+
|       |
FRONT  SIDE
TOP
```

### Orthographic Projection

```
ORTHOGRAPHIC PROJECTION:
Parallel projection lines perpendicular to view plane

3D Object:           Projection (onto XY):
    +----+
   /    /|               +----+
  +----+ |      -->      |    |
  |    | +               |    |
  |    |/                +----+
  +----+

MATRIX (project to XY plane):
+----+----+----+----+
| 1  | 0  | 0  | 0  |
+----+----+----+----+
| 0  | 1  | 0  | 0  |
+----+----+----+----+
| 0  | 0  | 0  | 0  |   <- z is eliminated
+----+----+----+----+
| 0  | 0  | 0  | 1  |
+----+----+----+----+
```

### Perspective Projection

```
PERSPECTIVE PROJECTION:
Lines converge to a viewpoint (center of projection)

                    * Vanishing point
                   /|\
                  / | \
                 /  |  \
                /   |   \
               /    |    \
              +-----+-----+  View plane
             /      |      \
            /       |       \
           *--------*--------* 3D Object

Creates realistic depth perception
Objects farther away appear smaller
```

### One-Point Perspective

```
ONE-POINT PERSPECTIVE MATRIX:
Center of projection at (0, 0, d), project onto z=0 plane

+----+----+------+----+
| 1  | 0  |  0   | 0  |
+----+----+------+----+
| 0  | 1  |  0   | 0  |
+----+----+------+----+
| 0  | 0  |  0   | 0  |
+----+----+------+----+
| 0  | 0  | -1/d | 1  |
+----+----+------+----+

After multiplication:
    x_proj = x / (1 - z/d) = x*d / (d - z)
    y_proj = y / (1 - z/d) = y*d / (d - z)

As z approaches d (far from viewer):
    x_proj and y_proj approach 0 (vanishing point)
```

### Perspective Example

```
EXAMPLE: Project point (4, 3, 8) with d=10

x_proj = 4 * 10 / (10 - 8) = 40/2 = 20
y_proj = 3 * 10 / (10 - 8) = 30/2 = 15

Point at z=8 projects to (20, 15) on screen

Point (4, 3, 2) at z=2:
x_proj = 4 * 10 / (10 - 2) = 40/8 = 5
y_proj = 3 * 10 / (10 - 2) = 30/8 = 3.75

Closer object (z=2) projects smaller than
farther object (z=8) - correct perspective!

Wait, let's recalculate...
Actually z=8 is FARTHER, so it should be smaller:
x_proj(z=8) = 40/2 = 20  (larger because closer to COP at z=10)
x_proj(z=2) = 40/8 = 5   (smaller because farther from COP)
```

---

## 8. View Transformation

Converting world coordinates to camera/view coordinates.

```
VIEW COORDINATE SYSTEM:

        World Y
            ^
            |
            |  Camera
            | /
            |/  View direction
            +-------> World X
           /
          /
         v World Z

Camera has:
- Position (eye point)
- Look-at direction
- Up vector
```

### View Matrix Construction

```
CONSTRUCTING VIEW MATRIX:
Given: Eye position E, Look-at point L, Up vector U

1. Calculate view direction: N = normalize(E - L)
2. Calculate right vector: R = normalize(U x N)
3. Calculate true up: U' = N x R

VIEW MATRIX:
+-----+-----+-----+------------+
| Rx  | Ry  | Rz  | -R dot E   |
+-----+-----+-----+------------+
| U'x | U'y | U'z | -U' dot E  |
+-----+-----+-----+------------+
| Nx  | Ny  | Nz  | -N dot E   |
+-----+-----+-----+------------+
| 0   | 0   | 0   |     1      |
+-----+-----+-----+------------+
```

---

## 9. Composite 3D Transformations

```
COMBINING 3D TRANSFORMATIONS:
Apply in order: M = Mn * ... * M2 * M1

EXAMPLE: Rotate about arbitrary line through point P

1. Translate P to origin:     T(-Px, -Py, -Pz)
2. Align line with Z-axis:    Rx * Ry (composite rotation)
3. Rotate about Z-axis:       Rz(theta)
4. Reverse alignment:         Ry^-1 * Rx^-1
5. Translate back:            T(Px, Py, Pz)

Final: M = T * Ry^-1 * Rx^-1 * Rz * Rx * Ry * T^-1
```

---

## 10. Summary of 3D Transformation Matrices

```
+----------------+------------------------------------------+
| Transformation |              4x4 Matrix                  |
+----------------+------------------------------------------+
| Translation    | | 1  0  0  tx |                          |
| T(tx,ty,tz)    | | 0  1  0  ty |                          |
|                | | 0  0  1  tz |                          |
|                | | 0  0  0   1 |                          |
+----------------+------------------------------------------+
| Scaling        | | Sx 0  0   0 |                          |
| S(Sx,Sy,Sz)    | | 0  Sy 0   0 |                          |
|                | | 0  0  Sz  0 |                          |
|                | | 0  0  0   1 |                          |
+----------------+------------------------------------------+
| Rotation X     | | 1   0    0   0 |                       |
| Rx(th)         | | 0  cos -sin  0 |                       |
|                | | 0  sin  cos  0 |                       |
|                | | 0   0    0   1 |                       |
+----------------+------------------------------------------+
| Rotation Y     | | cos  0  sin  0 |                       |
| Ry(th)         | |  0   1   0   0 |                       |
|                | |-sin  0  cos  0 |                       |
|                | |  0   0   0   1 |                       |
+----------------+------------------------------------------+
| Rotation Z     | | cos -sin  0  0 |                       |
| Rz(th)         | | sin  cos  0  0 |                       |
|                | |  0    0   1  0 |                       |
|                | |  0    0   0  1 |                       |
+----------------+------------------------------------------+
| Perspective    | | 1  0   0   0 |                         |
| (z-axis)       | | 0  1   0   0 |                         |
|                | | 0  0   0   0 |                         |
|                | | 0  0 -1/d  1 |                         |
+----------------+------------------------------------------+
```

---

## Key Takeaways

1. **3D transformations** use 4x4 matrices in homogeneous coordinates
2. **Translation, scaling, shearing** extend directly from 2D
3. **3D rotation** has three axes: Rx, Ry, Rz
4. **Rotation order matters**: Rx * Ry != Ry * Rx
5. **Projections** convert 3D to 2D for display
6. **Orthographic**: parallel projection (no depth distortion)
7. **Perspective**: creates realistic depth perception
8. **View transformation** positions the camera in the scene
