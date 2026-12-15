
import { Buffer } from "node:buffer";

// Create an ArrayBuffer of 4 bytes (32 bits)
const a = new ArrayBuffer(4);

// Create a Buffer using the existing ArrayBuffer.
// Buffer shares the same underlying memory with ArrayBuffer 'a'.
const nodeBuffer = Buffer.from(a);

// Create a Uint8Array using the same ArrayBuffer.
// Uint8Array also shares the same underlying memory with 'a'.
const uint8Array = new Uint8Array(a);

// Write 4 bytes into the shared ArrayBuffer using Uint8Array.
uint8Array[0] = 97;  // a
uint8Array[1] = 98;  // b
uint8Array[2] = 99;  // c
uint8Array[3] = 100; // d

// Buffer reads the same shared memory and decodes bytes as UTF-8.
console.log(nodeBuffer.toString()); // abcd

// Uint8Array converts its elements into a comma-separated string.
console.log(uint8Array.toString()); // 97,98,99,100

// -------------------------------------------------

// Practice: inspectBuffer()

function inspectBuffer(text) {
  // Create a Buffer from the given text.
  const buf = Buffer.from(text);

  return {
    // Check whether Buffer is an instance of Uint8Array.
    isUint8Array: buf instanceof Uint8Array,

    // Convert Buffer bytes into a hexadecimal string.
    hexPreview: buf.toString("hex"),

    // Decode Buffer bytes into UTF-8 text.
    decoded: buf.toString(),
  };
}

// Test the function with "Omkar".
console.log(inspectBuffer("Omkar"));
