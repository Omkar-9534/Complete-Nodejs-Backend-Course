import fs from "fs/promises";

const content = await fs.readFile("text.txt");

// console.log(content);
let str = "";
content.forEach((byte) => {
  //   console.log(byte);
  str += byte.toString(2) + " ";
});
console.log(str);
