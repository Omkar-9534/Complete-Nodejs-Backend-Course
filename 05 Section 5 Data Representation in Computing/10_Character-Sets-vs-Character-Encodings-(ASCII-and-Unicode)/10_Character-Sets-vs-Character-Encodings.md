# Character Sets vs Character Encodings (ASCII and Unicode)

## 1. Character Set

A **Character Set** is a collection of characters along with a unique code assigned to each character.

It defines which characters are available, such as:

- English letters (A–Z, a–z)
- Digits (0–9)
- Special symbols (@, #, $, etc.)
- Characters from different languages
- Emojis

### Popular Character Sets

**ASCII (American Standard Code for Information Interchange)**

- Contains 128 characters.
- Uses 7 bits to represent each character.
- \(2^7 = 128\) possible combinations.
- Includes English letters, digits, punctuation, and control characters.

**Unicode**

- A universal character standard.
- Supports characters from almost all writing systems.
- Includes letters, numbers, symbols, emojis, etc.
- Has code points ranging from `U+0000` to `U+10FFFF`.

## 2. Character Encoding

**Character Encoding** defines how characters (or their assigned code points) are converted into bytes (binary data) so computers can store and transmit them.

In simple words:

Character Set defines **which characters exist and their code points**, whereas Character Encoding defines **how those code points are represented as bytes**.

### Popular Character Encodings

**ASCII Encoding**

- Uses 7 bits per character.
- Represents the 128 ASCII characters.
- ASCII values can be stored in one byte, with the most significant bit set to 0.

**UTF-8 (Unicode Transformation Format - 8-bit)**

- A variable-length encoding.
- Uses 1 to 4 bytes per Unicode code point.
- Backward-compatible with ASCII.
- The first 128 Unicode code points have the same byte values as ASCII.
- Widely used in web development, HTML, and modern applications.

## 3. Character Set vs Character Encoding

| Character Set                                               | Character Encoding                                   |
| ----------------------------------------------------------- | ---------------------------------------------------- |
| Defines the collection of characters and their code points. | Defines how code points are converted into bytes.    |
| Example: ASCII, Unicode.                                    | Example: ASCII encoding, UTF-8, UTF-16.              |
| Focuses on which characters are available.                  | Focuses on how characters are stored or transmitted. |

## 4. Simple Example

Consider the character `A`.

- Unicode assigns `A` the code point `U+0041`.
- UTF-8 converts this code point into the byte `01000001`.
- This byte is the same as ASCII encoding for `A`.

```js
const text = "A";

console.log(text.charCodeAt(0));
// Output: 65

console.log(text.codePointAt(0).toString(16));
// Output: 41
```

Here:

- `charCodeAt(0)` returns the UTF-16 code unit (65).
- `codePointAt(0)` returns the Unicode code point (65 in decimal).
- `toString(16)` converts the number into hexadecimal (`41`).

## 5. Key Takeaways

- A Character Set defines characters and their assigned code points.
- Character Encoding defines how those code points are represented as bytes.
- ASCII supports 128 characters.
- Unicode supports characters from almost all writing systems.
- UTF-8 is a variable-length Unicode encoding that uses 1–4 bytes.
- UTF-8 is backward-compatible with ASCII.
