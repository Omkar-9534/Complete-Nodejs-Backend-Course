# ArrayBuffer in JavaScript

## 1. What is ArrayBuffer?

- `ArrayBuffer` represents a fixed-length block of raw binary data in memory.
- It stores data as a sequence of bytes.
- It is mainly used for handling binary data such as images, audio, files, and network data.
- An ArrayBuffer is not a normal JavaScript Array.

**Important difference:**

- JavaScript Array supports methods like `.push()`, `.pop()`, and direct element access.
- ArrayBuffer does not support these methods or direct indexing.
- We use **TypedArrays** (such as `Uint8Array`) or `DataView` to read and write its contents.

## 2. Creating an ArrayBuffer

```javascript
let buffer = new ArrayBuffer(16);

console.log(buffer.byteLength); // 16
```

- Creates a memory block of 16 bytes.
- 1 byte = 8 bits.
- 16 bytes = 128 bits.
- Initially, all bytes are zero.

## 3. ArrayBuffer Properties

| Property        | Description                                     |
| --------------- | ----------------------------------------------- |
| `byteLength`    | Returns the size of the buffer in bytes.        |
| `maxByteLength` | Returns the maximum size of a resizable buffer. |
| `resizable`     | Indicates whether the buffer can be resized.    |
| `detached`      | Indicates whether the buffer is detached.       |

**Note:** `maxByteLength`, `resizable`, and `detached` are modern features. Their availability depends on the JavaScript runtime version.

## 4. ArrayBuffer vs JavaScript Array

| JavaScript Array                | ArrayBuffer                    |
| ------------------------------- | ------------------------------ |
| Dynamic size                    | Fixed size by default          |
| Stores JavaScript values        | Stores raw binary data         |
| Supports `.push()` and `.pop()` | Does not support these methods |
| Direct element access           | Requires a view to access data |

## 5. Important Points

- ArrayBuffer represents a contiguous block of bytes.
- It is useful for low-level binary data handling.
- TypedArrays provide a way to interpret and manipulate the buffer.
- ArrayBuffer memory is managed by JavaScript's garbage collector when it becomes unreachable.

**Remember:** ArrayBuffer provides the raw memory, while TypedArrays and DataView provide ways to work with the data stored inside it.
