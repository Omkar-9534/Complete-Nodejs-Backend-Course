# Buffer in Node.js

## 1. What is a Buffer?

- A **Buffer** is a global class in Node.js used to handle binary data (raw bytes).
- Buffer extends `Uint8Array`, so it behaves like a typed array of bytes.
- It provides additional methods for handling binary data and converting bytes into text.

```js
const buf = Buffer.from("Hi");

console.log(buf instanceof Uint8Array); // true
console.log(buf.toString()); // Hi
console.log(new Uint8Array([72, 105]).toString()); // 72,105
```

**Important:**

- Buffer is available globally in Node.js.
- Browsers do not provide Node.js Buffer by default.
- In browsers, we use `Uint8Array`, `TextEncoder`, and `TextDecoder`.
- Avoid the deprecated `new Buffer()` constructor. Use `Buffer.from()` or `Buffer.alloc()` instead.

## 2. Ways to Create a Buffer

### A. Buffer.alloc(size)

- Creates a new Buffer of the specified size.
- Allocates memory and initializes all bytes to `0`.
- It is a safe way to create a Buffer.

```js
const buffer = Buffer.alloc(4);

console.log(buffer);
// <Buffer 00 00 00 00>

console.log(buffer.length); // 4 bytes
```

### B. Buffer.from()

Creates a Buffer from an existing string, array, Buffer, Uint8Array, or ArrayBuffer.

**Example 1: From a string**

```js
const buffer = Buffer.from("Omkar");

console.log(buffer);
console.log(buffer.toString()); // Omkar
```

**Example 2: From an array**

```js
const buffer = Buffer.from([72, 105]);

console.log(buffer); // <Buffer 48 69>
console.log(buffer.toString()); // Hi
```

**Example 3: From an ArrayBuffer**

```js
const arrayBuffer = new ArrayBuffer(4);

const buffer = Buffer.from(arrayBuffer);

console.log(buffer); // <Buffer 00 00 00 00>
```

## 3. Why Does Buffer Print Hexadecimal Values?

When we print a Buffer, Node.js displays its bytes in hexadecimal format.

```js
const buf = Buffer.from("Hi");

console.log(buf); // <Buffer 48 69>
```

Explanation:

| Character | Decimal | Hexadecimal |
| --------- | ------: | ----------- |
| H         |      72 | 48          |
| i         |     105 | 69          |

- Each hexadecimal pair represents one byte (8 bits).
- Hexadecimal values range from `00` to `ff`.
- This representation makes binary data easier to inspect.

## 4. Buffer.toString()

Unlike a normal `Uint8Array`, Buffer provides a `.toString()` method that decodes bytes into text.

```js
const buf = Buffer.from("Hi");

console.log(buf.toString()); // Hi

const uint8 = new Uint8Array([72, 105]);

console.log(uint8.toString()); // 72,105
```

**Important difference:**

- `Buffer.toString()` converts bytes into text using UTF-8 by default.
- `Uint8Array.toString()` converts its elements into a comma-separated string of numbers.

We don't need `TextDecoder` when using Buffer for normal UTF-8 decoding.

## 5. Does Buffer.from() Share Memory or Copy Data?

This is an important concept when working with binary data.

### A. Buffer.from(arrayBuffer) – Shares Memory

- Creates a Buffer view over the same underlying ArrayBuffer.
- Changes made through the Buffer also affect the original ArrayBuffer.

```js
const ab = new ArrayBuffer(2);

const shared = Buffer.from(ab);

shared[0] = 0x41;

console.log(new Uint8Array(ab)); // [65, 0]
```

### B. Buffer.from(existingBuffer) – Copies Data

- Creates an independent copy of the existing Buffer.
- Changes in the new Buffer do not affect the original Buffer.

```js
const original = Buffer.from("Hi");

const copy = Buffer.from(original);

copy[0] = 0x42;

console.log(original.toString()); // Hi
console.log(copy.toString()); // Bi
```

### C. Buffer.from(Uint8Array) – Copies Data

```js
const uint8 = new Uint8Array([65, 66]);

const buffer = Buffer.from(uint8);

buffer[0] = 67;

console.log(uint8); // [65, 66]
console.log(buffer); // <Buffer 43 42>
```

**Remember:**

| Method                     | Behaviour            |
| -------------------------- | -------------------- |
| `Buffer.from(arrayBuffer)` | Shares memory        |
| `Buffer.from(buffer)`      | Copies data          |
| `Buffer.from(uint8Array)`  | Copies data          |
| `Buffer.from("text")`      | Creates a new Buffer |

## 6. Reading Files Using Buffer

When we read a file without specifying an encoding, Node.js returns a Buffer containing the raw bytes.

```js
import fs from "node:fs";

const data = fs.readFileSync("note.txt");

console.log(data); // Buffer containing file bytes
console.log(data.toString()); // Buy milk
```

We can also directly specify UTF-8 encoding:

```js
const data = fs.readFileSync("note.txt", "utf8");

console.log(data); // Buy milk
```

**Difference:**

- Without encoding: Returns a Buffer.
- With `"utf8"`: Returns a JavaScript string.

The `length` property of a Buffer represents the number of bytes, not necessarily the number of characters.

## 7. Important Mistakes to Avoid

1. Do not use `Buffer` directly in browser JavaScript without a suitable polyfill.
2. Do not assume `Buffer.from(existingBuffer)` shares memory. It creates a copy.
3. Do not confuse `Buffer.toString()` with `Uint8Array.toString()`.
4. Avoid `new Buffer()`. Use `Buffer.from()` or `Buffer.alloc()`.

## 8. Quick Revision

- Buffer is a Node.js class that extends `Uint8Array`.
- It is used to handle binary data in Node.js.
- `Buffer.alloc(size)` creates a zero-filled Buffer.
- `Buffer.from()` creates a Buffer from existing data.
- Buffer output is displayed in hexadecimal format.
- `Buffer.toString()` decodes bytes into UTF-8 text by default.
- `Buffer.from(arrayBuffer)` shares the underlying memory.
- `Buffer.from(buffer)` and `Buffer.from(uint8Array)` copy the bytes.
- Reading a file without an encoding returns a Buffer.

## 9. Practice

Write a function `inspectBuffer(text)` that:

1. Creates a Buffer from the given text.
2. Checks whether the Buffer is an instance of `Uint8Array`.
3. Converts the Buffer into hexadecimal using `buf.toString("hex")`.
4. Decodes the Buffer into text using `buf.toString()`.

Expected return format:

```js
{
  isUint8Array: true,
  hexPreview: "4f6d6b6172",
  decoded: "Omkar"
}
```
