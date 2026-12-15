import fs from "node:fs/promises";

const buffer = new ArrayBuffer(10);

const bytes = new Uint8Array(buffer, 2, 5);

bytes.set([0x4f, 0x6d, 0x6b, 0x61, 0x72]);

// DataView 1
const view1 = new DataView(bytes.buffer);

// DataView 2
const view2 = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);

console.log("View 1:", view1.byteLength);
console.log("View 2:", view2.byteLength);

// const bytes = new Uint8Array([0x4f, 0x6d, 0x6b, 0x61, 0x72]);

// const view = new DataView(
//   bytes.buffer,
//   bytes.byteOffset,
//   bytes.byteLength
// );

await fs.writeFile("omkar-dataview0.txt", view1);
await fs.writeFile("omkar-dataview1.txt", view2);
