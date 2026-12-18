import { Buffer, constants } from "node:buffer";
import fs from "node:fs/promises";

// Creating a Buffer from a string using UTF-8 encoding
const nodeBuffer = Buffer.from("Hello World!", "utf-8");
// const nodeBuffer = Buffer.alloc(8);

// Methods //

// write() writes a string into an existing Buffer.
// console.log(nodeBuffer.write("abcdef"));

// Converts Buffer data into a string.
// console.log(nodeBuffer.toString());

// Converts Buffer data into a JSON object.
// console.log(nodeBuffer.toJSON());

// slice() is deprecated because it shares memory like subarray().
// console.log(nodeBuffer.slice(5, 8).toString());

// Displays the Buffer.
// console.log(nodeBuffer);

// subarray() returns a view of the original Buffer (shared memory).
// console.log(nodeBuffer.subarray(2));

// Converts the selected Buffer portion into a string.
// console.log(nodeBuffer.subarray(2).toString());

// Copies bytes from the source Buffer into another Buffer.
// nodeBuffer.copy(nodeBuffer2, 0, 0, 5);

// Checks whether the Buffer contains the specified value.
// The second argument is the starting byte offset.
// The third argument specifies the encoding.
// console.log(nodeBuffer.includes("He", 5, "utf-16le"));

// Fills the entire Buffer with the specified value.
// 98 represents the ASCII character 'b'.
// nodeBuffer.fill(98);

// Reads a signed 8-bit integer from the specified offset.
// console.log(nodeBuffer.readInt8(1));

// Reads a signed 16-bit integer using Big Endian byte order.
// console.log(nodeBuffer.readInt16BE(1));

// Writes a signed 8-bit integer at offset 0.
// console.log(nodeBuffer.writeInt8(0x65));

// Writes a signed 16-bit integer using Little Endian.
// nodeBuffer.writeInt16LE(0x65, 0);

// Writes a signed 16-bit integer using Little Endian.
// nodeBuffer.writeInt16LE(0x67, 2);

// Writes a signed 16-bit integer using Big Endian.
// nodeBuffer.writeInt16BE(0x65, 0);

// Writes a signed 16-bit integer using Big Endian.
// nodeBuffer.writeInt16BE(0x67, 2);

// Returns the byte at the specified index.
// console.log(nodeBuffer.at(2));

// Swaps every pair of bytes in place.
// Buffer length must be a multiple of 2.
// console.log(nodeBuffer.swap16());

// Properties //

// Returns the underlying ArrayBuffer.
// console.log(nodeBuffer.buffer);

// Returns the number of bytes in the Buffer.
// console.log(nodeBuffer.byteLength);

// Returns the starting offset of this Buffer
// within its underlying ArrayBuffer.
// console.log(nodeBuffer.byteOffset);

// Returns the total number of bytes in the Buffer.
// console.log(nodeBuffer.length);

// length and byteLength are always equal for a Buffer.
console.log(nodeBuffer.buffer);
console.log(nodeBuffer.byteLength);
console.log(nodeBuffer.byteOffset);
console.log(nodeBuffer.length);
