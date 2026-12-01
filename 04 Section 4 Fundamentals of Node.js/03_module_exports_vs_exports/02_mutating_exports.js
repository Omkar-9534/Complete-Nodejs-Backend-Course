// Section 4 - Lecture 3
// Adding a property to the object referenced by module.exports

const product = {
  name: "Laptop",
  price: 50000
};

const send = module.exports;

console.log("Initially same object:", send === module.exports); // true

send.product = product;

console.log("Exported value:", module.exports);
