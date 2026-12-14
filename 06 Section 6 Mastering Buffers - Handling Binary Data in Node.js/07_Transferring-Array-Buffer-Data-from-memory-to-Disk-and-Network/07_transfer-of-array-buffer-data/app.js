import fs from "fs/promises";

const uint8Array = new Uint8Array(5);
// const a = uint8Array.buffer;

uint8Array[0] = 0x4f;
uint8Array[1] = 0x6d;
uint8Array[2] = 0x6b;
uint8Array[3] = 0x61;
uint8Array[4] = 0x72;

// const decoder = new TextDecoder("utf-8");
// console.log(decoder.decode(uint8Array));

const view = new DataView(uint8Array.buffer);

console.log(view);

// here we can pass buffer typed array or DataView
fs.writeFile("buffer-text.txt", uint8Array);
fs.writeFile("buffer-text.mp4", uint8Array);

// --------------------------------------------------------------
// import fs from "fs/promises";

// const encoder = new TextEncoder();

// const uint8Array = encoder.encode("Omkar");
// console.log(uint8Array);
// await fs.writeFile("bufferText.txt", uint8Array);
