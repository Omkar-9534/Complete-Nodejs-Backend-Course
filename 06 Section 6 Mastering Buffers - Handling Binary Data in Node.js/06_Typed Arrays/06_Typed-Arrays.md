# Typed Arrays in JavaScript

## 1. What Are Typed Arrays?

A **Typed Array** is a fixed-length, array-like view over an `ArrayBuffer`, where each element stores a specific numeric data type and size.

Unlike `DataView`, which provides low-level control over different data types and byte offsets, Typed Arrays provide convenient and efficient access to uniform data.

```js
const u8 = new Uint8Array(4);
const u16 = new Uint16Array(4);

console.log(u8.length, u8.byteLength); // 4 4
console.log(u16.length, u16.byteLength); // 4 8

console.log(Array.isArray(u8)); // false
```

**Remember:**

- `.length` → Number of elements.
- `.byteLength` → Total memory occupied in bytes.
- `Uint8Array` → 1 byte per element.
- `Uint16Array` → 2 bytes per element.

## 2. Types of Typed Arrays

| Category          | Typed Arrays                         | Bytes / Element |
| ----------------- | ------------------------------------ | --------------- |
| Signed Integers   | Int8Array, Int16Array, Int32Array    | 1, 2, 4         |
| Unsigned Integers | Uint8Array, Uint16Array, Uint32Array | 1, 2, 4         |
| Clamped Integers  | Uint8ClampedArray                    | 1               |
| Floating Point    | Float32Array, Float64Array           | 4, 8            |
| Big Integers      | BigInt64Array, BigUint64Array        | 8               |

# Typed Arrays

## What are Typed Arrays?

Typed Arrays are special array-like objects used to read and write binary data in specific formats.

- They are built on top of `ArrayBuffer`.
- They provide a convenient way to work with binary data.
- Each Typed Array handles a specific data type and element size.

## Categories of Typed Arrays

### 1. Signed Integer Arrays

Used to store signed integer values (positive and negative).

- `Int8Array`
- `Int16Array`
- `Int32Array`
- `BigInt64Array`

### 2. Unsigned Integer Arrays

Used to store non-negative integer values.

- `Uint8Array`
- `Uint8ClampedArray`
- `Uint16Array`
- `Uint32Array`
- `BigUint64Array`

### 3. Floating-Point Arrays

Used to store decimal (floating-point) numbers.

- `Float32Array`
- `Float64Array`

## Important Note

Each Typed Array has a specific element size:

| Typed Array                    |    Size |
| ------------------------------ | ------: |
| Int8Array / Uint8Array         |  1 byte |
| Int16Array / Uint16Array       | 2 bytes |
| Int32Array / Uint32Array       | 4 bytes |
| BigInt64Array / BigUint64Array | 8 bytes |
| Float32Array                   | 4 bytes |
| Float64Array                   | 8 bytes |

**Remember:** Typed Arrays provide different views of binary data stored in an underlying `ArrayBuffer`.

## 3. How Do Typed Arrays Share Memory?

Multiple Typed Arrays can access the same `ArrayBuffer` through different views.

```js
const shared = new ArrayBuffer(4);

const u16 = new Uint16Array(shared);
const u8 = new Uint8Array(shared);

u16[0] = 0x1234;

console.log([...u8]); // [52, 18, 0, 0]
```

Both views share the same memory, so changes made through one view are immediately visible through the other.

**Important:**

- Passing an existing `ArrayBuffer` creates a view over its memory.
- Passing a number or an array creates a new Typed Array with its own buffer.
- `.buffer` accesses the underlying ArrayBuffer.

Typed Arrays use the platform's native byte order (usually little-endian on modern computers).

## 4. slice() vs subarray()

Both methods return parts of a Typed Array, but they behave differently.

```js
const a = new Uint8Array([1, 2, 3, 4]);

const copied = a.slice(0, 2);
const view = a.subarray(2);

copied[0] = 9;
view[0] = 9;

console.log([...a]); // [1, 2, 9, 4]
```

| Method       | Behaviour                                   |
| ------------ | ------------------------------------------- |
| `slice()`    | Creates an independent copy.                |
| `subarray()` | Creates a view sharing the original memory. |

**Remember:** `slice()` copies; `subarray()` shares memory.

Typed Arrays also support methods like `map()`, `filter()`, `forEach()`, `indexOf()` and `fill()`.

However, they do not support resizing methods like `push()` and `pop()`.

To convert byte values into text, use `TextDecoder` instead of `toString()`.

```js
const bytes = new Uint8Array([97, 98, 99]);

console.log(bytes.toString()); // "97,98,99"

console.log(new TextDecoder().decode(bytes)); // "abc"
```

## 5. What Happens When a Number Does Not Fit?

Regular integer Typed Arrays wrap values to fit their specified bit range.

`Uint8Array` example:

```js
const a = new Uint8Array([255, 256, -1, 1.9]);

console.log([...a]); // [255, 0, 255, 1]
```

`Uint8ClampedArray` example:

```js
const a = new Uint8ClampedArray([255, 256, -1, 1.5]);

console.log([...a]); // [255, 255, 0, 2]
```

**Difference:**

- `Uint8Array` → Wraps values into the 0–255 range and truncates decimals.
- `Uint8ClampedArray` → Clamps values between 0 and 255 and rounds decimals to the nearest integer (ties to even).

`Uint8ClampedArray` is commonly used for image pixel data.

## 6. Typed Arrays vs DataView

| Typed Arrays                     | DataView                                                 |
| -------------------------------- | -------------------------------------------------------- |
| One specific data type per view. | Supports different data types.                           |
| Convenient indexed access.       | Access data using byte offsets.                          |
| Uses native byte order.          | Supports explicit little-endian or big-endian selection. |
| Best for uniform numeric data.   | Best for binary file formats and network protocols.      |

**Example use cases:**

- Typed Arrays → Working with large collections of numbers, raw bytes and pixel data.
- DataView → Reading binary file headers containing different data types and byte orders.

## Recap

1. Typed Arrays are fixed-length views over an `ArrayBuffer`.
2. `.length` counts elements, while `.byteLength` counts bytes.
3. Multiple views can share the same underlying memory.
4. `slice()` creates a copy; `subarray()` shares memory.
5. Regular integer Typed Arrays wrap out-of-range values, whereas `Uint8ClampedArray` clamps them.
6. Use Typed Arrays for uniform numeric data and `DataView` for mixed data types and explicit endianness.
