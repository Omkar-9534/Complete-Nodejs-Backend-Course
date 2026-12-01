const fs = require("fs");

const text = fs.readFileSync("C:\\Users\\Omkar\\Desktop\\Dummy file.txt");
console.log(text.toString());
console.log("End");
