# Section 5: Data Representation in Computing

## Lecture 5: Binary Number System

### 1. What is the Binary Number System?

The **Binary Number System** is a number system that uses only two digits:

- `0` (Zero)
- `1` (One)

Computers use the binary number system to store and process data because computer hardware works with two electrical states:

- `0` → OFF
- `1` → ON

Unlike the decimal system (0–9), binary uses only 0 and 1.

### 2. How to Represent Binary Numbers in JavaScript?

In JavaScript, we use the `0b` prefix to represent a binary number.

```js
const binNumber1 = 0b1010; // Binary representation of 10
const binNumber2 = 0b1101; // Binary representation of 13

console.log(binNumber1); // Output: 10
console.log(binNumber2); // Output: 13
console.log(0b10); // Output: 2
```

**Remember:**

- `0b` tells JavaScript that the number is written in binary.
- JavaScript automatically interprets it as a number and displays its decimal value.

### 3. What is the Logic Behind Binary Numbers?

Binary numbers follow the **Power of 2** system.

Each position represents a power of 2, starting from the right side with `2^0`.

| Position | 7   | 6   | 5   | 4   | 3   | 2   | 1   | 0   |
| -------- | --- | --- | --- | --- | --- | --- | --- | --- |
| Value    | 128 | 64  | 32  | 16  | 8   | 4   | 2   | 1   |

Example:

```js
// 128  64  32  16  8  4  2  1
//   1   0   0   0  0  0  0  0 = 128
//   1   0   0   0  0  0  0  1 = 129
//   1   0   0   0  0  0  1  0 = 130
```

**Logic:**

- If a position contains `1`, include its value.
- If a position contains `0`, ignore its value.

For example:

`0b1010`

= 8 + 0 + 2 + 0

= **10 (Decimal)**

### 4. Convert Decimal Numbers into Binary

JavaScript provides the `toString(2)` method to convert a decimal number into binary.

```js
console.log((13).toString(2)); // Output: 1101
console.log((255).toString(2)); // Output: 11111111
```

Here, `2` represents the binary number system (base 2).

### 5. Convert Binary Strings into Decimal

We can use `parseInt()` to convert a binary string into a decimal number.

```js
console.log(parseInt("1010", 2)); // Output: 10
```

Here:

- `"1010"` is the binary string.
- `2` tells JavaScript to interpret the string as a base-2 number.

### 6. Another Example

```js
let binNumber3 = 0b1111;

console.log(binNumber3); // Output: 15
```

Explanation:

8 + 4 + 2 + 1 = **15**

### 7. Uses of the Binary Number System

1. **Data Storage:** Computers store data using binary bits (0 and 1).
2. **Data Processing:** CPUs process instructions and calculations using binary.
3. **Digital Electronics:** Electronic circuits work with two states, ON and OFF.
4. **Communication:** Digital devices represent and transmit information using binary data.

---

## Quick Revision

| Concept                  | Meaning                     |
| ------------------------ | --------------------------- |
| Binary                   | Number system using 0 and 1 |
| Base                     | 2                           |
| JavaScript prefix        | `0b`                        |
| Decimal to Binary        | `number.toString(2)`        |
| Binary String to Decimal | `parseInt(string, 2)`       |
| Smallest binary unit     | Bit                         |

**Important:** A bit is a single binary digit (0 or 1). Eight bits make one byte.

## Important JavaScript Examples

```js
0b1010; // Binary to Decimal
(10).toString(2); // Decimal to Binary
parseInt("1010", 2); // Binary String to Decimal
```
