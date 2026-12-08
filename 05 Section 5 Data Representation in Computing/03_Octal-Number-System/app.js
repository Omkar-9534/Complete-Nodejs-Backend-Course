const digitsList1 = [2, 4, 6, 5];
const digitsList2 = [7, 3, 2];

const a = 0o12; // 10 in decimal
const b = 0o23; // 19 in decimal

function digitsToNumber(digit, radix = 10) {
  let num = 0;
  digit.forEach((d, i) => {
    num += d * Math.pow(radix, i);
  });
  return num;
}

const result1 = digitsToNumber(digitsList1, 8);
const result2 = digitsToNumber(digitsList2, 8);

console.log(result1);
console.log(result2);


