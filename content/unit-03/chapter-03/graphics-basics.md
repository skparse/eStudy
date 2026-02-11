---
title: Graphics Basics
lastUpdated: 2026-02-10
---

# Computer Graphics Basics

Computer graphics is the field of visual computing that deals with generating, manipulating, and displaying images using computers. This chapter covers fundamental concepts essential for understanding computer graphics systems.

---

## What is Computer Graphics?

Computer graphics involves creating, storing, manipulating, and displaying visual content using computers.

```
COMPUTER GRAPHICS PIPELINE:
+----------+    +------------+    +-------------+    +-----------+
|  INPUT   | -> | PROCESSING | -> |  RENDERING  | -> |  OUTPUT   |
+----------+    +------------+    +-------------+    +-----------+
| Geometry |    | Transform  |    | Rasterize   |    | Display   |
| Models   |    | Clip       |    | Shade       |    | Screen    |
| Textures |    | Project    |    | Texture     |    | Printer   |
+----------+    +------------+    +-------------+    +-----------+
```

---

## 1. Display Systems

### Cathode Ray Tube (CRT)

Traditional display technology using electron beams.

```
CRT DISPLAY STRUCTURE:
                  Electron Gun
                      |
                      v
    +----------------[=]----------------+
    |             Electron              |
    |               Beam                |
    |                 \                 |
    |                  \                |
    |                   \               |
    |   Deflection       \              |
    |   Coils             \             |
    |    [====]            \            |
    |                       v           |
    |                  +---------+      |
    |                  | SCREEN  |      |
    |                  | Phosphor|      |
    |                  +---------+      |
    +-----------------------------------+
```

### Raster Display Systems

Modern displays where images are composed of a grid of pixels.

```
RASTER DISPLAY:
+-------+-------+-------+-------+-------+
| Pixel | Pixel | Pixel | Pixel | Pixel |  Row 0
+-------+-------+-------+-------+-------+
| Pixel | Pixel | Pixel | Pixel | Pixel |  Row 1
+-------+-------+-------+-------+-------+
| Pixel | Pixel | Pixel | Pixel | Pixel |  Row 2
+-------+-------+-------+-------+-------+
| Pixel | Pixel | Pixel | Pixel | Pixel |  Row 3
+-------+-------+-------+-------+-------+

Scan Line Order:
-> Pixel (0,0) -> (1,0) -> (2,0) -> ... -> End Row 0
-> Pixel (0,1) -> (1,1) -> (2,1) -> ... -> End Row 1
(continues for all rows)
```

---

## 2. Pixels and Resolution

### What is a Pixel?

A **pixel** (picture element) is the smallest addressable unit on a display.

```
PIXEL CLOSE-UP:
+-----+-----+-----+-----+-----+
|     |     |XXXXX|     |     |
|     |     |XXXXX|     |     |   Each cell = 1 pixel
+-----+-----+-----+-----+-----+
|     |XXXXX|XXXXX|XXXXX|     |   XXXXX = colored pixel
|     |XXXXX|XXXXX|XXXXX|     |   (empty) = background
+-----+-----+-----+-----+-----+
|     |XXXXX|XXXXX|XXXXX|     |
|     |XXXXX|XXXXX|XXXXX|     |
+-----+-----+-----+-----+-----+

PIXEL COMPONENTS (RGB):
+-------------+
|  ONE PIXEL  |
+-------------+
| R | G | B   |  <- Sub-pixels
| 8 | 8 | 8   |  <- Bits per component
+-------------+
Total: 24 bits = 16.7 million colors
```

### Resolution

Resolution defines the number of pixels in each dimension.

```
COMMON RESOLUTIONS:
+-------------+------------+-----------+-------------+
| Resolution  |   Width    |  Height   | Total Pixels|
+-------------+------------+-----------+-------------+
| VGA         |    640     |    480    |   307,200   |
| HD (720p)   |   1280     |    720    |   921,600   |
| Full HD     |   1920     |   1080    | 2,073,600   |
| 4K UHD      |   3840     |   2160    | 8,294,400   |
| 8K UHD      |   7680     |   4320    | 33,177,600  |
+-------------+------------+-----------+-------------+

ASPECT RATIOS:
+--------+------------------------------------------+
|  4:3   | [================]                       |
|        | Traditional TV/Monitor                  |
+--------+------------------------------------------+
| 16:9   | [========================]              |
|        | Widescreen HD                           |
+--------+------------------------------------------+
| 21:9   | [==============================]        |
|        | Ultra-widescreen Cinema                 |
+--------+------------------------------------------+
```

---

## 3. Frame Buffer

The **frame buffer** is memory that stores the pixel values for the display.

```
FRAME BUFFER ARCHITECTURE:
+------------------+
|       CPU        |
+--------+---------+
         |
         v
+--------+---------+
|   FRAME BUFFER   |
|   (Video Memory) |
+--------+---------+
| Pixel(0,0) = RGB |
| Pixel(1,0) = RGB |
| Pixel(2,0) = RGB |
| ...              |
| Pixel(n,m) = RGB |
+--------+---------+
         |
         v
+--------+---------+
|   DAC (Digital   |
|   to Analog)     |
+--------+---------+
         |
         v
+--------+---------+
|     DISPLAY      |
+------------------+
```

### Frame Buffer Memory Calculation

```
MEMORY CALCULATION:
Memory = Width x Height x (Bits per pixel / 8)

EXAMPLES:
+-------------+---------+-----------+--------------+
| Resolution  | BPP     | Calculation| Memory      |
+-------------+---------+-----------+--------------+
| 640x480     | 8-bit   | 640x480x1  | 307.2 KB    |
| 1024x768    | 24-bit  | 1024x768x3 | 2.36 MB     |
| 1920x1080   | 24-bit  | 1920x1080x3| 6.22 MB     |
| 1920x1080   | 32-bit  | 1920x1080x4| 8.29 MB     |
| 3840x2160   | 32-bit  | 3840x2160x4| 33.18 MB    |
+-------------+---------+-----------+--------------+

32-bit = 24-bit color + 8-bit alpha (transparency)
```

### Double Buffering

```
DOUBLE BUFFERING:
+-------------------+     +-------------------+
|   FRONT BUFFER    |     |   BACK BUFFER     |
| (Being displayed) |     | (Being drawn to)  |
+-------------------+     +-------------------+
         |                         |
         v                         v
     DISPLAY               CPU/GPU draws
                           new frame

After frame complete:
SWAP BUFFERS
+-------------------+     +-------------------+
|   BACK BUFFER     |     |   FRONT BUFFER    |
| (Now displaying)  |     | (Now drawing to)  |
+-------------------+     +-------------------+

Benefits:
- No screen tearing
- Smooth animation
- No visible drawing process
```

---

## 4. Raster vs Vector Graphics

```
RASTER GRAPHICS:                 VECTOR GRAPHICS:
+------------------+             +------------------+
| Made of PIXELS   |             | Made of PATHS    |
+------------------+             +------------------+
|                  |             |                  |
| [][][][][]       |             |    /\            |
| [][][][][]       |             |   /  \           |
| [][][][][]       |             |  /    \          |
| [][][][][]       |             | /______\         |
|                  |             |                  |
+------------------+             +------------------+
| Fixed resolution |             | Scalable         |
| File: .jpg, .png |             | File: .svg, .ai  |
| Photos, textures |             | Logos, icons     |
+------------------+             +------------------+

SCALING COMPARISON:
Raster (Zoom In):          Vector (Zoom In):
+--------+                 +--------+
|########|                 |   /\   |
|########|                 |  /  \  |
|## [] ##| <- Pixelation   | /    \ | <- Still smooth
|########|                 |/______\|
+--------+                 +--------+
```

---

## 5. Color Models

### RGB Color Model

```
RGB COLOR CUBE:
              White (1,1,1)
                 /|\
                / | \
               /  |  \
              /   |   \
             /    |    \
   Yellow---+----Cyan   |
    (1,1,0) |     |     | (0,1,1)
            |     |     |
            |   Green   |
            |  (0,1,0)  |
            |     |     |
    Red-----+-----+----Blue
   (1,0,0)  |     |    (0,0,1)
            |     |
         Magenta  |
         (1,0,1)  |
                  |
            Black (0,0,0)

RGB VALUES (0-255):
+-------------+-------+-------+-------+
|    Color    |   R   |   G   |   B   |
+-------------+-------+-------+-------+
| Black       |   0   |   0   |   0   |
| White       |  255  |  255  |  255  |
| Red         |  255  |   0   |   0   |
| Green       |   0   |  255  |   0   |
| Blue        |   0   |   0   |  255  |
| Yellow      |  255  |  255  |   0   |
| Cyan        |   0   |  255  |  255  |
| Magenta     |  255  |   0   |  255  |
| Orange      |  255  |  165  |   0   |
| Gray        |  128  |  128  |  128  |
+-------------+-------+-------+-------+
```

### CMYK Color Model

Used for printing (subtractive color).

```
CMY COLOR MODEL:
+-----------------------------------+
|           SUBTRACTIVE             |
|                                   |
|    Cyan + Magenta = Blue          |
|    Magenta + Yellow = Red         |
|    Yellow + Cyan = Green          |
|    C + M + Y = Black (theoretically)|
+-----------------------------------+

CMYK adds Key (Black) for true black:
C = Cyan
M = Magenta
Y = Yellow
K = Key (Black)
```

### HSV/HSL Color Model

```
HSV (Hue, Saturation, Value):
+--------------------------------------------+
|  HUE: Color wheel position (0-360 degrees) |
|       0 = Red                              |
|      60 = Yellow                           |
|     120 = Green                            |
|     180 = Cyan                             |
|     240 = Blue                             |
|     300 = Magenta                          |
+--------------------------------------------+
|  SATURATION: Color intensity (0-100%)      |
|       0% = Gray                            |
|     100% = Full color                      |
+--------------------------------------------+
|  VALUE/BRIGHTNESS: Light amount (0-100%)   |
|       0% = Black                           |
|     100% = Full brightness                 |
+--------------------------------------------+

HSV COLOR CONE:
        White
          *
         /|\
        / | \
       /  |  \  <- Saturation increases
      /   |   \    from center to edge
     /    |    \
    +-----+-----+ <- Hue varies around
    |     |     |    the circumference
    |   Value   |
    |     |     |
    +-----+-----+
        Black
```

---

## 6. Coordinate Systems

### Screen Coordinate System

```
SCREEN COORDINATES:
Origin (0,0) at top-left

(0,0)-----> X (increasing)
  |
  |
  |
  v
  Y (increasing)

+---+---+---+---+---+---+
|(0,0)|(1,0)|(2,0)|(3,0)|...
+---+---+---+---+---+---+
|(0,1)|(1,1)|(2,1)|(3,1)|...
+---+---+---+---+---+---+
|(0,2)|(1,2)|(2,2)|(3,2)|...
+---+---+---+---+---+---+
  |     |     |     |
  v     v     v     v
  ...
```

### World Coordinate System

```
WORLD (CARTESIAN) COORDINATES:
Origin (0,0) at center

          Y (positive)
          ^
          |
          |
(-X) <----+----> (+X)
          |
          |
          v
          -Y

TRANSFORMATION:
World -> Screen:
  screenX = worldX + (screenWidth / 2)
  screenY = (screenHeight / 2) - worldY
```

### Normalized Device Coordinates (NDC)

```
NDC SYSTEM:
Range: (-1, -1) to (1, 1)

     (-1,1)        (1,1)
        +------------+
        |            |
        |    (0,0)   |
        |      +     |
        |            |
        +------------+
     (-1,-1)       (1,-1)

Benefits:
- Device independent
- Easy to transform to any screen size
```

---

## 7. Graphics Primitives

Basic building blocks for creating images.

```
GRAPHICS PRIMITIVES:
+------------------+------------------+
|      POINT       |       LINE       |
|        *         |     --------     |
|                  |                  |
+------------------+------------------+
|    POLYLINE      |     POLYGON      |
|     /\    /      |      /\          |
|    /  \  /       |     /  \         |
|   /    \/        |    /____\        |
+------------------+------------------+
|     CIRCLE       |    ELLIPSE       |
|       __         |      ___         |
|      /  \        |     /   \        |
|     |    |       |    (     )       |
|      \__/        |     \___/        |
+------------------+------------------+
|      ARC         |     CURVE        |
|     ___          |       ___        |
|    /             |      /   \       |
|                  |     /     `      |
+------------------+------------------+
```

### Code Example: Drawing Primitives

```python
# Python with graphics library (conceptual)
import graphics

# Create canvas
canvas = graphics.Canvas(800, 600)

# Draw point
canvas.draw_point(100, 100, color="red")

# Draw line
canvas.draw_line(50, 50, 200, 150, color="blue")

# Draw rectangle
canvas.draw_rectangle(300, 100, 150, 100, color="green")

# Draw circle
canvas.draw_circle(500, 300, radius=50, color="orange")

# Draw polygon
points = [(100, 400), (150, 350), (200, 400), (175, 450), (125, 450)]
canvas.draw_polygon(points, color="purple", filled=True)
```

```c
// C with OpenGL (conceptual)
#include <GL/glut.h>

void display() {
    glClear(GL_COLOR_BUFFER_BIT);

    // Draw points
    glBegin(GL_POINTS);
        glVertex2f(0.0, 0.0);
        glVertex2f(0.5, 0.5);
    glEnd();

    // Draw lines
    glBegin(GL_LINES);
        glVertex2f(-0.5, -0.5);
        glVertex2f(0.5, 0.5);
    glEnd();

    // Draw triangle
    glBegin(GL_TRIANGLES);
        glVertex2f(0.0, 0.5);
        glVertex2f(-0.5, -0.5);
        glVertex2f(0.5, -0.5);
    glEnd();

    glFlush();
}
```

---

## 8. Scan Conversion

The process of converting geometric primitives to pixels.

```
SCAN CONVERSION PROCESS:
+------------------+      +------------------+
| Geometric        |      | Pixel            |
| Definition       | ---> | Representation   |
+------------------+      +------------------+
|                  |      |                  |
| Line: (10,10)    |      | [#]              |
|    to (20,15)    |      |   [#]            |
|                  |      |     [#][#]       |
|                  |      |         [#][#]   |
|                  |      |             [#]  |
+------------------+      +------------------+

The challenge: Approximate continuous shapes
with discrete pixel positions
```

---

## Key Takeaways

1. **Pixels** are the fundamental units of raster displays
2. **Resolution** determines image quality and memory requirements
3. **Frame buffer** stores pixel data for display
4. **Color models** (RGB, CMYK, HSV) represent colors differently
5. **Coordinate systems** map between world and screen space
6. **Graphics primitives** are basic shapes for building images
7. **Scan conversion** translates geometric shapes to pixels

Understanding these basics is essential for working with computer graphics systems and algorithms.
