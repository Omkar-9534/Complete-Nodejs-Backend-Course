// Import the file system module to work with files.
import fs from "fs";

// Import stream classes and the pipeline() method from the stream module.
import {
  pipeline,
  Readable,
  Writable,
  Duplex,
  Transform,
  PassThrough,
} from "stream";

// ==================================================
// 1. Create Readable Stream
// ==================================================

// Create a readable stream to read the source video file.
// highWaterMark: 1 MiB means approximately 1 MiB chunks are read.
const readStream = fs.createReadStream("D:\\VID_20260606_113535_836.mp4.mkv", {
  highWaterMark: 1 * 1024 * 1024,
});

// ==================================================
// 2. Create Writable Stream
// ==================================================

// Create a writable stream to write data into GOT.mkv.
// highWaterMark: 1 MiB controls the writable stream's buffer threshold.
const writeStream = fs.createWriteStream("GOT.mkv", {
  highWaterMark: 1 * 1024 * 1024,
});

// ==================================================
// 3. Using pipeline() Method
// ==================================================

// pipeline() connects streams and automatically handles backpressure.
// It forwards errors to a single callback and destroys connected
// streams if an error occurs.

// Here, data flows from the readable stream to the writable stream.
pipeline(readStream, writeStream, (err) => {
  if (err) {
    console.log({ Error: err });
  } else {
    console.log("Pipeline completed successfully!");
  }
});