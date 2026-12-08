# Section 5: Data Representation in Computing

## Lecture 3: Octal Number System

### 1. What is the Octal Number System?

The **Octal Number System** is a number system that uses 8 digits, from `0` to `7`.

- **Base (Radix):** 8
- **Digits:** `0, 1, 2, 3, 4, 5, 6, 7`
- Each position represents a power of 8.

Unlike the decimal number system (base 10), the octal number system uses powers of 8 to represent numbers.

### 2. Understanding Octal Numbers Mathematically

Let's understand how octal numbers are converted into decimal numbers.

Consider the following octal number:

`2465`

Each digit is multiplied by the corresponding power of 8, starting from the right side with \(8^0\).

\[
(2465)\_8
\]

\[
= 2 \times 8^3 + 4 \times 8^2 + 6 \times 8^1 + 5 \times 8^0
\]

\[
= 2 \times 512 + 4 \times 64 + 6 \times 8 + 5 \times 1
\]

\[
= 1024 + 256 + 48 + 5
\]

\[
= 1333
\]

Therefore:

**(2465)₈ = (1333)₁₀**

### 3. JavaScript Representation of Octal Numbers

JavaScript supports octal number literals using the `0o` or `0O` prefix.

**Example:**

```js
const a = 0o12; // 10 in decimal
const b = 0o23; // 19 in decimal

console.log(a); // 10
console.log(b); // 19
```

**Explanation:**

- `0o12` = (1 × 8) + (2 × 1) = 10
- `0o23` = (2 × 8) + (3 × 1) = 19

**Important:** The `0o` prefix tells JavaScript that the number is written in octal format.

### 4. Representing Octal Numbers as Strings and Converting Them

We can also represent octal numbers in string format instead of writing them as JavaScript numeric literals.

JavaScript provides the `parseInt()` method to convert an octal string into a decimal number.

**Syntax:**

```js
parseInt(value, radix);
```

**Example:**

```js
const a = "12";

const result = parseInt(a, 8);

console.log(result); // 10
```

**Explanation:**

- `"12"` is an octal number represented as a string.
- `parseInt()` converts the string into an integer.
- The second argument `8` specifies the radix (base) of the input number.
- The result is returned as a decimal number.

**Mathematical calculation:**

\[
(12)\_8 = 1 \times 8^1 + 2 \times 8^0
\]

\[
= 8 + 2 = 10
\]

Therefore:

**(12)₈ = (10)₁₀**

**More Examples:**

```js
console.log(parseInt("12", 8)); // 10
console.log(parseInt("23", 8)); // 19
console.log(parseInt("100", 8)); // 64
console.log(parseInt("17", 8)); // 15
```

**Important Points:**

1. `parseInt()` accepts a string as its first argument.
2. The second argument specifies the radix (base).
3. `parseInt("12", 8)` converts octal `"12"` into decimal `10`.
4. The output is a JavaScript number, not a string.
5. Valid octal digits are only `0–7`.

### 5. Converting Decimal Numbers into Octal Using toString(8)

JavaScript provides the `toString()` method to convert a number into a string representation of another number system.

To convert a decimal number into an octal representation, use:

**Syntax:**

```js
number.toString(8);
```

**Example:**

```js
const num = 10;

const octalNumber = num.toString(8);

console.log(octalNumber); // "12"
```

**Explanation:**

- `num` contains the decimal number `10`.
- `toString(8)` converts the decimal number into base 8 (octal).
- The result is `"12"` in string format.

**Mathematical representation:**

\[
(10)\_{10} = (12)\_8
\]

**More Examples:**

```js
console.log((10).toString(8)); // "12"
console.log((19).toString(8)); // "23"
console.log((64).toString(8)); // "100"
console.log((15).toString(8)); // "17"
```

**Important Points:**

1. `toString(8)` converts a decimal number into an octal string.
2. The result is a string, not a number.
3. The radix `8` specifies the octal number system.
4. `toString()` does not modify the original number.

### 6. Practical Example: Converting Octal Digits into Decimal

The instructor demonstrated how to convert an array of digits into a decimal number using a custom function.

**Code:**

```js
const digitsList1 = [2, 4, 6, 5];
const digitsList2 = [7, 3, 2];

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
```

**Output:**

```text
1333
159
```

### 7. Understanding the digitsToNumber() Function

**Function Definition:**

The `digitsToNumber()` function converts an array of digits into a number based on the given radix (base).

**Parameters:**

- `digit`: An array containing individual digits.
- `radix`: The base of the number system. Its default value is 10.

**How does it work?**

```js
let num = 0;

digit.forEach((d, i) => {
  num += d * Math.pow(radix, i);
});
```

- `d`: Represents the current digit.
- `i`: Represents the index (position) of the digit.
- `Math.pow(radix, i)`: Calculates the radix raised to the power of the index.
- `num`: Stores the final calculated number.

**Important:** The function processes the array from left to right, but the rightmost digit has index `0`, so it represents the lowest power.

### 8. Mathematical Explanation of the Array Examples

**Example 1:**

```js
const digitsList1 = [2, 4, 6, 5];
```

Calculation:

\[
= 2 \times 8^3 + 4 \times 8^2 + 6 \times 8^1 + 5 \times 8^0
\]

\[
= 1024 + 256 + 48 + 5
\]

\[
= 1333
\]

**Example 2:**

```js
const digitsList2 = [7, 3, 2];
```

Calculation:

\[
= 7 \times 8^0 + 3 \times 8^1 + 2 \times 8^2
\]

\[
= 7 \times 1 + 3 \times 8 + 2 \times 64
\]

\[
= 7 + 24 + 128
\]

\[
= 159
\]

Therefore:

- `[2, 4, 6, 5]` represents octal `2465` = decimal `1333`.
- `[7, 3, 2]` represents octal `237` = decimal `159`.

**Note:** The array stores digits from left to right, but the function assigns powers from right to left.

### 9. Quick Comparison: parseInt() vs toString()

| Method              | Conversion      | Example | Result |
| ------------------- | --------------- | ------- | ------ |
| `parseInt("12", 8)` | Octal → Decimal | `"12"`  | `10`   |
| `(10).toString(8)`  | Decimal → Octal | `10`    | `"12"` |

**Remember:**

- `parseInt(value, 8)` → Converts an octal string into a decimal number.
- `number.toString(8)` → Converts a decimal number into an octal string.

### 10. Comparison of Number Systems

| Number System | Base (Radix) | Digits   |
| ------------- | -----------: | -------- |
| Binary        |            2 | 0, 1     |
| Octal         |            8 | 0–7      |
| Decimal       |           10 | 0–9      |
| Hexadecimal   |           16 | 0–9, A–F |

### 11. Important Points to Remember

1. The octal number system has a base of 8.
2. It uses digits from `0` to `7` only.
3. Each position represents a power of 8.
4. JavaScript uses the `0o` prefix for octal numeric literals.
5. We can also represent octal numbers as strings.
6. `parseInt("12", 8)` converts octal string `"12"` into decimal `10`.
7. `toString(8)` converts a decimal number into an octal string.
8. The `digitsToNumber()` function converts an array of digits using a given radix.
9. The rightmost digit represents the power of zero.

### 12. Final Understanding

The octal number system represents numbers using eight digits (`0–7`).

To convert an octal number into decimal, multiply each digit by its corresponding power of 8 and add all the results.

JavaScript provides useful methods for working with octal numbers:

- `0o` → Represents an octal number literal.
- `parseInt(value, 8)` → Converts an octal string into a decimal number.
- `number.toString(8)` → Converts a decimal number into an octal string.

**End of Lecture 3 – Octal Number System.**
