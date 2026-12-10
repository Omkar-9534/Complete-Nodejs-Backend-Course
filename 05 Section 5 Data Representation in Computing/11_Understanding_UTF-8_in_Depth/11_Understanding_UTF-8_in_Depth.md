# Understanding UTF-8 in Depth

## 1. What is UTF-8?

Computers do not directly store characters. They store data in the form of bytes (0s and 1s).

**UTF-8** is a character encoding standard that defines how Unicode characters are converted into bytes and stored in files or transmitted over networks.

In simple words:

UTF-8 is a set of rules that tells a computer how many bytes are needed to represent a particular character and what bit pattern to use.

## 2. Tools to Inspect UTF-8 Data

We can use Linux terminal commands to examine the actual bytes stored in a file.

### `xxd filename`

Displays the hexadecimal representation of file data.

Example:

```bash
xxd file.txt
```

### `xxd -g 1 filename`

Displays data grouped into individual bytes (1 byte per group).

This is particularly useful for understanding UTF-8 encoding.

```bash
xxd -g 1 file.txt
```

Example output:

```text
e0 a4 85
```

### `xxd -b filename`

Displays file data in binary format (0s and 1s).

```bash
xxd -b file.txt
```

Example:

```text
11100000
10100100
10000101
```

**Note:** You can also install the Hex Editor extension in VS Code to inspect file contents byte by byte.

## 3. When Does Encoding and Decoding Happen?

### A. Encoding (Character → Bytes)

When we save a text file:

1. The text editor takes the characters (A, अ, 😀).
2. It applies UTF-8 encoding rules.
3. The characters are converted into bytes.
4. Those bytes are stored in the file.

**Flow:**

Character → UTF-8 Encoding → Bytes → File

### B. Decoding (Bytes → Character)

When we open a text file:

1. The program reads the stored bytes.
2. It applies the appropriate character encoding rules.
3. The bytes are decoded into Unicode characters.
4. The characters are displayed on the screen.

**Flow:**

File → Bytes → UTF-8 Decoding → Characters

**Important:** If the wrong encoding is used to decode the bytes, the displayed text may become unreadable or appear as garbage characters.

## 4. Main Properties of UTF-8

### A. Variable-Length Encoding

UTF-8 uses between 1 and 4 bytes to represent a Unicode code point.

The number of bytes depends on the Unicode code point.

- 1 byte
- 2 bytes
- 3 bytes
- 4 bytes

### B. ASCII Compatibility

UTF-8 is backward-compatible with ASCII.

For example:

- A–Z
- a–z
- 0–9
- Basic English symbols

These characters use exactly the same byte values in ASCII and UTF-8.

This allows older ASCII-compatible systems to work with UTF-8 text containing basic English characters.

## 5. UTF-8 Byte Patterns

The following table shows how UTF-8 represents Unicode code points.

| Unicode Range      | Bytes | Binary Pattern                        |
| ------------------ | ----: | ------------------------------------- |
| U+0000 – U+007F    |     1 | `0xxxxxxx`                            |
| U+0080 – U+07FF    |     2 | `110xxxxx 10xxxxxx`                   |
| U+0800 – U+FFFF\*  |     3 | `1110xxxx 10xxxxxx 10xxxxxx`          |
| U+10000 – U+10FFFF |     4 | `11110xxx 10xxxxxx 10xxxxxx 10xxxxxx` |

_The three-byte range excludes UTF-16 surrogate code points (U+D800–U+DFFF), which are invalid in UTF-8._

### Understanding the Prefix Bits

Notice these binary prefixes:

- `0`
- `110`
- `1110`
- `11110`
- `10`

These prefixes help identify the number of bytes and the type of byte.

- `0xxxxxxx`: Single-byte character.
- `110xxxxx`: Beginning of a two-byte sequence.
- `1110xxxx`: Beginning of a three-byte sequence.
- `11110xxx`: Beginning of a four-byte sequence.
- `10xxxxxx`: Continuation byte.

**Important:** These prefix bits are part of the encoded byte representation. They are not additional characters; they help the decoder identify the structure of the UTF-8 sequence.

## 6. Real Example: Encoding the Hindi Character "अ"

Let's understand UTF-8 encoding using the Hindi character **अ**.

**Unicode Code Point:**

```text
U+0905
```

**UTF-8 Hexadecimal Representation:**

```text
E0 A4 85
```

**Binary Representation:**

```text
11100000 10100100 10000101
```

Why does it use 3 bytes?

Because U+0905 falls within the Unicode range U+0800–U+FFFF.

Therefore, UTF-8 uses this three-byte pattern:

```text
1110xxxx 10xxxxxx 10xxxxxx
```

## 7. UTF-8 in Node.js

Let's connect this concept with Node.js.

When we read a file using `fs.readFile()` without specifying an encoding, Node.js returns a **Buffer**.

Example:

```js
import fs from "node:fs";

fs.readFile("file.txt", (err, data) => {
  if (err) throw err;

  console.log(data);
});
```

Here:

- `data` is a Buffer.
- Buffer contains raw bytes read from the file.
- These bytes can be inspected in hexadecimal or binary format.

If we want to read the file directly as a UTF-8 string:

```js
fs.readFile("file.txt", "utf8", (err, data) => {
  if (err) throw err;

  console.log(data);
});
```

Here, Node.js decodes the file bytes using UTF-8 and returns a JavaScript string.

**Remember:**

- Without encoding → Buffer (raw bytes).
- With `"utf8"` → Decoded JavaScript string.

## 8. Final Summary

UTF-8 is a variable-length character encoding standard that represents Unicode code points using 1 to 4 bytes.

It is ASCII-compatible and allows computers to store and exchange text from different languages, including English, Hindi, and many others.

**The most important concept:**

Character → UTF-8 Encoding → Bytes

Bytes → UTF-8 Decoding → Character
