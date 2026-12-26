import fsPromises, { readFile } from "fs/promises";
import fs, { readFileSync } from "fs";

setTimeout(() => {
  console.log("hii");
}, 0);

// Async IO

// const fileContent = await readFile("file.txt", "utf-8");
fs.readFile("file.txt", "utf-8", (err, data) => {
  console.log(data);
});

// -----------------------------------------------------------------------

// Sync IO
// const fileContent =  readFileSync("file.txt", "utf-8");

// console.log(fileContent);
