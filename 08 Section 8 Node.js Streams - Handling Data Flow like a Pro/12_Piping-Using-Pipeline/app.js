import fs from "fs";
import { pipeline } from "stream";

// Start measuring execution time.
console.time("Pipeline Time");

// Create a readable stream to read the source video file.
// highWaterMark: 1 MiB means approximately 1 MiB chunks are read.
const readStream = fs.createReadStream(
  "D:\\VID_20260606_113535_836.mp4.mkv",
  {
    highWaterMark: 1 * 1024 * 1024,
  },
);

// Create a writable stream to write data into GOT.mkv.
const writeStream = fs.createWriteStream("GOT.mkv", {
  highWaterMark: 1 * 1024 * 1024,
});

// --------------------------------------------------
// Using pipe() method
// --------------------------------------------------

// pipe() connects streams and handles backpressure,
// but does not automatically forward all stream errors
// to one central error handler.

// readStream.pipe(writeStream);

// We can handle errors separately using the error event.

// readStream.on("error", (err) => {
//   console.log({ Error: err });
// });

// --------------------------------------------------
// Using pipeline() method
// --------------------------------------------------

// pipeline() connects streams, handles backpressure,
// forwards errors to a single callback, and automatically
// destroys connected streams if an error occurs.

pipeline(readStream, writeStream, (err) => {
  if (err) {
    console.log({ Error: err });
  } else {
    console.log("Pipeline completed successfully!");
  }

  // Stop measuring execution time after pipeline completion.
  console.timeEnd("Pipeline Time");
});

// --------------------------------------------------
// Manually destroying the readable stream
// --------------------------------------------------

// Destroy the readable stream after 1 second.
// This intentionally interrupts the pipeline.
setTimeout(() => {
  readStream.destroy(new Error("Code phat gaya"));
}, 1000);

// --------------------------------------------------
// Checking event loop execution
// --------------------------------------------------

// This interval demonstrates that other asynchronous
// operations can continue while the stream is processing.
setInterval(() => {
  console.log("Hi");
}, 500);