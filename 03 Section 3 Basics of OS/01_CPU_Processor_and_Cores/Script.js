const os = require("node:os");

console.log("Available parallelism:", os.availableParallelism());
console.log("Logical CPUs:", os.cpus().length);
console.log("Operating system:", os.platform());
console.log("Architecture:", os.arch());