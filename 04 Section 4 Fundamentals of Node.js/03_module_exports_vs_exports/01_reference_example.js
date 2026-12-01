// Section 4 - Lecture 3
// Understanding object references, mutation, and reassignment

const user = {
  name: "Aman Mishra",
  age: 88,
  address: {
    city: "Mumbai",
    state: "Maharashtra"
  },
  hobbies: ["Sleeping", "Coding", "Eating"]
};

let address = user.address;

console.log("Same object:", user.address === address); // true

// Mutate the shared object.
address.pincode = 40111;
address.country = "India";

console.log("\nAfter modifying address:");
console.log(user.address);

// Reassign address to a completely new object.
address = {
  pincode: 5680,
  country: "USA"
};

console.log("\nAfter reassigning address:");
console.log("address:", address);
console.log("user.address:", user.address); // Original object remains unchanged
