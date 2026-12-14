// # Typed Arrays – Practice Code

// Create an ArrayBuffer of 4 bytes
const a = new ArrayBuffer(4);

// --------------------------------------------------
// 1. Creating Typed Arrays from an Existing ArrayBuffer

// const uint8Array = new Uint8Array(a);
// const uint16Array = new Uint16Array(a);
// const uint32Array = new Uint32Array(a);

// console.log(uint8Array);  // 4 elements (1 byte per element): [0, 0, 0, 0]
// console.log(uint16Array); // 2 elements (2 bytes per element): [0, 0]
// console.log(uint32Array); // 1 element (4 bytes per element): [0]

// --------------------------------------------------
// 2. Creating a Typed Array Directly

// We can create a Typed Array directly by specifying
// the number of elements, without creating an ArrayBuffer first.

// const uint8Array = new Uint8Array(4);

// --------------------------------------------------
// 3. Writing Values into a Typed Array

// First, create an ArrayBuffer and then create a Typed Array from it.
// We can use indexes to write values into the Typed Array.

// const uint8Array = new Uint8Array(a);

// uint8Array[0] = 0xff;
// uint8Array[1] = 0xab;
// uint8Array[2] = 0xea;
// uint8Array[3] = 0x2a;

// console.log(uint8Array);

// --------------------------------------------------
// 4. Creating a Typed Array from an Existing JavaScript Array

// We can also create a Typed Array directly from an existing array.

// const uint8Array = new Uint8Array([0xff, 0xab, 0xea, 0x2a]);

// console.log(uint8Array.buffer); // Access the underlying ArrayBuffer

// --------------------------------------------------
// 5. Memory Allocation Experiment

// This experiment attempts to allocate four Typed Arrays,
// each with approximately 1.999 GiB of memory,
// and fills them with 0xff.

// setInterval(() => {
//   const uint8Array = new Uint8Array(1.999 * 1024 * 1024 * 1024).fill(0xff);
//   const uint8Array1 = new Uint8Array(1.999 * 1024 * 1024 * 1024).fill(0xff);
//   const uint8Array2 = new Uint8Array(1.999 * 1024 * 1024 * 1024).fill(0xff);
//   const uint8Array3 = new Uint8Array(1.999 * 1024 * 1024 * 1024).fill(0xff);
// }, 0);

// --------------------------------------------------
// 6. Resizable ArrayBuffer

// Create an ArrayBuffer with an initial size of 4 bytes
// and a maximum allowed size of 32 bytes.

// const z = new ArrayBuffer(4, { maxByteLength: 32 });

// We can use the resize() method to change its byte length,
// up to the maximum allowed size.

// --------------------------------------------------
// 7. Detached ArrayBuffer – transfer()

// Create a Uint8Array using the existing ArrayBuffer.
const uint8Array = new Uint8Array(a);

// Write values into the Typed Array.
uint8Array[0] = 0xff;
uint8Array[1] = 0xab;

// Transfer ownership of the ArrayBuffer to a new ArrayBuffer.
// The original ArrayBuffer (a) becomes detached.
const b = a.transfer();

// Log both ArrayBuffers.
console.log(a); // Original ArrayBuffer (detached)
console.log(b); // New ArrayBuffer containing the transferred data
