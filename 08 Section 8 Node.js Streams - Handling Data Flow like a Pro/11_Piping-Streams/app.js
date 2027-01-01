import fs from "fs";

console.time();
const readStream = fs.createReadStream("D:\\VID_20260606_113535_836.mp4.mkv", {
  highWaterMark: 1 * 1024 * 1024,
});
const writeStream = fs.createWriteStream("GOT.mkv", {
  highWaterMark: 1 * 1024 * 1024,
});

readStream.pipe(writeStream);

// readStream.on("data", (chunk) => {
//   const isEmpty = writeStream.write(chunk);
//   if (!isEmpty) {
//     readStream.pause();
//   }
// });

// writeStream.on("drain", () => {
//   readStream.resume();
// });

readStream.on("end", () => {
  console.timeEnd();
});
