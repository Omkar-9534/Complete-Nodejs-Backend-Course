// Lecture 5: Writing Multi-Byte Data

// Example 1: Store a number larger than 255 using Uint16.
const view = new DataView(new ArrayBuffer(2));

view.setUint16(0, 1000); // Big Endian by default

console.log("Stored value:", view.getUint16(0)); // 1000
console.log("Bytes:", [...new Uint8Array(view.buffer)]); // [3, 232]

// Example 2: Compare Big Endian and Little Endian.
const endianView = new DataView(new ArrayBuffer(4));

endianView.setUint16(0, 0x1234); // Big Endian (default)
endianView.setUint16(2, 0x1234, true); // Little Endian

console.log("Big Endian bytes:", [
  ...new Uint8Array(endianView.buffer.slice(0, 2)),
]);
// [18, 52] -> 0x12, 0x34

console.log("Little Endian bytes:", [
  ...new Uint8Array(endianView.buffer.slice(2, 4)),
]);
// [52, 18] -> 0x34, 0x12

console.log("Read Big Endian:", endianView.getUint16(0).toString(16)); // 1234
console.log("Read Little Endian:", endianView.getUint16(2, true).toString(16)); // 1234

// Example 3: Pack two unsigned 16-bit integers with different byte orders.
function packPair(a, b) {
  const buffer = new ArrayBuffer(4);
  const dataView = new DataView(buffer);

  dataView.setUint16(0, a); // Big Endian
  dataView.setUint16(2, b, true); // Little Endian

  return [...new Uint8Array(buffer)];
}

console.log("Packed pair:", packPair(0x0102, 0x0304));
// [1, 2, 4, 3]

// Example 4: Read the packed values back.
const packedBuffer = new ArrayBuffer(4);
const packedView = new DataView(packedBuffer);

packedView.setUint16(0, 0x0102);
packedView.setUint16(2, 0x0304, true);

console.log("First value:", packedView.getUint16(0).toString(16)); // 102
console.log("Second value:", packedView.getUint16(2, true).toString(16)); // 304
