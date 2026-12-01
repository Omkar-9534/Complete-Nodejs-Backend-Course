function sum(...nums) {
  return nums.reduce((curr, accu) => curr + accu);
}

function product(...nums) {
  return nums.reduce((curr, accu) => curr * accu);
}

console.log("hi math file is running");

module.exports = { sum, product };
