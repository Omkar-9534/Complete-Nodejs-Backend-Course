const digitsList1 = [2, 4, 6, 5];
const digitsList2 = [7, 3, 2];

const num1 = 2 * 1 + 4 * 10 + 6 * 100 + 5 * 1000; // 5624
const num2 = 7 * Math.pow(10, 0) + 3 * Math.pow(10, 1) + 2 * Math.pow(10, 2); // 237

function digitsToNumber(digit) {
  let num = 0;
  digit.forEach((d, i) => {
    num += d * Math.pow(10, i);
  });
  return num;
}

const result1 = digitsToNumber(digitsList1);
const result2 = digitsToNumber(digitsList2);

console.log(result1);
console.log(result2);
