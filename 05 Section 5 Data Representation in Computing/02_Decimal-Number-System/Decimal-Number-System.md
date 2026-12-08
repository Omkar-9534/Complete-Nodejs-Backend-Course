# Lecture 02: Decimal Number System

## 1. What is the Decimal Number System?

The Decimal Number System is a **Base-10 Number System**.

It uses 10 digits to represent numbers:

`0, 1, 2, 3, 4, 5, 6, 7, 8, 9`

In the decimal system, the value of each digit depends on its position (place value).

Each position represents a power of 10.

## 2. Place Values in the Decimal System

Consider the number `5624`.

| Digit | Position  | Calculation | Value |
| ----- | --------- | ----------- | ----- |
| 4     | Ones      | 4 × 10⁰     | 4     |
| 2     | Tens      | 2 × 10¹     | 20    |
| 6     | Hundreds  | 6 × 10²     | 600   |
| 5     | Thousands | 5 × 10³     | 5000  |

Therefore:

```js
5624 = (4 × 10⁰) + (2 × 10¹) + (6 × 10²) + (5 × 10³)

5624 = 4 + 20 + 600 + 5000
```

**Important:** The rightmost digit always starts at position 0.

## 3. Mathematical Representation Using JavaScript

We can represent decimal numbers mathematically using multiplication and powers of 10.

### Example 1: Using direct multiplication

```js
const num1 = 2 * 1 + 4 * 10 + 6 * 100 + 5 * 1000;

console.log(num1); // 5624
```

### Example 2: Using Math.pow()

```js
const num2 = 7 * Math.pow(10, 0) + 3 * Math.pow(10, 1) + 2 * Math.pow(10, 2);

console.log(num2); // 237
```

Here:

- Math.pow(10, 0) = 1
- Math.pow(10, 1) = 10
- Math.pow(10, 2) = 100

## 4. Converting an Array of Digits into a Number

We can create a reusable function that converts an array of digits into a decimal number.

```js
const digitsList1 = [2, 4, 6, 5];
const digitsList2 = [7, 3, 2];

function digitsToNumber(digit) {
  let num = 0;

  digit.forEach((d, i) => {
    num += d * Math.pow(10, i);
  });

  return num;
}

const result1 = digitsToNumber(digitsList1);
const result2 = digitsToNumber(digitsList2);

console.log(result1); // 5462
console.log(result2); // 237
```

### How does the function work?

For `digitsList1 = [2, 4, 6, 5]`:

| Digit (d) | Index (i) | Calculation | Result |
| --------- | --------- | ----------- | ------ |
| 2         | 0         | 2 × 10⁰     | 2      |
| 4         | 1         | 4 × 10¹     | 40     |
| 6         | 2         | 6 × 10²     | 600    |
| 5         | 3         | 5 × 10³     | 5000   |

Total:

`2 + 40 + 600 + 5000 = 5642`

**Note:** The array `[2, 4, 6, 5]` represents `5642`, not `5624`.

## 5. Important JavaScript Concept

`Math.pow(base, exponent)` is used to calculate the power of a number.

Syntax:

```js
Math.pow(base, exponent);
```

Examples:

```js
Math.pow(10, 0); // 1
Math.pow(10, 1); // 10
Math.pow(10, 2); // 100
Math.pow(10, 3); // 1000
```

Modern JavaScript also supports the exponentiation operator (`**`):

```js
10 ** 2; // 100
10 ** 3; // 1000
```

## 6. Key Takeaways

- Decimal Number System is a Base-10 Number System.
- It uses 10 digits (0–9).
- Each digit has a place value.
- Each position represents a power of 10.
- The rightmost position starts at index 0.
- A number can be reconstructed by multiplying each digit by its corresponding power of 10 and adding the results.
- JavaScript provides `Math.pow()` and the `**` operator for calculating powers.

**Formula:**

`Number = Σ (Digit × 10^Position)`
