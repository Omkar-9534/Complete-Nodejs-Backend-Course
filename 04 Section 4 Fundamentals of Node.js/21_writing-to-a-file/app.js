import fs from "node:fs/promises";

// fs.writeFile("file-1.txt", "Hello, Omkar");

// fs.appendFile("file-1.txt", " the context we want to add to the file are comde aa it is in the last of file");

// const fileContent = await fs.readFile("C:\\Users\\Omkar\\Desktop\\notes.md");

// fs.writeFile("file-2.txt", fileContent);
try {
  const fileContent1 = await fs.readFile("./Omkar.jpegddd");
  fs.writeFile("C:\\Users\\Omkar\\Desktop\\Omkar_image.jpeg", fileContent1);
} catch (err) {
    console.log(err);
  console.log("To see the error log, please check the ./error-log.txt file");
  fs.appendFile(
    "error-log.txt",
    `\n ${new Date().toLocaleString()} \n - Error reading file: ${err.message} \n ${err.stack}\n`,
  );
}

// setInterval(() => {
//   fs.writeFile("file-2.txt", new Date().toLocaleTimeString());
// }, 500);
