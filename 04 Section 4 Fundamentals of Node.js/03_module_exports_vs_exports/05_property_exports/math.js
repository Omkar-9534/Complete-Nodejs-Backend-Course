// Another correct way: add properties to the shared exports object.
const sum = (a, b) => a + b;
const products = ["Laptop", "Phone"];

exports.sum = sum;
exports.products = products;

// Equivalent property-wise syntax:
// module.exports.sum = sum;
// module.exports.products = products;
