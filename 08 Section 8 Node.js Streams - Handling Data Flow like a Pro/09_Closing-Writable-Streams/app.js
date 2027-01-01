import fs from "fs";

// Create a writable stream to write data into file.txt.
const writeStream = fs.createWriteStream("file.txt");

// Write data into the writable stream.
writeStream.write("a");
writeStream.write("b");
writeStream.write("c");
writeStream.write("d");

// Write the final chunk and signal that no more data will be written.
// end() also starts the process of flushing buffered data.
writeStream.end("\n Hi I am Omkar Narndra Patil Developer");

// The finish event is emitted when all data has been flushed
// to the underlying system.
writeStream.on("finish", () => {
  console.log("finish");
});

// The close event is emitted when the stream and its underlying
// resources (file descriptor) are closed.
writeStream.on("close", () => {
  console.log("close");
});
