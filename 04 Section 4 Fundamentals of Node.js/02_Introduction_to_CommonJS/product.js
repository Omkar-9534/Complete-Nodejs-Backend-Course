

function product(...nums) {
  return nums.reduce((curr, accu) => curr * accu);
}

module.exports = { product };