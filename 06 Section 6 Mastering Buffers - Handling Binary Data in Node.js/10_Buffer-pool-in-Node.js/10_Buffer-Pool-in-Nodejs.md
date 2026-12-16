# Buffer Pool in Node.js

**Section:** 6 – Mastering Buffers: Handling Binary Data in Node.js  
**Lecture:** 10 – Buffer Pool in Node.js  
**Suggested file name:** `10_Buffer-Pool-in-Nodejs.md`

## 1. What is the Buffer Pool?

The Buffer Pool is a pre-allocated block of memory that Node.js uses for certain small Buffer allocations.

Instead of allocating a separate backing `ArrayBuffer` for every small Buffer, Node.js can take small slices from a shared pool.

Each Buffer has its own:

- `length` / `byteLength`: the number of bytes in that Buffer.
- `byteOffset`: the starting position of that Buffer inside its backing `ArrayBuffer`.
- `buffer`: the underlying `ArrayBuffer`.

Several small Buffers can therefore share the same `buffer` while having different `byteOffset` values.

**Why use a pool?**

It reduces the overhead of creating a separate backing memory allocation for every small Buffer.

## 2. Pool size and threshold

Check the configured pool size:

```js
import { Buffer } from "node:buffer";

console.log(Buffer.poolSize);
```

For the user's Node.js version, **v26.13.1**:

- Default `Buffer.poolSize`: **65,536 bytes (64 KiB)**.
- Half the pool size: **32,768 bytes**.
- Eligible pooled allocations must be **strictly smaller than** half the pool size.

Examples with the default pool size:

| Allocation size | Eligible for the pool? |
| --------------: | ---------------------- |
|         4 bytes | Yes                    |
|     1,000 bytes | Yes                    |
|    32,767 bytes | Yes                    |
|    32,768 bytes | No                     |
|    40,000 bytes | No                     |

The threshold is based on the current `Buffer.poolSize`, not a permanent 4,096-byte limit.

> **Version note:** Older Node.js versions, including the version described in the original class notes, used an 8,192-byte default pool. Do not copy that old value into notes for Node.js v26.13.1.

The pool's backing `ArrayBuffer` may be slightly larger than `Buffer.poolSize` because Node.js includes alignment overhead. In the user's Node.js v26.13.1 experiment, a 65,536-byte pool was backed by an `ArrayBuffer` of 65,600 bytes.

## 3. Which Buffer methods can use the pool?

For eligible small allocations, the following can use the pool:

- `Buffer.allocUnsafe(size)`
- `Buffer.from(string)`
- `Buffer.from(array)`
- `Buffer.concat(list)` when the total output length is eligible

The following do not use the shared pool:

- `Buffer.alloc(size)` – creates a zero-filled Buffer with its own backing memory.
- `Buffer.allocUnsafeSlow(size)` – deliberately creates a Buffer outside the shared pool.

**Important:** Not every overload of `Buffer.from()` uses the pool. For example, `Buffer.from(arrayBuffer)` creates a Buffer view over the supplied ArrayBuffer; it does not take a new slice from the pool.

## 4. `Buffer.allocUnsafe()` vs `Buffer.allocUnsafeSlow()`

```js
import { Buffer } from "node:buffer";

const a = Buffer.allocUnsafe(4);
const b = Buffer.allocUnsafeSlow(4);

console.log("a:", a.buffer.byteLength);
console.log("b:", b.buffer.byteLength);
```

Conceptually, on Node.js v26.13.1 with the default pool:

- `a` is eligible for the pool. Its `buffer.byteLength` reports the size of the shared pool's backing ArrayBuffer, which in this runtime is 65,600 bytes.
- `b` skips the pool and has its own 4-byte backing ArrayBuffer.

`Buffer.allocUnsafe()` does not initialize memory to zero. Write to the Buffer before relying on its contents.

### When is `Buffer.allocUnsafeSlow()` useful?

It can be useful when a small Buffer needs to be kept for a long time.

A tiny pooled Buffer references the entire backing pool through its `.buffer` property. Keeping that tiny Buffer alive can therefore keep the pool's backing ArrayBuffer alive too.

Using `Buffer.allocUnsafeSlow()` gives the small Buffer its own backing allocation instead. This can avoid retaining a larger pool just for a tiny long-lived Buffer.

Use it only when you understand the uninitialized-memory behavior: fill or write the bytes before reading them.

## 5. Why can two Buffers share `buf.buffer`?

Example:

```js
const a = Buffer.from("hi");
const b = Buffer.from("yo");

console.log(a.buffer === b.buffer);
console.log(a.byteOffset);
console.log(b.byteOffset);
```

For small strings, both Buffers can be slices of the same pool.

- `a.buffer` and `b.buffer` refer to the same backing `ArrayBuffer`.
- `a.byteOffset` and `b.byteOffset` identify where each Buffer begins.
- `a.length` and `b.length` identify how many bytes belong to each Buffer.

The exact offsets depend on earlier allocations in the same process. Do not expect fixed offset values.

## 6. Why is `buf.buffer` alone potentially unsafe?

Consider:

```js
const buf = Buffer.from("abc");

console.log(buf.length);
console.log(buf.buffer.byteLength);
```

If `buf` is pooled, `buf.buffer` refers to the entire shared pool, not just the three bytes belonging to `"abc"`.

This is not a safe way to create a view of only the Buffer's contents:

```js
// May expose the entire backing pool:
const wrongView = new Uint8Array(buf.buffer);
```

Instead, pass all three values:

```js
const correctView = new Uint8Array(buf.buffer, buf.byteOffset, buf.byteLength);
```

The same rule applies when creating a `DataView`:

```js
const view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
```

This ensures the view covers only the bytes belonging to `buf`.

## 7. Practice: safely view a Buffer's bytes

```js
function slicePoolView(buf) {
  return {
    poolSize: buf.buffer.byteLength,
    offset: buf.byteOffset,
    exactBytes: [...new Uint8Array(buf.buffer, buf.byteOffset, buf.byteLength)],
  };
}
```

This function returns:

- `poolSize`: the backing ArrayBuffer's total byte length.
- `offset`: where this Buffer starts inside that ArrayBuffer.
- `exactBytes`: only the bytes belonging to this Buffer.

## 8. Important distinction: Buffer length vs backing ArrayBuffer length

| Property                | Meaning                                                         |
| ----------------------- | --------------------------------------------------------------- |
| `buf.length`            | Number of bytes in this Buffer                                  |
| `buf.byteLength`        | Number of bytes in this Buffer                                  |
| `buf.buffer.byteLength` | Total byte length of the backing ArrayBuffer                    |
| `buf.byteOffset`        | Starting position of this Buffer inside the backing ArrayBuffer |

For a pooled Buffer, `buf.buffer.byteLength` can be much larger than `buf.length`.

## 9. Common mistakes to avoid

1. **Assuming the pool is always 8,192 bytes.** The default depends on the Node.js version. Check `Buffer.poolSize`.
2. **Treating the threshold as inclusive.** The pooled size must be strictly less than `Buffer.poolSize / 2`.
3. **Assuming `Buffer.allocUnsafe()` returns zero-filled bytes.** It does not.
4. **Assuming every `Buffer.from()` overload uses the pool.** `Buffer.from(arrayBuffer)` uses the supplied ArrayBuffer instead.
5. **Using `new Uint8Array(buf.buffer)` on a pooled Buffer.** This creates a view over the entire backing ArrayBuffer, not just the Buffer's slice.
6. **Keeping a tiny pooled Buffer alive unnecessarily.** It can keep the shared pool's backing memory alive. Consider `Buffer.alloc()` or `Buffer.allocUnsafeSlow()` for small long-lived data.

## 10. Quick recap

- Node.js uses a shared Buffer Pool to make certain small Buffer allocations more efficient.
- On Node.js v26.13.1, the default `Buffer.poolSize` is 65,536 bytes (64 KiB).
- Eligible pooled allocations are strictly smaller than half the configured pool size.
- `Buffer.alloc()` and `Buffer.allocUnsafeSlow()` do not use the shared pool.
- Small pooled Buffers can share one backing ArrayBuffer at different byte offsets.
- When wrapping `buf.buffer`, include `buf.byteOffset` and `buf.byteLength` to access only that Buffer's bytes.
- `Buffer.allocUnsafe()` and `Buffer.allocUnsafeSlow()` return uninitialized memory; write to it before reading.

## 11. Changing Buffer.poolSize Manually

Node.js allows us to manually change the configured Buffer pool size using `Buffer.poolSize`.

By default, in Node.js v26.13.1:

```js
Buffer.poolSize; // 65536 bytes (64 KiB)
```

We can change it manually:

```js
import { Buffer } from "node:buffer";

// Check the original pool size
console.log("Original:", Buffer.poolSize); // 65536

// Change the configured pool size
Buffer.poolSize = 80000;

console.log("Updated:", Buffer.poolSize); // 80000

const a = Buffer.allocUnsafe(32768);
const b = Buffer.allocUnsafe(32768);
const c = Buffer.allocUnsafe(32768);

console.log("a:", a.buffer.byteLength);
console.log("b:", b.buffer.byteLength);
console.log("c:", c.buffer.byteLength);

console.log("a and b share:", a.buffer === b.buffer);
console.log("b and c share:", b.buffer === c.buffer);
```

### Output

```text
Original: 65536
Updated: 80000

a: 65600
b: 80064
c: 80064

a and b share: false
b and c share: true
```

### Explanation

**Step 1: Initial Pool Creation**

When Node.js initializes the Buffer module, it creates the initial pool using the default size of 65,536 bytes.

Its backing ArrayBuffer is 65,600 bytes because of alignment overhead.

**Step 2: Changing the Pool Size**

```js
Buffer.poolSize = 80000;
```

This changes the configured size for future pools. It does not resize the already-created pool.

**Step 3: First Allocation**

```js
const a = Buffer.allocUnsafe(32768);
```

- The allocation is eligible for pooling because 32,768 is smaller than 40,000.
- It fits in the remaining space of the initial pool.
- Therefore, `a.buffer.byteLength` is 65,600.

**Step 4: Second Allocation**

```js
const b = Buffer.allocUnsafe(32768);
```

- The remaining space in the initial pool is insufficient.
- Node.js creates a new pool using the updated size of 80,000 bytes.
- Its backing ArrayBuffer is 80,064 bytes because of alignment overhead.

**Step 5: Third Allocation**

```js
const c = Buffer.allocUnsafe(32768);
```

- The new pool has enough remaining space.
- Therefore, `b` and `c` share the same backing ArrayBuffer.

### Important Concepts

| Concept               | Value        |
| --------------------- | ------------ |
| Default pool size     | 65,536 bytes |
| Updated pool size     | 80,000 bytes |
| Default threshold     | 32,768 bytes |
| Updated threshold     | 40,000 bytes |
| `a.buffer.byteLength` | 65,600 bytes |
| `b.buffer.byteLength` | 80,064 bytes |
| `c.buffer.byteLength` | 80,064 bytes |

### Remember

1. `Buffer.poolSize` represents the configured pool size.
2. Changing it does not resize an existing pool.
3. The updated size is used when Node.js creates a new pool.
4. Eligible small Buffers can share the same backing ArrayBuffer.
5. The pooling condition is strictly less than half the configured pool size.

**Note:** The output above is from your experiment in a fresh Node.js process. Exact pool allocation behavior depends on how much of the existing pool has already been consumed.

## Self-check

**Question:** On Node.js v26.13.1 with the default pool size, what should these backing ArrayBuffer lengths be?

```js
const x = Buffer.alloc(16);
const y = Buffer.allocUnsafe(16);
const z = Buffer.allocUnsafeSlow(16);
```

**Answer:**

- `x.buffer.byteLength` is 16 because `Buffer.alloc()` does not use the pool.
- `y.buffer.byteLength` is the backing pool's size (65,600 bytes in this runtime), because this small allocation is eligible for pooling.
- `z.buffer.byteLength` is 16 because `Buffer.allocUnsafeSlow()` skips the pool.
