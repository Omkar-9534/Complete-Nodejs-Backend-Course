// const { exec } = require('child_process');

// const command = `powershell.exe -NoProfile -Command "& { setx VARIABLE_NAME 'Node.js' /M }"`;

// exec(command, (error, stdout, stderr) => {
//     if (error) {
//         console.error('Error:', error.message);
//         return;
//     }

//     console.log('Output:', stdout);
//     console.log('Stderr:', stderr);
// });

//-------------------------------------------------------------------------------------------------------------------------------------------

const enviromentVariables = process.env;

// setInterval(() => {
// console.log("enviromentVariables");
// }, 1000);

//-------------------------------------------------------------------------------------------------------------------------------------------

const fs = require("fs");

const fileData = fs
  .readFileSync("./.env")
  .toString()
  .split(/\r?\n/)
  .reduce((acc, line) => {
    const [key, value] = line.split("=");
    acc[key] = value;

    return acc;
  }, {});

setInterval(() => {
  const a = enviromentVariables;
  console.log("enviromentVariables");
}, 1000);

console.log(fileData);
