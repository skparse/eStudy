---
title: File Handling in C
lastUpdated: 2024-02-10
---

# File Handling in C

**File handling** in C allows programs to store data permanently on disk and retrieve it later. C provides a rich set of functions in `stdio.h` for creating, reading, writing, and manipulating files.

---

## Types of Files

```
FILE TYPES IN C
================

+------------------+     +------------------+
|    TEXT FILES    |     |   BINARY FILES   |
+------------------+     +------------------+
|                  |     |                  |
| Human-readable   |     | Not readable     |
| .txt, .c, .csv   |     | .bin, .dat, .exe |
|                  |     |                  |
| Newline converts:|     | No conversion    |
| '\n' <-> CR+LF   |     | Exact bytes      |
|                  |     |                  |
| Slower (convert) |     | Faster           |
+------------------+     +------------------+
```

---

## File Operations Overview

```
FILE OPERATION SEQUENCE
========================

1. DECLARE file pointer:     FILE *fp;

2. OPEN file:                fp = fopen("file.txt", "r");

3. CHECK if opened:          if (fp == NULL) { error }

4. READ/WRITE operations:    fread, fwrite, fprintf, fscanf, etc.

5. CLOSE file:               fclose(fp);


    +------------+
    |   OPEN     | fopen()
    +-----+------+
          |
          v
    +-----+------+
    |   READ/    | fread, fgets, fgetc, fscanf
    |   WRITE    | fwrite, fputs, fputc, fprintf
    +-----+------+
          |
          v
    +-----+------+
    |   CLOSE    | fclose()
    +------------+
```

---

## 1. File Pointer (FILE *)

```c
#include <stdio.h>

// FILE is a structure defined in stdio.h that contains:
// - Buffer pointer
// - File position indicator
// - Error and EOF indicators
// - File descriptor

FILE *fp;  // Declare file pointer

// Standard file pointers (predefined):
// stdin  - Standard input (keyboard)
// stdout - Standard output (screen)
// stderr - Standard error (screen)
```

---

## 2. Opening Files - fopen()

```c
FILE *fopen(const char *filename, const char *mode);
// Returns: FILE pointer on success, NULL on failure
```

### File Opening Modes

| Mode | Description | If file exists | If file doesn't exist |
|------|-------------|----------------|----------------------|
| "r" | Read only | Opens file | Returns NULL |
| "w" | Write only | Truncates (empties) | Creates new |
| "a" | Append | Opens, position at end | Creates new |
| "r+" | Read and write | Opens file | Returns NULL |
| "w+" | Read and write | Truncates | Creates new |
| "a+" | Read and append | Opens, write at end | Creates new |
| "rb" | Read binary | Opens file | Returns NULL |
| "wb" | Write binary | Truncates | Creates new |
| "ab" | Append binary | Opens, position at end | Creates new |
| "rb+" | Read/write binary | Opens file | Returns NULL |
| "wb+" | Read/write binary | Truncates | Creates new |
| "ab+" | Read/append binary | Opens, write at end | Creates new |

```c
#include <stdio.h>

int main() {
    FILE *fp;

    // Open for reading
    fp = fopen("data.txt", "r");
    if (fp == NULL) {
        perror("Error opening file");  // Print error message
        return 1;
    }

    // ... file operations ...

    fclose(fp);
    return 0;
}
```

---

## 3. Closing Files - fclose()

```c
int fclose(FILE *fp);
// Returns: 0 on success, EOF on error

// Why close files?
// 1. Flush buffered data to disk
// 2. Release system resources
// 3. Allow other programs to access the file
// 4. Prevent data loss
```

---

## 4. Character I/O Functions

### Reading Characters

```c
#include <stdio.h>

int main() {
    FILE *fp = fopen("input.txt", "r");
    if (fp == NULL) return 1;

    int ch;  // Use int to handle EOF

    // fgetc - Read one character
    while ((ch = fgetc(fp)) != EOF) {
        printf("%c", ch);
    }

    // Alternative: getc (may be implemented as macro)
    // while ((ch = getc(fp)) != EOF) { ... }

    fclose(fp);
    return 0;
}
```

### Writing Characters

```c
#include <stdio.h>

int main() {
    FILE *fp = fopen("output.txt", "w");
    if (fp == NULL) return 1;

    // fputc - Write one character
    fputc('H', fp);
    fputc('i', fp);
    fputc('\n', fp);

    // Alternative: putc (may be implemented as macro)
    putc('!', fp);

    fclose(fp);
    return 0;
}
```

---

## 5. String I/O Functions

### Reading Strings - fgets()

```c
char *fgets(char *str, int n, FILE *fp);
// Reads at most n-1 characters (stops at newline or EOF)
// Includes newline in string if encountered
// Returns: str on success, NULL on error or EOF

#include <stdio.h>

int main() {
    FILE *fp = fopen("input.txt", "r");
    if (fp == NULL) return 1;

    char buffer[100];

    while (fgets(buffer, sizeof(buffer), fp) != NULL) {
        printf("%s", buffer);  // Already includes newline
    }

    fclose(fp);
    return 0;
}
```

### Writing Strings - fputs()

```c
int fputs(const char *str, FILE *fp);
// Does NOT add newline automatically
// Returns: Non-negative on success, EOF on error

#include <stdio.h>

int main() {
    FILE *fp = fopen("output.txt", "w");
    if (fp == NULL) return 1;

    fputs("Hello, World!\n", fp);  // Add newline manually
    fputs("File handling in C\n", fp);

    fclose(fp);
    return 0;
}
```

---

## 6. Formatted I/O Functions

### fprintf() - Formatted Write

```c
int fprintf(FILE *fp, const char *format, ...);
// Works like printf, but writes to file

#include <stdio.h>

int main() {
    FILE *fp = fopen("data.txt", "w");
    if (fp == NULL) return 1;

    int id = 101;
    char name[] = "John";
    float salary = 50000.50;

    // Write formatted data
    fprintf(fp, "ID: %d\n", id);
    fprintf(fp, "Name: %s\n", name);
    fprintf(fp, "Salary: %.2f\n", salary);

    // Write multiple records
    for (int i = 1; i <= 5; i++) {
        fprintf(fp, "%d, Item%d, %d\n", i, i, i * 100);
    }

    fclose(fp);
    return 0;
}
```

### fscanf() - Formatted Read

```c
int fscanf(FILE *fp, const char *format, ...);
// Works like scanf, but reads from file
// Returns: Number of items successfully read, or EOF

#include <stdio.h>

int main() {
    FILE *fp = fopen("data.txt", "r");
    if (fp == NULL) return 1;

    int id;
    char name[50];
    float salary;

    // Read formatted data
    while (fscanf(fp, "%d %s %f", &id, name, &salary) == 3) {
        printf("ID: %d, Name: %s, Salary: %.2f\n", id, name, salary);
    }

    fclose(fp);
    return 0;
}
```

---

## 7. Binary I/O Functions

### fread() - Binary Read

```c
size_t fread(void *ptr, size_t size, size_t count, FILE *fp);
// ptr:   Buffer to store data
// size:  Size of each element in bytes
// count: Number of elements to read
// Returns: Number of elements successfully read

#include <stdio.h>

typedef struct {
    int id;
    char name[50];
    float salary;
} Employee;

int main() {
    FILE *fp = fopen("employees.dat", "rb");
    if (fp == NULL) return 1;

    Employee emp;

    // Read one record at a time
    while (fread(&emp, sizeof(Employee), 1, fp) == 1) {
        printf("ID: %d, Name: %s, Salary: %.2f\n",
               emp.id, emp.name, emp.salary);
    }

    fclose(fp);
    return 0;
}
```

### fwrite() - Binary Write

```c
size_t fwrite(const void *ptr, size_t size, size_t count, FILE *fp);
// Returns: Number of elements successfully written

#include <stdio.h>

typedef struct {
    int id;
    char name[50];
    float salary;
} Employee;

int main() {
    FILE *fp = fopen("employees.dat", "wb");
    if (fp == NULL) return 1;

    Employee employees[] = {
        {101, "Alice", 50000.0},
        {102, "Bob", 60000.0},
        {103, "Charlie", 55000.0}
    };

    // Write all records at once
    size_t written = fwrite(employees, sizeof(Employee), 3, fp);
    printf("Records written: %zu\n", written);

    fclose(fp);
    return 0;
}
```

---

## 8. File Positioning Functions

```
FILE POSITION INDICATOR
========================

    Start of file
    |
    v
    +---+---+---+---+---+---+---+---+---+
    | H | e | l | l | o |   | W | o | r |...
    +---+---+---+---+---+---+---+---+---+
                    ^
                    |
              Current position (after reading "Hello")


    ftell(fp)  --> Returns current position (5)
    fseek(fp, 0, SEEK_SET)  --> Move to beginning
    fseek(fp, 0, SEEK_END)  --> Move to end
    rewind(fp) --> Move to beginning (same as fseek(fp, 0, SEEK_SET))
```

### fseek() - Set Position

```c
int fseek(FILE *fp, long offset, int whence);
// offset: Number of bytes to move
// whence: Reference point (SEEK_SET, SEEK_CUR, SEEK_END)
// Returns: 0 on success, non-zero on error

// SEEK_SET (0): Beginning of file
// SEEK_CUR (1): Current position
// SEEK_END (2): End of file

// Examples:
fseek(fp, 0, SEEK_SET);   // Go to beginning
fseek(fp, 0, SEEK_END);   // Go to end
fseek(fp, 10, SEEK_SET);  // Go to byte 10 from start
fseek(fp, -5, SEEK_CUR);  // Go back 5 bytes from current
fseek(fp, -10, SEEK_END); // Go to 10 bytes before end
```

### ftell() - Get Position

```c
long ftell(FILE *fp);
// Returns: Current position (bytes from beginning)
// Returns: -1L on error
```

### rewind() - Reset Position

```c
void rewind(FILE *fp);
// Equivalent to: fseek(fp, 0, SEEK_SET);
// Also clears error indicator
```

### Example: Get File Size

```c
#include <stdio.h>

long getFileSize(const char *filename) {
    FILE *fp = fopen(filename, "rb");
    if (fp == NULL) return -1;

    fseek(fp, 0, SEEK_END);   // Move to end
    long size = ftell(fp);     // Get position (= file size)
    fclose(fp);

    return size;
}

int main() {
    long size = getFileSize("test.txt");
    printf("File size: %ld bytes\n", size);
    return 0;
}
```

---

## 9. Error Handling Functions

```c
#include <stdio.h>

int main() {
    FILE *fp = fopen("nonexistent.txt", "r");

    if (fp == NULL) {
        // perror - Print error message with custom prefix
        perror("Error");  // "Error: No such file or directory"

        // ferror - Check if error occurred
        // feof - Check if end-of-file reached
        return 1;
    }

    int ch;
    while ((ch = fgetc(fp)) != EOF) {
        putchar(ch);
    }

    // Check why loop ended
    if (feof(fp)) {
        printf("\nEnd of file reached.\n");
    }
    if (ferror(fp)) {
        printf("\nError reading file.\n");
    }

    // clearerr - Clear error and EOF indicators
    clearerr(fp);

    fclose(fp);
    return 0;
}
```

| Function | Purpose |
|----------|---------|
| feof(fp) | Returns non-zero if EOF reached |
| ferror(fp) | Returns non-zero if error occurred |
| clearerr(fp) | Clears error and EOF indicators |
| perror(msg) | Prints error message |

---

## 10. Temporary Files

```c
#include <stdio.h>

int main() {
    // tmpfile - Create temporary file (deleted on close)
    FILE *tmp = tmpfile();
    if (tmp == NULL) {
        perror("tmpfile");
        return 1;
    }

    fprintf(tmp, "Temporary data\n");
    rewind(tmp);

    char buffer[100];
    fgets(buffer, sizeof(buffer), tmp);
    printf("Read: %s", buffer);

    fclose(tmp);  // File automatically deleted

    // tmpnam - Generate unique filename
    char filename[L_tmpnam];
    tmpnam(filename);
    printf("Temp filename: %s\n", filename);

    return 0;
}
```

---

## Complete File Copy Example

```c
#include <stdio.h>
#include <stdlib.h>

int copyFile(const char *source, const char *dest) {
    FILE *src = fopen(source, "rb");
    if (src == NULL) {
        perror("Error opening source");
        return -1;
    }

    FILE *dst = fopen(dest, "wb");
    if (dst == NULL) {
        perror("Error opening destination");
        fclose(src);
        return -1;
    }

    // Copy using buffer
    char buffer[4096];
    size_t bytesRead;

    while ((bytesRead = fread(buffer, 1, sizeof(buffer), src)) > 0) {
        size_t bytesWritten = fwrite(buffer, 1, bytesRead, dst);
        if (bytesWritten != bytesRead) {
            perror("Write error");
            fclose(src);
            fclose(dst);
            return -1;
        }
    }

    if (ferror(src)) {
        perror("Read error");
        fclose(src);
        fclose(dst);
        return -1;
    }

    fclose(src);
    fclose(dst);
    return 0;
}

int main() {
    if (copyFile("source.txt", "backup.txt") == 0) {
        printf("File copied successfully.\n");
    }
    return 0;
}
```

---

## Quick Reference Table

| Function | Purpose | Return |
|----------|---------|--------|
| fopen(name, mode) | Open file | FILE* or NULL |
| fclose(fp) | Close file | 0 or EOF |
| fgetc(fp) | Read character | char or EOF |
| fputc(ch, fp) | Write character | char or EOF |
| fgets(buf, n, fp) | Read string | buf or NULL |
| fputs(str, fp) | Write string | non-neg or EOF |
| fscanf(fp, fmt, ...) | Formatted read | count or EOF |
| fprintf(fp, fmt, ...) | Formatted write | chars written |
| fread(ptr, size, n, fp) | Binary read | elements read |
| fwrite(ptr, size, n, fp) | Binary write | elements written |
| fseek(fp, off, whence) | Set position | 0 or non-zero |
| ftell(fp) | Get position | position or -1L |
| rewind(fp) | Go to start | void |
| feof(fp) | Check EOF | non-zero if EOF |
| ferror(fp) | Check error | non-zero if error |

---

## Exam Tips

1. **File Modes**:
   - "r" fails if file doesn't exist
   - "w" creates new or truncates existing
   - "a" creates new or appends to existing
   - Add "b" for binary mode

2. **Always Check fopen()**: Returns NULL on failure. Always verify before using.

3. **Character vs String I/O**:
   - fgetc/fputc: Single character
   - fgets/fputs: Strings
   - fgets includes newline, fputs doesn't add one

4. **fgets() Safe, gets() Unsafe**: Never use gets() - no buffer overflow protection.

5. **Binary vs Text Files**:
   - Binary: fread/fwrite, exact bytes
   - Text: fprintf/fscanf, newline conversion

6. **File Position**:
   - SEEK_SET: From beginning
   - SEEK_CUR: From current
   - SEEK_END: From end

7. **Common Mistakes**:
   - Forgetting to close files
   - Not checking return values
   - Reading past EOF
   - Wrong mode (text vs binary)

8. **EOF Value**: EOF is typically -1. Use int (not char) to store fgetc result to properly detect EOF.

9. **Buffer Flushing**: fclose() flushes buffer. Use fflush(fp) to force flush without closing.
