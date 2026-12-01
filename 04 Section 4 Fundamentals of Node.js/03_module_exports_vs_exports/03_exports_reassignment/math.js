// Incorrect way if you intend to export this object:
const sum = (a, b) => a + b;
const products = ["Laptop", "Phone"];

// This reassigns the local exports variable.
// It does NOT replace module.exports.
exports = { sum, products };
