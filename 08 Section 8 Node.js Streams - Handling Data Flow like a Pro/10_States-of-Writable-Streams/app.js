import fs from "fs";

// Create a writable stream with a highWaterMark of 4 bytes.
// The stream's internal buffer threshold is 4 bytes.
const writeStream = fs.createWriteStream("file.txt", { highWaterMark: 4 });

// Check whether the stream is currently writable.
// console.log(writeStream.writable); // true

// Cork the stream to temporarily hold write operations in memory.
// writeStream.cork();

// Write four individual chunks into the stream.
writeStream.write("a");
writeStream.write("a");
writeStream.write("a");
writeStream.write("a");

// Check how many times the stream has been corked.
// console.log(writeStream.writableCorked); // 1

// Uncork the stream to release the buffered writes.
// writeStream.uncork();

// Check the cork counter after uncorking.
// console.log(writeStream.writableCorked); // 0

// Check the total number of bytes currently queued for writing.
// Expected: 0–4 bytes depending on how much data has already been processed.
console.log(writeStream.writableLength);

// Destroy the stream immediately (not used here).
// console.log(writeStream.destroy());

// Signal that no more data will be written to the stream.
// Pending data will be flushed before the stream finishes.
writeStream.end();

// Check whether end() has been called.
// true = the stream has been told to stop accepting new writes.
console.log(writeStream.writableEnded);

// Check the final stream state after a short delay.
setTimeout(() => {
  // true = all data has been flushed and the stream has finished.
  console.log(writeStream.writableFinished);

  // Check the remaining queued data.
  // Expected: 0 after the stream has finished.
  console.log(writeStream.writableLength);
}, 10);
