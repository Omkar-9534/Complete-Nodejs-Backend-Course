import fs from "fs";

// Create a Readable Stream with a highWaterMark of 4 bytes.
const readStream = fs.createReadStream("chars.txt", { highWaterMark: 4 });

// The "data" event switches the stream into flowing mode.
// readStream.on("data", (chunk)=>{
//   console.log(chunk)
// })

// The "readable" event indicates that data is available to read.
// It keeps the stream in paused mode, allowing manual reading.
readStream.on("readable", () => {
  // Returns the number of bytes currently available in the internal buffer.
  console.log(readStream.readableLength);

  // Reads and consumes 2 bytes from the internal buffer.
  console.log(readStream.read(2));

  // Displays the remaining number of bytes in the internal buffer.
  console.log(readStream.readableLength);
});
