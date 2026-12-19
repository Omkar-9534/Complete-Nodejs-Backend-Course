import fs from "fs/promises";

const a = await fs.readFile("file.txt");
const omkarImg = await fs.readFile(
  "C:\\Users\\Omkar\\Downloads\\WhatsApp Image 2026-12-01 at 5.59.40 PM.jpeg",
);

// fs.writeFile("Omkar.jpeg", omkarImg);

// console.log(a.toString());
console.log(omkarImg.byteLength);
