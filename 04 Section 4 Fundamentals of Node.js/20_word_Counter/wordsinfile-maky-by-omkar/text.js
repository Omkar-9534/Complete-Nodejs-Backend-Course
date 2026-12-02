const res = await fetch("https://karan.email");
const content = await res.text();

const hexContent = Buffer.from(content).toString("hex");

const readContent = await fs.readFile("karandata.txt", "utf-8");
console.log(readContent)

const originalText = Buffer.from(readContent, "hex").toString("utf-8");
console.log(originalText)