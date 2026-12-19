import fs from "fs/promises";

const a = await fs.readFile("E:\\dot batch\\3.JS\\11.mp4");
const b = await fs.readFile("E:\\dot batch\\3.JS\\11.mp4");
const c = await fs.readFile("E:\\dot batch\\3.JS\\11.mp4");

console.log(a.byteLength);
console.log(b.byteLength);
console.log(c.byteLength);

console.log("End")