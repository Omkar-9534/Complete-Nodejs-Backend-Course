import fs from "node:fs";

// default highWatermark value is 16 kb
const writeStream = fs.createWriteStream("file.txt", { highWaterMark: 4 });

let i = 1;
write1000a();

writeStream.on("drain", () => {
  write1000a();
});

function write1000a() {
  while (i <= 1000) {
    console.log(writeStream.writableLength);
    let isWritable = writeStream.write("a");
    i++;
    console.log(isWritable);
    if (!isWritable) {
      break;
    }
  }
}
