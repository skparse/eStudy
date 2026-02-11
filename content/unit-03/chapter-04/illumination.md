---
title: Illumination Models
lastUpdated: 2024-02-10
---

# Illumination Models

**Illumination models** (also called lighting models or shading models) determine how light interacts with surfaces to produce realistic images. Understanding these models is crucial for rendering 3D scenes with proper lighting effects.

---

## Light Sources

```
TYPES OF LIGHT SOURCES
=======================

1. POINT LIGHT              2. DIRECTIONAL LIGHT
   (Position)                  (Direction only)

       *                           | | | |
      /|\                          | | | |
     / | \                         v v v v
    /  |  \                     ----------
   Radiates in                  Parallel rays
   all directions               (like sun)


3. SPOT LIGHT               4. AMBIENT LIGHT

       *                       +-----------+
      /|\                      | Uniform   |
     / | \                     | light     |
    /  |  \                    | everywhere|
   ----+----                   +-----------+
   Limited cone               No direction

5. AREA LIGHT

   +--------+
   |  * * * |                Soft shadows
   |  * * * |                More realistic
   +--------+
```

---

## Basic Illumination Equation

```
TOTAL ILLUMINATION
===================

I = Ia + Id + Is

where:
- Ia = Ambient component (background illumination)
- Id = Diffuse component (matte reflection)
- Is = Specular component (shiny highlights)


         Light                   Eye/Viewer
           \                         /
            \    N (normal)         /
             \    |                /
              \   |    R (reflection)
               \  |   /
                \ |  /
                 \| /
    ==============+================  Surface
```

---

## 1. Ambient Light

```
AMBIENT ILLUMINATION
=====================

Ia = Ka * La

where:
- Ka = Ambient reflection coefficient (0 to 1)
- La = Ambient light intensity

Properties:
- Constant illumination from all directions
- No shadows
- Simulates indirect lighting
- Prevents completely dark areas

     +------------------+
     |                  |
     |  Ka=0.2  Ka=0.5  |
     |    [.]    [o]    |  La = 1.0
     |                  |
     |  Ka=0.8  Ka=1.0  |
     |    [O]    [@]    |
     |                  |
     +------------------+
       Darker -> Brighter
```

---

## 2. Diffuse Reflection (Lambertian)

```
LAMBERT'S COSINE LAW
=====================

Id = Kd * Ld * cos(theta) = Kd * Ld * (N . L)

where:
- Kd = Diffuse reflection coefficient (0 to 1)
- Ld = Diffuse light intensity
- theta = Angle between surface normal N and light direction L
- N . L = Dot product (must be >= 0)


      Light (L)
         \
          \   theta
           \  |
            \ | N (Normal)
             \|
    ==========+===========  Surface

When theta = 0:  cos(0) = 1    Maximum brightness
When theta = 90: cos(90) = 0   No illumination


DIFFUSE REFLECTION VISUALIZATION
---------------------------------

        L                    L                    L
        |                     \                    \
        v                      \                    \
    [#######]               [####  ]              [#     ]

    theta=0                theta=45              theta=80
    Maximum                Medium                Minimal
```

### Why Diffuse is View-Independent

```
LAMBERTIAN SURFACE
===================

Light scatters equally in all directions from surface

         L
          \
           \
            \
    ---------+----------  Surface
            /|\
           / | \
          /  |  \
         v   v   v

        Light reflects equally
        in all directions

RESULT: Surface looks same brightness
        from any viewing angle
```

---

## 3. Specular Reflection

```
SPECULAR REFLECTION
====================

Creates shiny highlights on glossy surfaces

         L         R
          \       /
           \     /
            \   /
             \ /
    ==========+===========  Surface
              |
              N

where R = Reflection of L about N

R = 2(N . L)N - L
```

### Phong Specular Model

```
PHONG SPECULAR MODEL
=====================

Is = Ks * Ls * cos^n(alpha) = Ks * Ls * (R . V)^n

where:
- Ks = Specular reflection coefficient (0 to 1)
- Ls = Specular light intensity
- alpha = Angle between R (reflection) and V (view direction)
- n = Shininess exponent (Phong exponent)

         L                R         V
          \              /         /
           \            /         /
            \   alpha  /         /
             \   |    /         /
              \  |   /         /
               \ |  /         /
    ============+============  Surface


EFFECT OF SHININESS EXPONENT n
-------------------------------

    1.0 |   n=1
        |  /\
    0.8 | /  \      n=10
        |/    \    /\
    0.6 |      \  /  \     n=50
        |       \/    \   /\
    0.4 |        \     \ /  \    n=200
        |         \     X    \  /\
    0.2 |          \   / \    \/  \
        |           \ /   \  /    \
    0.0 +----+----+--+--+--+--+----+
       -90       0        90
               alpha

Small n: Dull/matte highlight (wide)
Large n: Shiny/glossy highlight (sharp)
```

### Blinn-Phong Model (Halfway Vector)

```
BLINN-PHONG MODEL
==================

Uses halfway vector H instead of R

H = (L + V) / |L + V|

Is = Ks * Ls * (N . H)^n'

where n' is typically 4 times the Phong exponent

         L     H     V
          \    |    /
           \   |   /
            \  |  /
             \ | /
    ==========+===========  Surface
              |
              N

ADVANTAGE: H is constant for directional light,
           making computation faster
```

---

## 4. Phong Illumination Model (Complete)

```
COMPLETE PHONG MODEL
=====================

I = Ka*La + Kd*Ld*(N.L) + Ks*Ls*(R.V)^n

For multiple light sources:

I = Ka*La + Sum[Kd*Ldi*(N.Li) + Ks*Lsi*(Ri.V)^n]
             i

COMPONENTS BREAKDOWN
---------------------

+-------------+  +-------------+  +-------------+
|   AMBIENT   |  |   DIFFUSE   |  |  SPECULAR   |
+-------------+  +-------------+  +-------------+
|             |  |             |  |             |
|  Constant   |  | Depends on  |  | Depends on  |
|  background |  | light angle |  | view angle  |
|             |  |             |  |             |
|  [uniform]  |  |  [gradient] |  | [highlight] |
+-------------+  +-------------+  +-------------+
       +               +               =

                 FINAL IMAGE
              +--------------+
              |              |
              |   [sphere    |
              |    with      |
              |   lighting]  |
              +--------------+
```

### Material Properties

| Material | Ka | Kd | Ks | n |
|----------|-----|-----|-----|-----|
| Plastic | 0.1 | 0.6 | 0.3 | 32 |
| Metal | 0.1 | 0.4 | 0.5 | 128 |
| Rubber | 0.1 | 0.9 | 0.0 | 1 |
| Glass | 0.0 | 0.1 | 0.9 | 256 |
| Wood | 0.2 | 0.7 | 0.1 | 8 |

---

## 5. Attenuation

```
LIGHT ATTENUATION
==================

Light intensity decreases with distance

fatt = 1 / (c1 + c2*d + c3*d^2)

where:
- d = Distance from light to surface
- c1, c2, c3 = Attenuation constants

MODIFIED ILLUMINATION:
I = Ia + fatt * (Id + Is)


           Light
             *
            / \
           /   \
          /     \
         /       \
    +---+---+---+---+
    Bright    ->    Dim

    Distance increases, intensity decreases
```

---

## 6. Shading Models

### Flat Shading

```
FLAT (CONSTANT) SHADING
========================

- One normal per polygon
- One illumination calculation per polygon
- Fast but faceted appearance

    +-------+-------+
    |       |       |
    | N1    | N2    |  Each face has
    |   *   |   *   |  one normal
    |       |       |
    +-------+-------+
    |       |       |
    | N3    | N4    |
    |   *   |   *   |
    |       |       |
    +-------+-------+

Result: Visible polygon edges
```

### Gouraud Shading

```
GOURAUD (INTENSITY INTERPOLATION) SHADING
==========================================

1. Calculate intensity at each vertex
2. Interpolate intensities along edges
3. Interpolate intensities along scan lines

        I1
        /\
       /  \
      /    \  Intensities
     /      \ interpolated
    I2------I3


    Edge Interpolation:
    Ia = I1 + (I2-I1) * (y1-y)/(y1-y2)
    Ib = I1 + (I3-I1) * (y1-y)/(y1-y3)

    Scan Line Interpolation:
    I = Ia + (Ib-Ia) * (x-xa)/(xb-xa)

RESULT: Smooth shading, but may miss
        specular highlights
```

### Phong Shading

```
PHONG (NORMAL INTERPOLATION) SHADING
=====================================

1. Calculate normal at each vertex
2. Interpolate normals along edges/scan lines
3. Calculate illumination at each pixel

        N1
        /\
       /  \
      /    \  Normals
     /      \ interpolated
    N2------N3


At each pixel:
1. N = interpolated normal (then normalize)
2. I = Ka*La + Kd*Ld*(N.L) + Ks*Ls*(R.V)^n

RESULT: More accurate specular highlights
        but more expensive
```

### Shading Comparison

```
COMPARISON OF SHADING METHODS
==============================

         Flat           Gouraud          Phong
    +------------+  +------------+  +------------+
    |    /\      |  |    __      |  |    __      |
    |   /  \     |  |   /  \     |  |   /__\     |
    |  /----\    |  |  /----\    |  |  /    \    |
    | /      \   |  | /_    _\   |  | /      \   |
    |/________\  |  |/_______\   |  |/__    __\  |
    +------------+  +------------+  +------------+

    Faceted         Smooth          Smooth with
    appearance      no highlight    highlights

    Computation:    1 per polygon   1 per vertex   1 per pixel
    Speed:          Fastest         Medium         Slowest
    Quality:        Lowest          Medium         Highest
```

| Shading | Intensity Calc | Interpolated | Highlights | Speed |
|---------|---------------|--------------|------------|-------|
| Flat | Per polygon | Nothing | None | Fastest |
| Gouraud | Per vertex | Intensity | Poor | Medium |
| Phong | Per pixel | Normals | Good | Slowest |

---

## 7. Global Illumination

```
LOCAL vs GLOBAL ILLUMINATION
=============================

LOCAL (Phong, etc.):
- Only considers direct lighting
- No inter-object reflections
- No shadows from other objects

        Light
          |
          v
    +-----+-----+
    |  Object   |  Direct light only
    +-----------+


GLOBAL (Ray Tracing, Radiosity):
- Considers all light paths
- Inter-object reflections
- Realistic shadows

        Light
          |
          v
    +-----+-----+
    |  Object A |-----> Reflected to Object B
    +-----------+
          |
          v
      Shadow on floor
```

---

## 8. Ray Tracing Basics

```
RAY TRACING ILLUMINATION
=========================

I = Ilocal + Kr*Ireflected + Kt*Itransmitted

where:
- Ilocal = Local Phong illumination
- Kr = Reflection coefficient
- Ireflected = Color from reflected ray
- Kt = Transmission coefficient
- Itransmitted = Color from transmitted ray


        Eye
         \
          \ Primary ray
           \
            \ Hit point
    ---------+----------
            /|\
           / | \
    Reflected Shadow Transmitted
      ray    ray    ray
```

---

## Quick Reference Table

| Model | Formula |
|-------|---------|
| **Ambient** | Ia = Ka * La |
| **Diffuse** | Id = Kd * Ld * max(0, N.L) |
| **Phong Specular** | Is = Ks * Ls * max(0, R.V)^n |
| **Blinn-Phong** | Is = Ks * Ls * max(0, N.H)^n |
| **Complete Phong** | I = Ia + Id + Is |
| **Attenuation** | fatt = 1/(c1 + c2*d + c3*d^2) |
| **Reflection Vector** | R = 2(N.L)N - L |
| **Halfway Vector** | H = normalize(L + V) |

---

## Exam Tips

1. **Ambient Light**: Provides constant background illumination; no directional dependence.

2. **Diffuse Reflection**:
   - Lambert's Law: I proportional to cos(theta)
   - View-independent (looks same from all angles)
   - Use max(0, N.L) to avoid negative values

3. **Specular Reflection**:
   - View-dependent
   - Phong exponent n controls shininess
   - Higher n = sharper, more focused highlight

4. **Phong vs Blinn-Phong**:
   - Blinn-Phong uses halfway vector H
   - Computationally more efficient
   - Industry standard in real-time graphics

5. **Shading Models** (frequently tested):
   - Flat: One intensity per polygon
   - Gouraud: Interpolate intensities
   - Phong: Interpolate normals

6. **Common Mistakes**:
   - Forgetting to normalize vectors
   - Not clamping negative dot products to zero
   - Confusing "Phong shading" with "Phong illumination"

7. **Key Formulas to Memorize**:
   - Reflection vector: R = 2(N.L)N - L
   - Halfway vector: H = (L + V) / |L + V|
   - Diffuse: Kd * Ld * (N.L)
   - Specular: Ks * Ls * (R.V)^n

8. **Ray Tracing**: Understand that it traces rays from eye through pixels, computing global illumination by recursively following reflected and refracted rays.
