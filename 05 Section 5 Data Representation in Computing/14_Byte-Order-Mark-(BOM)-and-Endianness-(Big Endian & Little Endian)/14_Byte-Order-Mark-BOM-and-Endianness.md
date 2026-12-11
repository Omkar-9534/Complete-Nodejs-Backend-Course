# Byte Order Mark (BOM) and Endianness

## 1. What is Endianness?

**Endianness** refers to the order in which bytes of a multi-byte value are stored in memory.

There are two types of endianness:

- Little Endian
- Big Endian

### 1.1 Little Endian (LE)

In Little Endian:

- Least Significant Byte (LSB) is stored first.
- Most Significant Byte (MSB) is stored last.
- The lowest memory address contains the least significant byte.

**Example:**

Consider the hexadecimal number:

`0x12345678`

Memory representation:

| Memory Address | Stored Byte |
| -------------- | ----------- |
| 1000           | `78`        |
| 1001           | `56`        |
| 1002           | `34`        |
| 1003           | `12`        |

Therefore, the byte order is:

`78 56 34 12`

Little Endian is commonly used by modern Intel and AMD x86/x64 processors.

### 1.2 Big Endian (BE)

In Big Endian:

- Most Significant Byte (MSB) is stored first.
- Least Significant Byte (LSB) is stored last.
- The lowest memory address contains the most significant byte.

**Example:**

Consider the same hexadecimal number:

`0x12345678`

Memory representation:

| Memory Address | Stored Byte |
| -------------- | ----------- |
| 1000           | `12`        |
| 1001           | `34`        |
| 1002           | `56`        |
| 1003           | `78`        |

Therefore, the byte order is:

`12 34 56 78`

Big Endian is also known as **Network Byte Order**, because many network protocols use it.

---

## 2. Little Endian vs Big Endian

| Aspect                | Little Endian          | Big Endian            |
| --------------------- | ---------------------- | --------------------- |
| First byte            | Least Significant Byte | Most Significant Byte |
| Lowest memory address | LSB                    | MSB                   |
| Example               | `78 56 34 12`          | `12 34 56 78`         |
| Common usage          | x86/x64 systems        | Network byte order    |

**Important:** Endianness changes the order of bytes, not the order of bits inside each byte.

---

## 3. Why Does Endianness Matter?

Different systems may use different byte orders.

When data is transferred between systems, both sides must agree on how multi-byte values are represented.

Otherwise, the receiving system might interpret the bytes incorrectly.

For example:

- Sender stores: `12 34 56 78` (Big Endian).
- Receiver interprets the bytes as Little Endian.
- Receiver may interpret the value as `0x78563412`.

To prevent this problem, communication protocols define the expected byte order.

**Network Byte Order = Big Endian.**

---

## 4. What is BOM (Byte Order Mark)?

**BOM (Byte Order Mark)** is a special Unicode character represented by code point `U+FEFF`.

When placed at the beginning of a text file, its encoded byte sequence can indicate the text encoding and, for UTF-16 and UTF-32, the byte order.

BOM is mainly useful for identifying the encoding of a text file.

### BOM Values

| Encoding  | BOM (Hexadecimal) | Meaning                  |
| --------- | ----------------- | ------------------------ |
| UTF-8     | `EF BB BF`        | Optional UTF-8 signature |
| UTF-16 LE | `FF FE`           | Little Endian            |
| UTF-16 BE | `FE FF`           | Big Endian               |
| UTF-32 LE | `FF FE 00 00`     | Little Endian            |
| UTF-32 BE | `00 00 FE FF`     | Big Endian               |

These byte sequences are placed at the beginning of a file when a BOM is used.

**Important:**

- UTF-8 does not have an endianness problem because it is byte-oriented.
- UTF-8 BOM is optional and is not required to identify UTF-8.
- UTF-16 and UTF-32 BOMs can identify byte order.
- BOM is not mandatory in every UTF-16 or UTF-32 file; byte order can also be specified by the surrounding format or convention.

---

## 5. How UTF-8 BOM Works

UTF-8 uses variable-length encoding.

Its BOM is represented by three bytes:

`EF BB BF`

Binary representation:

```text
11101111 10111011 10111111
```

Some text editors include this sequence at the beginning of UTF-8 files.

However, UTF-8 does not require BOM because it does not have Little Endian or Big Endian variations.

---

## 6. UTF-8 Byte Patterns

UTF-8 uses different numbers of bytes to represent Unicode code points.

### 1-byte character

```text
0xxxxxxx
```

### 2-byte character

```text
110xxxxx 10xxxxxx
```

### 3-byte character

```text
1110xxxx 10xxxxxx 10xxxxxx
```

Example: The BOM character U+FEFF is encoded as:

```text
11101111 10111011 10111111
```

### 4-byte character

```text
11110xxx 10xxxxxx 10xxxxxx 10xxxxxx
```

These patterns help identify how many bytes are used to represent a character in UTF-8.

---

## 7. Endianness in Node.js

Node.js provides the `os` module to check the native endianness of the operating system's underlying CPU architecture.

### Check System Endianness

```javascript
import os from "node:os";

console.log(os.endianness());
```

Possible outputs:

```text
LE
```

or

```text
BE
```

- `LE` = Little Endian
- `BE` = Big Endian

**Note:** This reports the native endianness of the underlying system. It does not mean Node.js can only work with that byte order.

### Working with Both Byte Orders in Node.js

Node.js Buffer supports explicit Little Endian and Big Endian operations.

```javascript
const buffer = Buffer.alloc(4);

buffer.writeUInt32LE(0x12345678, 0);
console.log(buffer.toString("hex"));

// Output: 78563412

buffer.writeUInt32BE(0x12345678, 0);
console.log(buffer.toString("hex"));

// Output: 12345678
```

- `writeUInt32LE()` writes a 32-bit unsigned integer in Little Endian.
- `writeUInt32BE()` writes a 32-bit unsigned integer in Big Endian.

---

## 8. Commands to Check Endianness

### Linux / Bash

```bash
lscpu
```

Look for:

```text
Byte Order: Little Endian
```

### Windows PowerShell

```powershell
[BitConverter]::IsLittleEndian
```

Possible output:

```text
True
```

- `True` = Little Endian
- `False` = Big Endian

---

## 9. Origin of the Term Endian

The terms Little Endian and Big Endian come from Jonathan Swift's book **Gulliver's Travels**.

In the story, two groups disagree about which end of a boiled egg should be broken first.

This humorous disagreement inspired the names Little Endian and Big Endian.

---

## Key Takeaways

1. Endianness defines the order of bytes in multi-byte values.
2. Little Endian stores the LSB first.
3. Big Endian stores the MSB first.
4. Network Byte Order generally refers to Big Endian.
5. BOM stands for Byte Order Mark and represents Unicode code point `U+FEFF`.
6. UTF-8 BOM is `EF BB BF` and is optional.
7. UTF-16 and UTF-32 BOMs can identify byte order.
8. Node.js provides `os.endianness()` to check native system endianness.
9. Node.js Buffer supports both Little Endian and Big Endian operations.
