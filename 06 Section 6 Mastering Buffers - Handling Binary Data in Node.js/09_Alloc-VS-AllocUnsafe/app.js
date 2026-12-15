
import { Buffer } from "node:buffer";

// -------------------------------------------------
// Buffer.alloc() vs Buffer.allocUnsafe()

// Buffer.alloc() creates a buffer and initializes all bytes with 0.
const buffer1 = Buffer.alloc(4000);

// Buffer.allocUnsafe() creates a buffer without initializing its memory.
// It may contain old data, so initialize it before reading or using it.
const buffer2 = Buffer.allocUnsafe(4000);

// Uncomment to inspect the buffers.

// console.log(buffer1);
// console.log(buffer2);

// Buffer.alloc() contains zeros by default.
// console.log(buffer1.toString());

// Buffer.allocUnsafe() may contain unpredictable data.
// Never assume its contents are zero or safe to expose.
// console.log(buffer2.toString());

// -------------------------------------------------
// Performance Comparison: Buffer.alloc() vs Buffer.allocUnsafe()

// Measure the execution time of Buffer.alloc().
console.time("Buffer.alloc");

for (let i = 0; i < 100000; i++) {
  const buffer = Buffer.alloc(1024);
}

console.timeEnd("Buffer.alloc");

// Measure the execution time of Buffer.allocUnsafe().
console.time("Buffer.allocUnsafe");

for (let i = 0; i < 100000; i++) {
  const buffer = Buffer.allocUnsafe(1024);
}

console.timeEnd("Buffer.allocUnsafe");

// Example output (execution time may vary):
// Buffer.alloc: 72.7ms
// Buffer.allocUnsafe: 22.629ms
