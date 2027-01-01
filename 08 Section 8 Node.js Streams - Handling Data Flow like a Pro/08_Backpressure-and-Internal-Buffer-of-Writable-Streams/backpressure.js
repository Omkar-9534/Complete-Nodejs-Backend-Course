import fs from "fs";

// Create a writable stream to write data into GOT.mkv.
const writeStream = fs.createWriteStream("GOT.mkv", );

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

  // Write each received chunk into the destination file.
  // Writable Stream handles writing data through its internal buffer.
  const isWriteable = writeStream.write(chunkBuffer);
  if (isWriteable == false) {
    readStream.pause();
  }
});

writeStream.on("drain", () => {
  readStream.resume();
});

// Triggered when the readable stream has finished reading the source file.
readStream.on("end", () => {
  console.timeEnd("Stream Time");
  console.log("Reading completed!");
});
