const b = loadModule("./math.js");
const { sum } = loadModule("./sum.js");

console.log(b);
console.log(sum(1, 2, 3, 4));

function loadModule(path) {
  const fs = require("fs");
  const fileContent = fs.readFileSync(path, "utf-8").toString();
  return (function (send) {
    eval(fileContent);
    return send;
  })({});
}
