# UTF-8 vs UTF-16 vs UTF-32

## 1. Introduction

UTF-8, UTF-16, and UTF-32 are three character encoding formats used to represent Unicode characters as bytes.

They all support the Unicode character set, but differ in how they store characters in memory or files.

## 2. UTF-8

UTF-8 uses a variable-length encoding system. A Unicode character can occupy **1 to 4 bytes**, depending on its code point.

### UTF-8 Byte Patterns

| Number of Bytes | Binary Pattern                        |
| --------------- | ------------------------------------- |
| 1 byte          | `0xxxxxxx`                            |
| 2 bytes         | `110xxxxx 10xxxxxx`                   |
| 3 bytes         | `1110xxxx 10xxxxxx 10xxxxxx`          |
| 4 bytes         | `11110xxx 10xxxxxx 10xxxxxx 10xxxxxx` |

- ASCII characters use only 1 byte in UTF-8.
- Common English characters generally occupy 1 byte.
- Indian language characters commonly occupy 3 bytes.
- Some emojis occupy 4 bytes.

### Advantages of UTF-8

- Efficient for English text.
- Compatible with ASCII.
- Saves storage space for text containing mostly ASCII characters.
- Widely used on the internet and in web development.

## 3. UTF-16

UTF-16 uses either **2 bytes or 4 bytes** to represent a Unicode character.

- Most commonly used characters occupy 2 bytes.
- Characters outside the Basic Multilingual Plane (BMP) use 4 bytes through a surrogate pair.

UTF-16 has two byte orders:

1. **UTF-16 LE (Little Endian):** Stores the least significant byte first.
2. **UTF-16 BE (Big Endian):** Stores the most significant byte first.

### What is BOM?

BOM stands for Byte Order Mark.

It is a special marker at the beginning of a text file that can indicate the byte order of the encoding.

| Encoding  | BOM (Hexadecimal)     |
| --------- | --------------------- |
| UTF-16 LE | `FF FE`               |
| UTF-16 BE | `FE FF`               |
| UTF-8     | `EF BB BF` (optional) |

**Important:** BOM is not mandatory in UTF-16 files. UTF-16 can also specify byte order through other means.

## 4. UTF-32

UTF-32 uses a fixed-length encoding system.

- Every Unicode code point occupies exactly 4 bytes (32 bits).
- It uses more storage space compared to UTF-8 and UTF-16.
- It makes locating a code point by index straightforward, but it is generally less storage-efficient.

## 5. Comparison: UTF-8 vs UTF-16 vs UTF-32

| Feature             | UTF-8           | UTF-16                        | UTF-32                   |
| ------------------- | --------------- | ----------------------------- | ------------------------ |
| Encoding type       | Variable-length | Variable-length               | Fixed-length             |
| Minimum size        | 1 byte          | 2 bytes                       | 4 bytes                  |
| Maximum size        | 4 bytes         | 4 bytes                       | 4 bytes                  |
| ASCII compatibility | Yes             | No                            | No                       |
| Storage efficiency  | Generally good  | Depends on text               | Generally poor           |
| Common usage        | Web and files   | Some applications and systems | Specialized applications |

## 6. Practical Commands: Inspecting Encoded Files

The `xxd` command helps us inspect the hexadecimal and binary representation of file contents.

### Display hexadecimal representation

```bash
xxd filename.txt
```

### Display binary representation

```bash
xxd -b filename.txt
```

These commands help us understand how characters are represented as bytes in different encoding formats.

## 7. Important Things to Remember

1. UTF-8 uses 1–4 bytes per Unicode code point.
2. UTF-16 uses 2 or 4 bytes per Unicode code point.
3. UTF-32 always uses 4 bytes per Unicode code point.
4. UTF-8 is backward-compatible with ASCII.
5. UTF-16 LE and BE differ in byte order.
6. BOM can indicate the encoding's byte order, but it is not always required.
7. UTF-8 is generally preferred for web development and data exchange.

**Conclusion:** All three encodings support Unicode, but they differ in storage requirements and byte representation. UTF-8 is widely preferred because of its efficiency and ASCII compatibility.
