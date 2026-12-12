# Reading and Writing to ArrayBuffers

## 1. What is ArrayBuffer?

- `ArrayBuffer` is a fixed-length block of memory used to store binary data.
- It does not provide methods to read or write data directly.
- We need a view to access and modify its contents.

We can use:

- `DataView`
- Typed Arrays (e.g., `Uint8Array`, `Int32Array`)

## 2. Creating an ArrayBuffer

```js
const buffer = new ArrayBuffer(4);
```

- Creates an ArrayBuffer of 4 bytes.
- Its size cannot be changed after creation.

## 3. Using DataView

`DataView` provides methods to read and write different types of binary data.

```js
const view = new DataView(buffer);
```

It supports methods such as:

- `setInt8()` / `getInt8()`
- `setUint8()` / `getUint8()`
- `setInt16()` / `getInt16()`
- `setInt32()` / `getInt32()`
- `setFloat32()` / `getFloat32()`
- `setFloat64()` / `getFloat64()`

## 4. Writing Values into ArrayBuffer

We can write the same decimal value using different number systems.

```js
const buffer = new ArrayBuffer(4);
const view = new DataView(buffer);

view.setInt8(0, 80); // Decimal
view.setInt8(1, 0b1010000); // Binary
view.setInt8(2, 0x50); // Hexadecimal
view.setInt8(3, 0o120); // Octal
```

All four statements store the value `80` in different byte positions.

## 5. Reading Values from ArrayBuffer

We can read stored values using DataView methods.

```js
const value = view.getInt8(1);

console.log(value); // 80
```

- `getInt8()` reads one byte as a signed 8-bit integer.
- `getUint8()` reads one byte as an unsigned 8-bit integer.

## 6. Understanding Negative Numbers

```js
view.setInt8(0, -1);

console.log(view.getInt8(0)); // -1
console.log(view.getUint8(0)); // 255
```

The same 8-bit binary pattern can represent different values depending on whether it is interpreted as signed or unsigned.

| Method       | Interpretation | Result |
| ------------ | -------------- | -----: |
| `getInt8()`  | Signed         |     -1 |
| `getUint8()` | Unsigned       |    255 |

## 7. Practical Experiment: Memory Usage

I created four ArrayBuffers, each approximately 1.99 GiB in size, and observed memory usage in Windows Task Manager.

```js
const a = new ArrayBuffer(1.99 * 1024 * 1024 * 1024);
const b = new ArrayBuffer(1.99 * 1024 * 1024 * 1024);
const c = new ArrayBuffer(1.99 * 1024 * 1024 * 1024);
const d = new ArrayBuffer(1.99 * 1024 * 1024 * 1024);

const view = new DataView(a);
const view1 = new DataView(b);
const view2 = new DataView(c);
const view3 = new DataView(d);

for (let i = 0; i < view.byteLength; i++) {
  view1.setInt8(i, i + 1);
  view2.setInt8(i, i + 1);
  view3.setInt8(i, i + 1);
  view.setInt8(i, i + 1);
}

setInterval(() => {
  console.log("Running");
}, 1000);
```

### Important observations

- Each ArrayBuffer has a fixed size of approximately 1.99 GiB.
- `DataView` provides access to the underlying ArrayBuffer.
- Writing values across the entire buffer touches its allocated memory pages.
- Memory usage can increase significantly when the buffer is written to.

**Important:** Creating an ArrayBuffer does not necessarily mean all its memory is immediately physically allocated. Operating systems can use virtual memory and allocate physical pages as they are accessed.

Also, `i + 1` is converted to an 8-bit signed value by `setInt8()`. Values outside the signed 8-bit range (-128 to 127) wrap around when stored.

## Key Takeaways

1. ArrayBuffer stores raw binary data.
2. DataView allows us to read and write different numeric data types.
3. ArrayBuffer itself does not provide direct read/write methods.
4. Signed and unsigned methods interpret the same bits differently.
5. Accessing large buffers can have a significant impact on memory usage.
