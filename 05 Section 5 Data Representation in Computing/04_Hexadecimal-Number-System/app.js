const digitsList1 = [2, 4, 6, 5];
const digitsList2 = [7, 3, 2];
const digitsList3 = ["A", "B", "C", "D"];
const digitsList4 = ["F", "E", "D", "C"];

const a = 0x12; // 18 in decimal
const b = 0x23; // 35 in decimal

function digitsToNumber(digit, radix = 16) {
  let num = 0;

  digit.forEach((d, i) => {
    const value = typeof d === "string" ? parseInt(d, 16) : d;

    num += value * Math.pow(radix, i);
  });

  return num;
}

const result1 = digitsToNumber(digitsList1, 16);
const result2 = digitsToNumber(digitsList2, 16);
const result3 = digitsToNumber(digitsList3, 16);
const result4 = digitsToNumber(digitsList4, 16);

// console.log(result1); // 22082
// console.log(result2); // 18487
// console.log(result3); // 56506
// console.log(result4); // 56571
console.log(digitsToNumber(["FF"], 16));
