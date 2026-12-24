import fs from "fs/promises";

// // btoa()
// const bufferContent = await fs.readFile("script.js");
// const cssBase64 = await fs.readFile("style.css", "base64");
// const a = bufferContent.toString("base64");
const music = await fs.readFile("Teri-Umeed-Tera-Intezaar.mp3", "base64");

// atob()
// await fs.writeFile("file.txt", a);
// await fs.writeFile("filecss.txt", cssBase64);
// await fs.writeFile("new-img.png", a, "base64");

await fs.writeFile("music.txt", music);

