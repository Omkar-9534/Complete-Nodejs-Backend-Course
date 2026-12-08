# Section 5: Data Representation in Computing

## Lecture 1: Introduction to Data Representation in Computing

### 1. What is Data Representation?

**Data Representation** is the process of representing and storing data in a format that a computer can understand, process, and manipulate.

A computer stores and processes data internally using only two binary digits:

- `0` – Zero
- `1` – One

These two digits are called **Binary Digits (Bits)**.

### 2. How Does a Computer Store Data?

Computers use electronic circuits to represent binary values.

- `0` generally represents OFF or a low electrical state.
- `1` generally represents ON or a high electrical state.

Using combinations of 0s and 1s, computers can represent different types of data, such as:

- Numbers
- Text and characters
- Images
- Audio
- Videos
- Programs and instructions

**Example:**

```text
01001000 01101001
```

This binary sequence represents the text `Hi` using ASCII encoding.

### 3. What is a Bit and a Byte?

**Bit (Binary Digit):**

- The smallest unit of digital data.
- It can have only two possible values: `0` or `1`.

**Byte:**

- A group of 8 bits.
- Commonly used as a basic unit for measuring computer storage.

Example:

```text
1 Bit  = 0 or 1
1 Byte = 8 Bits

Example of 1 Byte:
01001000
```

### 4. Number Systems Used in Computing

A number system is a method of representing numbers using a specific set of digits.

In computing, we commonly study these four number systems:

| Number System | Base | Digits Used |
| ------------- | ---: | ----------- |
| Binary        |    2 | 0, 1        |
| Octal         |    8 | 0–7         |
| Decimal       |   10 | 0–9         |
| Hexadecimal   |   16 | 0–9, A–F    |

#### A. Binary Number System (Base 2)

- Uses only two digits: `0` and `1`.
- It is the fundamental number system used internally by computers.

Example:

```text
1010
```

#### B. Octal Number System (Base 8)

- Uses eight digits: `0` to `7`.
- Provides a shorter representation of binary numbers.
- Each octal digit represents exactly 3 binary bits.

Example:

```text
Octal:  12
Binary: 001 010
```

#### C. Decimal Number System (Base 10)

- Uses ten digits: `0` to `9`.
- It is the number system we commonly use in everyday life.

Example:

```text
125
```

#### D. Hexadecimal Number System (Base 16)

- Uses sixteen symbols: `0` to `9` and `A` to `F`.
- Letters represent values from 10 to 15.
- Commonly used in programming, memory addresses, and color codes.
- Each hexadecimal digit represents exactly 4 binary bits.

Example:

```text
Hexadecimal: A
Binary:      1010
```

### 5. Why Do We Need Different Number Systems?

Computers internally work with binary numbers, but long binary sequences are difficult for humans to read and understand.

Therefore, other number systems help us represent binary data more conveniently.

For example:

```text
Binary:      11111111
Octal:       377
Decimal:     255
Hexadecimal: FF
```

All four representations represent the same numerical value.

### 6. Key Takeaways

1. Data Representation explains how computers represent and store data.
2. Computers internally use binary digits (0 and 1).
3. A bit is the smallest unit of digital data.
4. A byte consists of 8 bits.
5. Binary, Octal, Decimal, and Hexadecimal are important number systems in computing.
6. Different number systems provide different ways to represent the same value.

---

**Lecture 1 Completed: Introduction to Data Representation in Computing**

**Next:** Lecture 2 – Number Systems and their representations (as per course syllabus).
