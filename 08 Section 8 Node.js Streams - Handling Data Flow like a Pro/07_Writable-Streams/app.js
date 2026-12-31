
import fs from "fs";

// const writeStream = fs.createWriteStream("file.txt");

// The default writableHighWaterMark is 16 KB (16384 bytes) on Windows.
// console.log(writeStream.writableHighWaterMark);

// Writing data to the file using the write() method.
// writeStream.write("abc");
// writeStream.write("123");
// writeStream.write("ABC");

// Create a writable stream to write data into GOT.mkv.
const writeStream = fs.createWriteStream("GOT.mkv");

// Start measuring execution time.
console.time("Stream Time");

// Create a readable stream to read the source video file.
// highWaterMark: 1 MiB means approximately 1 MiB chunks are read.
const readStream = fs.createReadStream("D:\\VID_20260606_113535_836.mp4.mkv", {
  highWaterMark: 1 * 1024 * 1024, // Read approximately 1 MiB per chunk
});

readStream.on("data", (chunkBuffer) => {
  // Memory - Lower compared to reading the entire file into memory.
  // CPU - Depends on chunk processing and file operations.
  // Time - Depends on chunk size, disk speed, and system performance.

  // Previous approach:
  // fs.appendFileSync("GOT.mkv", chunkBuffer);
  // This repeatedly performs synchronous file operations.

  // Write each received chunk into the destination file.
  // Writable Stream handles writing data through its internal buffer.
  writeStream.write(chunkBuffer);
});

// Triggered when the readable stream has finished reading the source file.
readStream.on("end", () => {
  console.timeEnd("Stream Time");
  console.log("Reading completed!");
});

// Note: The 'end' event indicates reading completion,
// not necessarily that all data has finished writing to the destination.
// Backpressure and writable stream completion will be covered in upcoming lectures.
