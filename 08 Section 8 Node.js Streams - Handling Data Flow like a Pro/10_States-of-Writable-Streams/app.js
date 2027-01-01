import fs from "fs";

const writeStream = fs.createWriteStream("file.txt", { highWaterMark: 4 });

// console.log(writeStream.writable);

// writeStream.cork();
writeStream.write("a");
writeStream.write("a");
writeStream.write("a");
writeStream.write("a");
// console.log(writeStream.writableCorked);
// writeStream.uncork();
// console.log(writeStream.writableCorked);
console.log(writeStream.writableLength);
// console.log(writeStream.destroy());

writeStream.end();

console.log(writeStream.writableEnded);

setTimeout(() => {
  console.log(writeStream.writableFinished);
  console.log(writeStream.writableLength);
}, 10);
