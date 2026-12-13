const buffer = new ArrayBuffer(8);
const view = new DataView(buffer);

// 16-bit signed integer: Big Endian (default)
view.setInt16(0, 260);
console.log("Big Endian bytes:", [...new Uint8Array(buffer.slice(0, 2))]);
// [1, 4]
console.log("Read as Big Endian:", view.getInt16(0));
// 260

// 16-bit signed integer: Little Endian
view.setInt16(2, 260, true);
console.log("Little Endian bytes:", [...new Uint8Array(buffer.slice(2, 4))]);
// [4, 1]
console.log("Read as Little Endian:", view.getInt16(2, true));
// 260

// 32-bit signed integer: Little Endian
view.setInt32(4, 123456789, true);
console.log("32-bit bytes:", [...new Uint8Array(buffer.slice(4, 8))]);
console.log("Read 32-bit value:", view.getInt32(4, true));
// 123456789
