function sum(...nums) {
  return nums.reduce((curr, accu) => curr + accu);
}

module.exports = { sum };
