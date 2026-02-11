---
title: Streams and Files
lastUpdated: 2024-02-10
---

# Streams and Files in C++

C++ provides a powerful **stream-based I/O system** through the iostream library. Streams abstract the process of input and output, allowing the same operations to work with console, files, and strings uniformly.

---

## Stream Class Hierarchy

```
C++ STREAM HIERARCHY
=====================

                    ios_base
                        |
                       ios
                        |
            +-----------+-----------+
            |                       |
         istream                 ostream
            |                       |
    +-------+-------+       +-------+-------+
    |       |       |       |       |       |
ifstream istringstream  ofstream ostringstream
                    \       /
                     \     /
                    iostream
                        |
                    fstream
                    stringstream
```

| Stream Class | Header | Purpose |
|-------------|--------|---------|
| `istream` | `<iostream>` | Input stream base |
| `ostream` | `<iostream>` | Output stream base |
| `iostream` | `<iostream>` | Bidirectional stream |
| `ifstream` | `<fstream>` | File input |
| `ofstream` | `<fstream>` | File output |
| `fstream` | `<fstream>` | File input/output |
| `istringstream` | `<sstream>` | String input |
| `ostringstream` | `<sstream>` | String output |
| `stringstream` | `<sstream>` | String input/output |

---

## 1. Console I/O Streams

### Standard Streams

```cpp
#include <iostream>
using namespace std;

int main() {
    // cout - Standard output (buffered)
    cout << "Hello, World!" << endl;

    // cin - Standard input
    int number;
    cout << "Enter a number: ";
    cin >> number;

    // cerr - Standard error (unbuffered)
    cerr << "Error message" << endl;

    // clog - Standard log (buffered)
    clog << "Log message" << endl;

    return 0;
}
```

### Formatting Output

```cpp
#include <iostream>
#include <iomanip>  // For manipulators
using namespace std;

int main() {
    int num = 42;
    double pi = 3.14159265359;

    // Width and fill
    cout << setw(10) << num << endl;           // "        42"
    cout << setfill('0') << setw(5) << num << endl;  // "00042"

    // Precision
    cout << fixed << setprecision(2) << pi << endl;  // "3.14"
    cout << scientific << pi << endl;                 // "3.14e+00"

    // Base conversion
    cout << dec << num << endl;    // "42" (decimal)
    cout << hex << num << endl;    // "2a" (hexadecimal)
    cout << oct << num << endl;    // "52" (octal)

    // Boolean
    cout << boolalpha << true << endl;   // "true"
    cout << noboolalpha << true << endl; // "1"

    // Alignment
    cout << left << setw(10) << "Left" << "|" << endl;   // "Left      |"
    cout << right << setw(10) << "Right" << "|" << endl; // "     Right|"

    return 0;
}
```

### Common Manipulators

| Manipulator | Header | Effect |
|-------------|--------|--------|
| `endl` | iostream | Newline + flush |
| `flush` | iostream | Flush buffer |
| `setw(n)` | iomanip | Field width |
| `setfill(c)` | iomanip | Fill character |
| `setprecision(n)` | iomanip | Decimal precision |
| `fixed` | iostream | Fixed-point notation |
| `scientific` | iostream | Scientific notation |
| `left` | iostream | Left alignment |
| `right` | iostream | Right alignment |
| `dec/hex/oct` | iostream | Number base |
| `boolalpha` | iostream | Print true/false |

---

## 2. File Streams

### Opening Files

```cpp
#include <iostream>
#include <fstream>
using namespace std;

int main() {
    // Method 1: Constructor
    ofstream outFile("output.txt");

    // Method 2: open() function
    ifstream inFile;
    inFile.open("input.txt");

    // Check if file opened successfully
    if (!inFile.is_open()) {
        cerr << "Failed to open file!" << endl;
        return 1;
    }

    // ... file operations ...

    // Close files
    outFile.close();
    inFile.close();

    return 0;
}
```

### File Open Modes

```cpp
#include <fstream>
using namespace std;

int main() {
    // Open modes can be combined with |
    fstream file;

    // ios::in     - Read
    // ios::out    - Write
    // ios::app    - Append
    // ios::ate    - At end (position at end after open)
    // ios::trunc  - Truncate (delete existing content)
    // ios::binary - Binary mode

    // Examples:
    file.open("data.txt", ios::out);                    // Write only
    file.open("data.txt", ios::in | ios::out);          // Read and write
    file.open("data.txt", ios::out | ios::app);         // Append
    file.open("data.txt", ios::out | ios::trunc);       // Write, truncate
    file.open("data.bin", ios::in | ios::binary);       // Binary read
    file.open("data.bin", ios::out | ios::binary);      // Binary write

    return 0;
}
```

### Writing to Files

```cpp
#include <iostream>
#include <fstream>
using namespace std;

int main() {
    ofstream outFile("students.txt");

    if (!outFile) {
        cerr << "Cannot create file!" << endl;
        return 1;
    }

    // Write using << operator
    outFile << "Student Records" << endl;
    outFile << "===============" << endl;

    // Write data
    string names[] = {"Alice", "Bob", "Charlie"};
    int scores[] = {85, 92, 78};

    for (int i = 0; i < 3; i++) {
        outFile << names[i] << " " << scores[i] << endl;
    }

    // put() - Write single character
    outFile.put('\n');

    // write() - Write raw data
    const char* message = "End of file";
    outFile.write(message, strlen(message));

    outFile.close();
    cout << "File written successfully!" << endl;

    return 0;
}
```

### Reading from Files

```cpp
#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int main() {
    ifstream inFile("students.txt");

    if (!inFile) {
        cerr << "Cannot open file!" << endl;
        return 1;
    }

    // Method 1: Read word by word using >>
    string word;
    while (inFile >> word) {
        cout << word << " ";
    }
    cout << endl;

    // Reset file to beginning
    inFile.clear();
    inFile.seekg(0);

    // Method 2: Read line by line using getline
    string line;
    while (getline(inFile, line)) {
        cout << line << endl;
    }

    // Reset file to beginning
    inFile.clear();
    inFile.seekg(0);

    // Method 3: Read character by character using get()
    char ch;
    while (inFile.get(ch)) {
        cout << ch;
    }

    inFile.close();
    return 0;
}
```

---

## 3. Binary File Operations

```cpp
#include <iostream>
#include <fstream>
using namespace std;

struct Student {
    int rollNo;
    char name[50];
    float marks;
};

int main() {
    // Writing binary data
    ofstream outFile("students.dat", ios::binary);

    Student s1 = {101, "Alice", 85.5};
    Student s2 = {102, "Bob", 92.0};

    outFile.write(reinterpret_cast<char*>(&s1), sizeof(Student));
    outFile.write(reinterpret_cast<char*>(&s2), sizeof(Student));
    outFile.close();

    // Reading binary data
    ifstream inFile("students.dat", ios::binary);

    Student student;
    while (inFile.read(reinterpret_cast<char*>(&student), sizeof(Student))) {
        cout << "Roll: " << student.rollNo
             << ", Name: " << student.name
             << ", Marks: " << student.marks << endl;
    }

    inFile.close();
    return 0;
}
```

---

## 4. File Position and Seeking

```
FILE POSITION POINTERS
=======================

For ifstream: get pointer (read position)
For ofstream: put pointer (write position)
For fstream:  both get and put pointers

seekg() - Set get pointer position (reading)
seekp() - Set put pointer position (writing)
tellg() - Get current get pointer position
tellp() - Get current put pointer position

Seek directions:
- ios::beg - Beginning of file
- ios::cur - Current position
- ios::end - End of file
```

```cpp
#include <iostream>
#include <fstream>
using namespace std;

int main() {
    fstream file("data.txt", ios::in | ios::out);

    // Get current position
    streampos currentPos = file.tellg();
    cout << "Current position: " << currentPos << endl;

    // Seek to beginning
    file.seekg(0, ios::beg);

    // Seek to end
    file.seekg(0, ios::end);
    streampos fileSize = file.tellg();
    cout << "File size: " << fileSize << " bytes" << endl;

    // Seek to specific position
    file.seekg(10, ios::beg);  // 10 bytes from beginning
    file.seekg(-5, ios::cur);  // 5 bytes backward from current
    file.seekg(-10, ios::end); // 10 bytes before end

    // For writing (put pointer)
    file.seekp(0, ios::end);  // Append mode
    file << "New data";

    file.close();
    return 0;
}
```

### Random Access File Example

```cpp
#include <iostream>
#include <fstream>
using namespace std;

struct Record {
    int id;
    char name[20];
    double value;
};

class RecordFile {
private:
    fstream file;
    string filename;

public:
    RecordFile(const string& fname) : filename(fname) {}

    void create() {
        file.open(filename, ios::out | ios::binary);
        file.close();
    }

    void addRecord(const Record& rec) {
        file.open(filename, ios::out | ios::binary | ios::app);
        file.write(reinterpret_cast<const char*>(&rec), sizeof(Record));
        file.close();
    }

    Record getRecord(int index) {
        Record rec = {0, "", 0.0};
        file.open(filename, ios::in | ios::binary);
        file.seekg(index * sizeof(Record), ios::beg);
        file.read(reinterpret_cast<char*>(&rec), sizeof(Record));
        file.close();
        return rec;
    }

    void updateRecord(int index, const Record& rec) {
        file.open(filename, ios::in | ios::out | ios::binary);
        file.seekp(index * sizeof(Record), ios::beg);
        file.write(reinterpret_cast<const char*>(&rec), sizeof(Record));
        file.close();
    }

    int getRecordCount() {
        file.open(filename, ios::in | ios::binary);
        file.seekg(0, ios::end);
        int count = file.tellg() / sizeof(Record);
        file.close();
        return count;
    }
};

int main() {
    RecordFile rf("records.dat");
    rf.create();

    // Add records
    rf.addRecord({1, "Alice", 100.50});
    rf.addRecord({2, "Bob", 200.75});
    rf.addRecord({3, "Charlie", 150.25});

    // Read record at index 1
    Record r = rf.getRecord(1);
    cout << "Record 1: " << r.id << ", " << r.name << ", " << r.value << endl;

    // Update record
    rf.updateRecord(1, {2, "Bobby", 250.00});

    // Verify update
    r = rf.getRecord(1);
    cout << "Updated: " << r.id << ", " << r.name << ", " << r.value << endl;

    cout << "Total records: " << rf.getRecordCount() << endl;

    return 0;
}
```

---

## 5. String Streams

```cpp
#include <iostream>
#include <sstream>
#include <string>
using namespace std;

int main() {
    // ostringstream - Write to string
    ostringstream oss;
    oss << "Name: " << "Alice" << ", Age: " << 25;
    string output = oss.str();
    cout << output << endl;

    // istringstream - Read from string
    string input = "100 200 300 400 500";
    istringstream iss(input);

    int num;
    while (iss >> num) {
        cout << "Number: " << num << endl;
    }

    // stringstream - Both read and write
    stringstream ss;
    ss << 42;           // Write int
    int value;
    ss >> value;        // Read back
    cout << "Value: " << value << endl;

    // Parsing CSV-like data
    string csvLine = "John,25,Engineer,50000";
    stringstream csvStream(csvLine);
    string token;

    while (getline(csvStream, token, ',')) {
        cout << "Token: " << token << endl;
    }

    return 0;
}
```

### String Stream for Type Conversion

```cpp
#include <iostream>
#include <sstream>
#include <string>
using namespace std;

// Convert any type to string
template <typename T>
string toString(T value) {
    ostringstream oss;
    oss << value;
    return oss.str();
}

// Convert string to any type
template <typename T>
T fromString(const string& str) {
    T value;
    istringstream iss(str);
    iss >> value;
    return value;
}

int main() {
    // Number to string
    string s1 = toString(42);
    string s2 = toString(3.14159);
    cout << "Int as string: " << s1 << endl;
    cout << "Double as string: " << s2 << endl;

    // String to number
    int num = fromString<int>("123");
    double d = fromString<double>("3.14");
    cout << "String as int: " << num << endl;
    cout << "String as double: " << d << endl;

    return 0;
}
```

---

## 6. Stream State and Error Handling

```
STREAM STATE FLAGS
===================

goodbit - No errors (state = 0)
eofbit  - End of file reached
failbit - Logical error (format error)
badbit  - Read/write error (hardware failure)

Methods:
good()  - Returns true if no errors
eof()   - Returns true if EOF reached
fail()  - Returns true if failbit or badbit set
bad()   - Returns true if badbit set
clear() - Reset error flags
```

```cpp
#include <iostream>
#include <fstream>
using namespace std;

int main() {
    ifstream file("data.txt");

    // Check stream state
    if (file.good()) {
        cout << "File opened successfully" << endl;
    }

    string line;
    while (getline(file, line)) {
        cout << line << endl;
    }

    // Check why loop ended
    if (file.eof()) {
        cout << "End of file reached" << endl;
    }
    if (file.fail() && !file.eof()) {
        cout << "Read error occurred" << endl;
    }
    if (file.bad()) {
        cout << "Critical error!" << endl;
    }

    // Clear error flags to reuse stream
    file.clear();
    file.seekg(0);  // Go back to beginning

    // Alternative: Use stream as boolean
    ifstream file2("test.txt");
    if (!file2) {
        cerr << "Cannot open file" << endl;
    }

    return 0;
}
```

---

## 7. Overloading << and >> Operators

```cpp
#include <iostream>
#include <fstream>
using namespace std;

class Point {
private:
    double x, y;

public:
    Point(double x = 0, double y = 0) : x(x), y(y) {}

    // Overload output operator (friend function)
    friend ostream& operator<<(ostream& os, const Point& p) {
        os << "(" << p.x << ", " << p.y << ")";
        return os;
    }

    // Overload input operator (friend function)
    friend istream& operator>>(istream& is, Point& p) {
        is >> p.x >> p.y;
        return is;
    }
};

int main() {
    Point p1(3.5, 4.2);

    // Works with cout
    cout << "Point: " << p1 << endl;

    // Works with file streams
    ofstream outFile("point.txt");
    outFile << p1 << endl;
    outFile.close();

    // Read from user
    Point p2;
    cout << "Enter x and y: ";
    cin >> p2;
    cout << "You entered: " << p2 << endl;

    return 0;
}
```

---

## Quick Reference Table

| Operation | ifstream | ofstream | fstream |
|-----------|----------|----------|---------|
| Read | Yes | No | Yes |
| Write | No | Yes | Yes |
| Default mode | ios::in | ios::out | ios::in \| ios::out |
| Use >> | Yes | No | Yes |
| Use << | No | Yes | Yes |
| Use read() | Yes | No | Yes |
| Use write() | No | Yes | Yes |

---

## Exam Tips

1. **Stream Hierarchy**: Know that `ifstream` inherits from `istream`, `ofstream` from `ostream`, and `fstream` from `iostream`.

2. **File Modes**:
   - `ios::in` - Read
   - `ios::out` - Write (creates or truncates)
   - `ios::app` - Append
   - `ios::binary` - Binary mode

3. **Checking File Open**: Always check if file opened successfully using `is_open()` or the stream as boolean.

4. **Text vs Binary**:
   - Text: Use `<<`, `>>`, `getline()`
   - Binary: Use `read()`, `write()` with `reinterpret_cast`

5. **Stream Position**:
   - `seekg()` / `tellg()` for get (read) pointer
   - `seekp()` / `tellp()` for put (write) pointer

6. **String Streams**: Useful for type conversion and parsing. `stringstream` can both read and write.

7. **Error Handling**:
   - `good()` - No errors
   - `eof()` - End of file
   - `fail()` - Format or logical error
   - `bad()` - Critical error

8. **Operator Overloading**: For custom classes, overload `<<` and `>>` as friend functions returning `ostream&` or `istream&`.

9. **Manipulators**: Know common ones like `setw`, `setprecision`, `fixed`, `hex`, `endl`.

10. **Buffer Flushing**: `endl` flushes buffer; `\n` does not. Use `flush` to flush without newline.
