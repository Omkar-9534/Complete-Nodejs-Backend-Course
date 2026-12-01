// Run: node app.js
const math = require("./math");

console.log(math); // {}
console.log(math.sum); // undefined

// require() returns module.exports, not the reassigned exports variable.
