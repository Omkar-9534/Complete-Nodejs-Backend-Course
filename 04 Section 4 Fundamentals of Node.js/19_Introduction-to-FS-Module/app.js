// import fs from "node:fs";

// import fs from "node:fs/promises";

// when we not specify the encoding, it will return a buffer and we need to convert it into string using toString() method
// const contentBuffer = fs.readFileSync("./index.html");
// const content = contentBuffer.toString();
// console.log(content);

// when we specify the encoding, it will return a string directly
// const contentBuffer = fs.readFileSync("./index.html", "utf-8");
// console.log(contentBuffer);

// fs.readFile("./index.html", (err, data) => {
//   if (err) {
//     console.error(err);
//     return;
//   }
//   const content = data.toString();
//   console.log(content);
// });


import fs from "node:fs";

// import fs from "node:fs/promises";

console.time();
let i = 0;
const timeEnd =setInterval(() => {
  console.log(i++);
  if(i===85){
    clearInterval(timeEnd);
    console.timeEnd();
  }
}, 5);
const contentBuffer = fs.readFileSync("./Notes.txt");
// const content = await fs.readFile("./Notes.txt");
// console.log(content.toString());
console.log("Reading done")
console.log("End");
