# Buffer Methods and Properties in Node.js

## 1. Introduction

Buffers in Node.js provide built-in methods and properties to handle binary data.

A Buffer is a subclass of `Uint8Array` and represents a sequence of bytes.

We use Buffer methods to:

- Create and modify binary data.
- Convert text into bytes and bytes into text.
- Read and write numbers.
- Copy and compare binary data.
- Search and combine Buffers.

---

## 2. Important Buffer Methods

### 2.1 Buffer.from()

Creates a new Buffer from strings, arrays, ArrayBuffers, or another Buffer.

```js
import { Buffer } from "node:buffer";

const buf = Buffer.from("Hello World!");

console.log(buf.toString()); // Hello World!
```

**Important:** When creating a Buffer from another Buffer, the data is copied.

```js
const original = Buffer.from("Hello");
const copy = Buffer.from(original);

copy[0] = 0x59; // Y

console.log(original.toString()); // Hello
console.log(copy.toString()); // Yello
```

### 2.2 Buffer.write()

Writes a string into an existing Buffer.

It returns the number of bytes written.

```js
const buf = Buffer.alloc(8);

buf.write("abc");

console.log(buf.toString()); // abc
```

We can also specify the offset and encoding.

```js
const buf = Buffer.alloc(8);

buf.write("Hello");
buf.write("Y", 0);

console.log(buf.toString()); // Yello
```

**Important points:**

- Writing starts at the specified byte offset.
- Existing bytes can be overwritten.
- Writing stops when the Buffer is full.
- The return value represents bytes written, not characters.

### 2.3 Buffer.toString()

Converts Buffer bytes into a string.

```js
const buf = Buffer.from("Hello");

console.log(buf.toString()); // Hello
console.log(buf.toString("hex")); // 48656c6c6f
console.log(buf.toString("base64")); // SGVsbG8=
```

We can also specify start and end byte positions.

```js
const buf = Buffer.from("héllo");

console.log(buf.toString("utf8", 0, 3)); // hé
```

**Important:** The start and end positions are byte offsets, not character positions.

### 2.4 Buffer.toJSON()

Converts Buffer data into a JSON-compatible object.

```js
const buf = Buffer.from("abc");

console.log(buf.toJSON());
```

Output:

```js
{
  type: 'Buffer',
  data: [97, 98, 99]
}
```

Also:

```js
console.log(JSON.stringify(Buffer.from("hi")));

// {"type":"Buffer","data":[104,105]}
```

### 2.5 Buffer.subarray(start, end)

Returns a portion of the original Buffer without copying its memory.

```js
const buf = Buffer.from("Hello");

const part = buf.subarray(1, 4);

console.log(part.toString()); // ell
```

**Important:** `subarray()` shares memory with the original Buffer.

```js
const a = Buffer.from("abcd");

const part = a.subarray(1, 3);

part[0] = 0x58; // X

console.log(a.toString()); // aXcd
```

Modifying the subarray also modifies the original Buffer.

### 2.6 Buffer.copy()

Copies bytes from one Buffer into another existing Buffer.

Syntax:

```js
source.copy(target, targetStart, sourceStart, sourceEnd);
```

Example:

```js
const buf = Buffer.from("abc");
const target = Buffer.alloc(8);

buf.copy(target, 0, 0, 1);

console.log(target.toString()); // a
```

Unlike `subarray()`, `copy()` creates an independent copy of the selected bytes in the target Buffer.

### 2.7 Buffer.includes()

Checks whether a Buffer contains a particular value or byte sequence.

Returns `true` or `false`.

```js
const buf = Buffer.from("Hello World");

console.log(buf.includes("Hello")); // true
console.log(buf.includes("xyz")); // false
```

### 2.8 Buffer.indexOf()

Returns the position of the first occurrence of a value.

Returns `-1` if the value is not found.

```js
const buf = Buffer.from("Hello");

console.log(buf.indexOf("l")); // 2
console.log(buf.indexOf("x")); // -1
```

### 2.9 Buffer.fill()

Fills the entire Buffer or a specified portion with a given value.

```js
const buf = Buffer.alloc(8);

buf.fill(0x41);

console.log(buf.toString()); // AAAAAAAA
```

`0x41` represents the ASCII character `A`.

### 2.10 Buffer.concat()

Combines multiple Buffers into one new Buffer.

```js
const buf1 = Buffer.from("Hello ");
const buf2 = Buffer.from("Omkar");

const joined = Buffer.concat([buf1, buf2]);

console.log(joined.toString()); // Hello Omkar
```

**Important:** Use `Buffer.concat()` instead of joining Buffers with the `+` operator.

### 2.11 Buffer.equals()

Checks whether two Buffers contain exactly the same bytes.

```js
const a = Buffer.from("Hello");
const b = Buffer.from("Hello");

console.log(a.equals(b)); // true
console.log(a === b); // false
```

**Why?**

- `equals()` compares byte contents.
- `===` compares object identity.

For secret tokens or signatures, use `crypto.timingSafeEqual()` instead of `equals()` when timing-safe comparison is required.

### 2.12 Buffer.compare()

Compares two Buffers lexicographically.

Returns:

- `-1` if the first Buffer comes before the second.
- `0` if both contain identical bytes.
- `1` if the first Buffer comes after the second.

```js
const a = Buffer.from("abc");
const b = Buffer.from("xyz");

console.log(Buffer.compare(a, b)); // -1
```

### 2.13 Buffer.at()

Returns the byte value at the specified index.

Negative indexes count from the end.

```js
const buf = Buffer.from("ABC");

console.log(buf.at(0)); // 65
console.log(buf.at(-1)); // 67
```

### 2.14 Buffer.readInt8() and Buffer.writeInt8()

Used to read and write 8-bit signed integers.

```js
const buf = Buffer.alloc(1);

buf.writeInt8(-10, 0);

console.log(buf.readInt8(0)); // -10
```

The valid signed 8-bit range is -128 to 127.

For invalid values or offsets, these methods throw an `ERR_OUT_OF_RANGE` error.

---

## 3. Important Buffer Properties

Consider:

```js
const buf = Buffer.from("Hello");
```

| Property         | Description                                         |
| ---------------- | --------------------------------------------------- |
| `buf.buffer`     | Returns the underlying ArrayBuffer.                 |
| `buf.byteLength` | Number of bytes in the Buffer.                      |
| `buf.byteOffset` | Offset of the Buffer in its underlying ArrayBuffer. |
| `buf.length`     | Total number of bytes in the Buffer.                |

**Important:** `buf.length` and `buf.byteLength` are always equal for a Buffer.

Example:

```js
console.log(buf.length); // 5
console.log(buf.byteLength); // 5
```

---

## 4. Buffer Length vs String Length

JavaScript strings count UTF-16 code units, whereas Buffer length counts bytes.

Example:

```js
console.log("₹100".length); // 4
console.log(Buffer.from("₹100").length); // 6

console.log(Buffer.byteLength("héllo")); // 6
```

Why?

- `₹` takes 3 bytes in UTF-8.
- `1`, `0`, and `0` take 1 byte each.
- Therefore, `₹100` occupies 6 bytes.

**Remember:**

- `string.length` counts UTF-16 code units.
- `Buffer.byteLength(string)` counts bytes when encoded.
- `buf.length` counts bytes already stored in the Buffer.

Use `Buffer.byteLength()` when calculating HTTP Content-Length headers, upload quotas, and byte limits.

---

## 5. Converting Between Text, Hex and Buffers

Buffers support different encodings.

```js
const buf = Buffer.from("Hi");

console.log(buf.toString("hex")); // 4869

const converted = Buffer.from("4869", "hex");

console.log(converted.toString()); // Hi
```

Common supported encodings:

- utf8 (default)
- utf16le (alias: ucs2)
- latin1
- ascii
- hex
- base64
- base64url

**Important:** `utf32` and `utf16be` are not supported Buffer encodings and will throw `ERR_UNKNOWN_ENCODING`.

For big-endian UTF-16 decoding, we can use:

```js
new TextDecoder("utf-16be").decode(buf);
```

---

## 6. Reading and Writing Multi-Byte Numbers

Node.js provides methods to read and write numbers with specific byte orders.

Example:

```js
const n = Buffer.alloc(4);

n.writeInt16LE(-2, 0);
n.writeUInt16BE(0x1234, 2);

console.log(n.readInt16LE(0)); // -2
console.log(n.readUInt16LE(0)); // 65534

console.log(n.readUInt16BE(2).toString(16)); // 1234
```

Method names tell us:

- Int / UInt: Signed or unsigned.
- 8 / 16 / 32: Bit width.
- LE: Little Endian.
- BE: Big Endian.

**Important difference:**

```js
const buf = Buffer.alloc(1);

buf[0] = 256; // Wraps to 0

buf.writeUInt8(256, 0); // Throws ERR_OUT_OF_RANGE
```

Index assignment can wrap values, while Buffer write methods validate the permitted range.

---

## 7. The Same Bytes Can Have Different Meanings

A Buffer stores raw bytes. How we interpret those bytes depends on the encoding or reading method.

```js
const bytes = Buffer.from([0x48, 0x69, 0x21, 0x0a]);

console.log(JSON.stringify(bytes.toString("utf8")));
// "Hi!\n"

console.log(bytes.readUInt32BE(0)); // 1214849290
console.log(bytes.readUInt32LE(0)); // 169961800

console.log(bytes.readFloatBE(0)); // 238724.15625
```

The same four bytes can represent:

- Text.
- An unsigned integer.
- A floating-point number.

**Key concept:** Disk and network storage contain raw bytes. The format or encoding determines their meaning.

---

## 8. Important Difference: subarray() vs Buffer.from()

| Method             | Behaviour                                    |
| ------------------ | -------------------------------------------- |
| `buf.subarray()`   | Returns a view sharing the original memory.  |
| `Buffer.from(buf)` | Creates an independent copy.                 |
| `buf.copy(target)` | Copies bytes into an existing target Buffer. |

**Remember:** `Buffer.prototype.slice()` also shares memory like `subarray()` and has been deprecated since Node.js 17.5. Prefer `subarray()` for views and `Buffer.from()` for independent copies.

---

## 9. Common Mistakes to Avoid

1. Using `===` to compare Buffer contents instead of `equals()`.
2. Assuming `subarray()` creates an independent copy.
3. Using `slice()` expecting it to behave like `Array.prototype.slice()`.
4. Confusing string length with Buffer byte length.
5. Assuming `toString()` start and end arguments represent character positions.
6. Ignoring endianness when reading multi-byte numbers.
7. Using `+` to join Buffers instead of `Buffer.concat()`.

---

## 10. Practice: Patch a Copy Without Mutating the Original

**Task:** Write a function `patchCopy(buf, offset, text)` that:

1. Creates a copy using `Buffer.from(buf)`.
2. Writes the given text into the copy at the specified offset.
3. Returns the original string, patched string, and whether both Buffers contain the same bytes.

```js
function patchCopy(buf, offset, text) {
  const copy = Buffer.from(buf);

  copy.write(text, offset);

  return {
    original: buf.toString(),
    patched: copy.toString(),
    sameBytes: buf.equals(copy),
  };
}

const original = Buffer.from("Hello World");

console.log(patchCopy(original, 6, "Omkar"));
```

Expected output:

```js
{
  original: 'Hello World',
  patched: 'Hello Omkar',
  sameBytes: false
}
```

The original Buffer remains unchanged because we modified its independent copy.

---

## 11. Final Recap

- `Buffer.from()` creates a Buffer from different types of data.
- `write()` writes text into an existing Buffer.
- `toString()` converts Buffer bytes into text.
- `toJSON()` converts Buffer data into a JSON-compatible object.
- `subarray()` shares memory with the original Buffer.
- `copy()` copies bytes into another Buffer.
- `includes()` and `indexOf()` search for data.
- `fill()` fills a Buffer with a specified value.
- `concat()` combines multiple Buffers.
- `equals()` compares Buffer contents.
- `compare()` compares Buffers lexicographically.
- `at()` accesses a byte using positive or negative indexes.
- `readInt8()` and `writeInt8()` handle signed 8-bit integers.
- `length` and `byteLength` count bytes.
- The same bytes can represent different values depending on how we interpret them.

**Final Thought:**

A Buffer is not just text. It is raw binary data. Understanding its methods and properties helps us work confidently with files, networks, APIs, and other binary data in Node.js.
