// Section 6 - Lecture 10: Buffer Pool in Node.js
// Node.js version: v26.13.1

import { Buffer, constants } from "node:buffer";

console.log("Buffer pool size:", Buffer.poolSize);
console.log("Pool threshold:", Buffer.poolSize / 2);
console.log("MAX_LENGTH:", constants.MAX_LENGTH);
console.log("MAX_STRING_LENGTH:", constants.MAX_STRING_LENGTH);

// --------------------------------------------------
// 1. Buffer.alloc() - Does not use the shared pool
// --------------------------------------------------

const allocated = Buffer.alloc(4);

console.log("\nBuffer.alloc(4):");
console.log("Buffer length:", allocated.length);
console.log("Backing ArrayBuffer length:", allocated.buffer.byteLength);

// --------------------------------------------------
// 2. Buffer.allocUnsafe() - Can use the shared pool
// --------------------------------------------------

// allocUnsafe() does not initialize memory to zero.
// Write data before reading it.

const unsafeA = Buffer.allocUnsafe(4);
const unsafeB = Buffer.allocUnsafe(4);

unsafeA.set([65, 66, 67, 68]); // ABCD
unsafeB.set([87, 88, 89, 90]); // WXYZ

console.log("\nBuffer.allocUnsafe(4):");
console.log("unsafeA length:", unsafeA.length);
console.log("unsafeA backing ArrayBuffer length:", unsafeA.buffer.byteLength);
console.log("unsafeB backing ArrayBuffer length:", unsafeB.buffer.byteLength);

console.log("Share same ArrayBuffer:", unsafeA.buffer === unsafeB.buffer);

console.log("unsafeA byteOffset:", unsafeA.byteOffset);
console.log("unsafeB byteOffset:", unsafeB.byteOffset);

console.log("unsafeA content:", unsafeA.toString());
console.log("unsafeB content:", unsafeB.toString());

// --------------------------------------------------
// 3. Buffer.allocUnsafeSlow() - Skips the shared pool
// --------------------------------------------------

const slow = Buffer.allocUnsafeSlow(4);

slow.set([79, 77, 73, 33]); // OMI!

console.log("\nBuffer.allocUnsafeSlow(4):");
console.log("Buffer length:", slow.length);
console.log("Backing ArrayBuffer length:", slow.buffer.byteLength);
console.log("Content:", slow.toString());

// --------------------------------------------------
// 4. Buffer.from(string) - Can use the shared pool
// --------------------------------------------------

const fromString = Buffer.from("Omkar");

console.log("\nBuffer.from('Omkar'):");
console.log("Buffer length:", fromString.length);
console.log("Backing ArrayBuffer length:", fromString.buffer.byteLength);
console.log("Content:", fromString.toString());

// --------------------------------------------------
// 5. Buffer.concat() - Can use the shared pool
// --------------------------------------------------

const first = Buffer.from("Hello ");
const second = Buffer.from("Node");

const combined = Buffer.concat([first, second]);

console.log("\nBuffer.concat():");
console.log("Combined content:", combined.toString());
console.log("Combined Buffer length:", combined.length);
console.log("Backing ArrayBuffer length:", combined.buffer.byteLength);

// --------------------------------------------------
// 6. Safely view a Buffer's exact bytes
// --------------------------------------------------

// Do not use new Uint8Array(buf.buffer) for a pooled Buffer.
// It creates a view over the entire backing ArrayBuffer.
//
// Pass buffer, byteOffset and byteLength to access
// only the bytes belonging to the particular Buffer.

function slicePoolView(buf) {
  return {
    backingArrayBufferLength: buf.buffer.byteLength,
    byteOffset: buf.byteOffset,
    exactBytes: [...new Uint8Array(buf.buffer, buf.byteOffset, buf.byteLength)],
  };
}

console.log("\nSafe view of unsafeA:");
console.log(slicePoolView(unsafeA));

// --------------------------------------------------
// 7. Final comparison
// --------------------------------------------------

console.log("\nFinal comparison:");

console.log("unsafeA.length:", unsafeA.length);
console.log("unsafeA.buffer.byteLength:", unsafeA.buffer.byteLength);

console.log("slow.length:", slow.length);
console.log("slow.buffer.byteLength:", slow.buffer.byteLength);
//--------------------------------------------------------------------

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
