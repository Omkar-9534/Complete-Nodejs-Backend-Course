# Writing Multi-Byte Data in ArrayBuffer

## 1. Why Do We Need Multi-Byte Methods?

A single byte can represent unsigned values from `0` to `255`.

To store larger numbers, JavaScript can use multiple consecutive bytes through `DataView`.

Example:

```js
const view = new DataView(new ArrayBuffer(2));

view.setUint16(0, 1000);
console.log(view.getUint16(0)); // 1000
console.log([...new Uint8Array(view.buffer)]); // [3, 232]
```

`1000` is `0x03E8` in hexadecimal. In Big Endian order, it is stored as two bytes: `3` and `232`.

## 2. DataView Method Families

| Method family            | Bytes | Stores                                 |
| ------------------------ | ----: | -------------------------------------- |
| `Int8` / `Uint8`         |     1 | 8-bit signed / unsigned integers       |
| `Int16` / `Uint16`       |     2 | 16-bit signed / unsigned integers      |
| `Int32` / `Uint32`       |     4 | 32-bit signed / unsigned integers      |
| `Float32`                |     4 | 32-bit floating-point numbers          |
| `Float64`                |     8 | 64-bit floating-point numbers          |
| `BigInt64` / `BigUint64` |     8 | 64-bit signed / unsigned BigInt values |

Unsigned integer ranges:

- `Uint8`: 0 to 255
- `Uint16`: 0 to 65,535
- `Uint32`: 0 to 4,294,967,295

The BigInt methods use JavaScript `BigInt` values (for example, `123n`), not ordinary Number values.

## 3. Endianness (Byte Order)

A multi-byte value can be stored in two byte orders:

- **Big Endian (`false`)**: most significant byte (MSB) comes first.
- **Little Endian (`true`)**: least significant byte (LSB) comes first.

Example using `0x1234`:

```js
const view = new DataView(new ArrayBuffer(4));

view.setUint16(0, 0x1234); // Big Endian (default): 12 34
view.setUint16(2, 0x1234, true); // Little Endian:        34 12

console.log(view.getUint16(0).toString(16)); // "1234"
console.log(view.getUint16(2, true).toString(16)); // "1234"
```

For `DataView` multi-byte methods, omitting the `littleEndian` argument means Big Endian (`false`). Pass `true` for Little Endian.

**Always read using the same byte order used when writing.** A mismatch can silently produce a different value without throwing an error.

## 4. Why Do 8-bit Methods Have No Endianness Argument?

An 8-bit value occupies exactly one byte. There is no order to choose when only one byte is stored.

Endianness matters only when a value occupies multiple bytes, such as 16-, 32-, or 64-bit values.

## 5. Byte Offsets and Buffer Bounds

The `byteOffset` tells `DataView` where the value starts.

- `setUint8(0, value)` uses byte 0.
- `setUint16(0, value)` uses bytes 0 and 1.
- The next 16-bit value can start at offset 2.
- `setUint32(4, value)` uses bytes 4, 5, 6, and 7.

Do not overlap values accidentally. For consecutive 16-bit values, advance the offset by 2; for consecutive 32-bit values, advance it by 4.

A write that extends beyond the buffer throws a `RangeError`. For example, writing a 16-bit value at offset 3 in a 4-byte buffer would require bytes 3 and 4, but byte 4 does not exist.

## 6. Practice: Pack Two 16-bit Values

Write `packPair(a, b)` to:

- Store unsigned 16-bit integer `a` in Big Endian at offset 0.
- Store unsigned 16-bit integer `b` in Little Endian at offset 2.
- Return all four bytes as a plain array.

See `app.js` for the solution and example output.

## Key Takeaways

- Use multi-byte methods when a value needs more than one byte.
- `DataView` defaults to Big Endian; pass `true` for Little Endian.
- Single-byte methods have no endianness argument.
- Match the read and write byte order.
- Advance offsets by the number of bytes used to avoid overwriting data.
- Check that the value fits the selected integer type and that the write stays within the buffer.
