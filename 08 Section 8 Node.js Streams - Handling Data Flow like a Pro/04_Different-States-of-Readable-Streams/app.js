import fs, { read } from "fs";

// Create a readable stream with a highWaterMark of 4 bytes.
// The stream will read data in chunks of approximately 4 bytes.
const readStream = fs.createReadStream("chars.txt", { highWaterMark: 4 });

// Listen for the 'data' event whenever a new chunk is available.
// readStream.on("data", (chunk) => {
//   console.log(chunk);

//   // Pause the stream after receiving a chunk.
//   readStream.pause();

//   // Check the current flowing state of the stream.
//   console.log(readStream.readableFlowing);

//   // Check whether the stream has finished reading.
//   console.log(readStream.readableEnded);

//   // Check whether the stream is currently paused.
//   console.log(readStream.isPaused());
// });

readStream.on("data", (chunk) => {
  // console.log(readStream.bytesRead);
  // console.log(readStream.readableHighWaterMark);

  // Get the total number of bytes read and the configured highWaterMark.
  const { bytesRead, readableHighWaterMark } = readStream;

  // If bytesRead equals highWaterMark, create the file and write the first chunk.
  if (readableHighWaterMark == bytesRead) {
    fs.writeFileSync("abc.txt", chunk);
  } else {
    // Append subsequent chunks to the existing file.
    fs.appendFileSync("abc.txt", chunk);
  }

  // Pause the readable stream after processing the current chunk.
  readStream.pause();

  // Resume the stream after 100 milliseconds.
  // This allows us to control the speed of data consumption.
  setTimeout(() => {
    readStream.resume();
  }, 100);
});

// Listen for the 'resume' event when the stream resumes flowing.
readStream.on("resume", () => {
  console.log("Stream resume");
});

// Listen for the 'pause' event when the stream is paused.
readStream.on("pause", () => {
  console.log("Stream Pause");
});

// -----------------------------------------

function createStreamState() {
  return {
    readableFlowing: null,
    readableEnded: false,

    // Switch the stream to flowing mode.
    onData() {
      this.readableFlowing = true;
    },

    // Switch the stream to paused mode.
    pause() {
      this.readableFlowing = false;
    },

    // Resume the stream and switch to flowing mode.
    resume() {
      this.readableFlowing = true;
    },

    // Mark the stream as ended.
    // Do not change readableFlowing.
    end() {
      this.readableEnded = true;
    },
  };
}

// Create a stream state object.
const stream = createStreamState();

console.log(stream);
// { readableFlowing: null, readableEnded: false }

stream.onData();
console.log(stream.readableFlowing); // true

stream.pause();
console.log(stream.readableFlowing); // false

stream.resume();
console.log(stream.readableFlowing); // true

stream.end();

console.log(stream.readableFlowing); // true
console.log(stream.readableEnded);   // true
