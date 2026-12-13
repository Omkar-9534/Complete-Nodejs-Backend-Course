# Writing Multi-Byte Data in ArrayBuffer

## 1. Writing Integer Values

A `DataView` lets us read and write numbers in an `ArrayBuffer` using different data sizes.

| Method       |              Size |                    Signed range |
| ------------ | ----------------: | ------------------------------: |
| `setInt8()`  |   1 byte (8 bits) |                     -128 to 127 |
| `setInt16()` | 2 bytes (16 bits) |               -32,768 to 32,767 |
| `setInt32()` | 4 bytes (32 bits) | -2,147,483,648 to 2,147,483,647 |

Unsigned alternatives are `setUint8()`, `setUint16()`, and `setUint32()`. Their ranges start at 0.

## 2. Syntax

```js
view.setInt16(byteOffset, value, littleEndian);
```

- `byteOffset`: byte position where the value starts.
- `value`: number to store.
- `littleEndian`: optional Boolean that controls byte order.

## 3. Endianness (Byte Order)

A multi-byte value can be stored in two byte orders:

- **Big Endian (`false`)**: most significant byte (MSB) comes first.
- **Little Endian (`true`)**: least significant byte (LSB) comes first.

For example, the 16-bit value `260` is hexadecimal `0x0104`:

- Big Endian: `01 04`
- Little Endian: `04 01`

For `DataView` methods such as `setInt16()` and `getInt16()`, the endianness argument is optional and defaults to Big Endian (`false`).

## 4. Reading the Value

Use the matching `get` method:

```js
view.setInt16(0, 260, true);
console.log(view.getInt16(0, true)); // 260
```

Always use the same endianness when reading that you used when writing. Otherwise, the bytes may be interpreted as a different value.

## Key Takeaways

- `setInt8()` writes one byte; it has no endianness argument because one byte has no byte order.
- `setInt16()` writes 2 bytes, while `setInt32()` writes 4 bytes.
- Use the `Uint` methods for unsigned values.
- `DataView` defaults to Big Endian. Pass `true` explicitly for Little Endian.
- Endianness is about the order of bytes in a multi-byte value; it does not change the value itself.
- Do not assume that Node.js always uses Little Endian internally. `DataView` follows its own method's specified byte order, regardless of the machine's native byte order.