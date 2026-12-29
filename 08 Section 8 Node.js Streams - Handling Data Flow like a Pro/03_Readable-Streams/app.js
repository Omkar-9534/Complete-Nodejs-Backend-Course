// import fs from "fs/promises";
import fs from "fs";

// const fileBuff = await fs.readFile("chars.txt");
// const fileBuff = await fs.readFile("D:\\VID_20260606_113535_836.mp4.mkv"); // File size greater than 2 GiB
// console.log(fileBuff.byteLength);
// console.log(fileBuff.toString("utf-8"));

// console.time("Stream Time");

// ------------------------------------------------------------
// Method 1: Reading and Writing the Entire File Using readFile()
// ------------------------------------------------------------

// Memory - High (entire file is loaded into memory)
// CPU - Depends on file size and processing
// Time - Depends on disk speed and file size

// const fileBuff = await fs.readFile("D:\\VID_20260602_152307_304.mp4.mkv"); // File size less than 2 GiB and greater than 1.5 GiB
// await fs.writeFile("Test1_5.mkv", fileBuff);

// ------------------------------------------------------------
// Method 2: Reading a File Using Readable Streams
// ------------------------------------------------------------

// Memory - Lower (file is processed in chunks)
// CPU - Depends on chunk processing and file operations
// Time - Depends on chunk size and disk speed

// const readStream = fs.createReadStream("D:\\VID_20260606_113535_836.mp4.mkv", {
//   highWaterMark: 100 * 1024 * 1024, // Read approximately 100 MiB per chunk
// });

// readStream.on("data", (chunkBuffer) => {
//   //   console.log(chunkBuffer);
//   //   console.log(chunkBuffer.byteLength);
//   fs.appendFileSync("GOT.mkv", chunkBuffer);
// });

// readStream.on("end", () => {
//   console.timeEnd("Stream Time");
//   console.log("Reading completed!");
// });

// ------------------------------------------------------------
// Method 3: Understanding Readable Stream Chunks
// ------------------------------------------------------------

const readStream = fs.createReadStream("chars.txt", {
  highWaterMark: 16, // Maximum buffer size requested per read: 16 bytes
});

let readCount = 0;

readStream.on("data", (chunkBuffer) => {
  console.log(chunkBuffer.byteLength); // Print the size of each received chunk
  readCount++; // Increment the number of chunks received
});

readStream.on("end", () => {
  console.log(readCount); // Print the total number of chunks received
});
