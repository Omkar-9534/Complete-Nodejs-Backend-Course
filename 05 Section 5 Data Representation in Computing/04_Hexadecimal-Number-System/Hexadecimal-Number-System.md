# Section 5: Data Representation in Computing

## Lecture 4: Hexadecimal Number System

### 1. What is the Hexadecimal Number System?

The **Hexadecimal Number System** is a number system that uses **16 different symbols** to represent numbers.

It is also called the **Base-16 Number System**.

It uses the following 16 symbols:

- `0` to `9` represent values from 0 to 9.
- `A` to `F` represent values from 10 to 15.

| Hexadecimal | Decimal |
| ----------- | ------: |
| 0           |       0 |
| 1           |       1 |
| 2           |       2 |
| 3           |       3 |
| 4           |       4 |
| 5           |       5 |
| 6           |       6 |
| 7           |       7 |
| 8           |       8 |
| 9           |       9 |
| A           |      10 |
| B           |      11 |
| C           |      12 |
| D           |      13 |
| E           |      14 |
| F           |      15 |

**Important:** After `9`, hexadecimal uses letters `A` to `F` because it needs 16 unique symbols.

### 2. Why Do We Use the Hexadecimal Number System?

Computers store data in binary form (0s and 1s).

However, writing and reading long binary numbers can be difficult.

Hexadecimal provides a shorter and more readable representation of binary numbers.

**Example:**

```text
Binary:      11111111
Hexadecimal: FF
Decimal:     255
```

One hexadecimal digit represents exactly 4 binary bits.

Therefore, hexadecimal is commonly used in:

- Memory addresses
- HTML/CSS color codes
- Machine code
- Debugging
- Low-level programming

### 3. Hexadecimal Representation in JavaScript

In JavaScript, we can represent hexadecimal numbers using the `0x` or `0X` prefix.

**Example:**

```js
let a = 0x12;

console.log(a); // 18
```

**Explanation:**

- `0x` indicates that the number is hexadecimal.
- `12` is the hexadecimal value.
- JavaScript automatically interprets it as a number and displays its decimal equivalent.

Mathematically:

```text
0x12 = (1 × 16) + (2 × 1)
     = 16 + 2
     = 18
```

**Important:** JavaScript displays the decimal representation by default when we print a hexadecimal number.

### 4. Converting Hexadecimal to Decimal Using parseInt()

JavaScript provides the `parseInt()` method to convert a string containing a number in a particular base into a decimal number.

**Syntax:**

```js
parseInt(string, radix);
```

- `string`: The value that we want to convert.
- `radix`: The base of the number system.

For hexadecimal, we use radix `16`.

**Example 1:**

```js
let a = "12";

let decimal = parseInt(a, 16);

console.log(decimal); // 18
```

**Explanation:**

Here, `"12"` is a hexadecimal number represented as a string.

`parseInt(a, 16)` converts it into its decimal equivalent, which is `18`.

**Example 2:**

```js
let a = "FF";

let decimal = parseInt(a, 16);

console.log(decimal); // 255
```

**Example 3:**

```js
let a = "1A";

let decimal = parseInt(a, 16);

console.log(decimal); // 26
```

### 5. Converting Decimal to Hexadecimal Using toString()

JavaScript provides the `toString()` method to convert a number into a string representation of another number system.

For hexadecimal conversion, we use radix `16`.

**Syntax:**

```js
number.toString(radix);
```

**Example 1:**

```js
let a = 18;

let hexadecimal = a.toString(16);

console.log(hexadecimal); // 12
```

**Explanation:**

- `a` contains the decimal number `18`.
- `toString(16)` converts it into hexadecimal representation.
- The result is `"12"` (a string).

**Example 2:**

```js
let a = 255;

let hexadecimal = a.toString(16);

console.log(hexadecimal); // ff
```

**Example 3:**

```js
let a = 26;

let hexadecimal = a.toString(16);

console.log(hexadecimal); // 1a
```

**Important:** `toString(16)` returns a string, not a number.

JavaScript normally returns hexadecimal letters in lowercase. You can use `toUpperCase()` if you want uppercase letters.

```js
let a = 255;

console.log(a.toString(16).toUpperCase()); // FF
```

### 6. Difference Between parseInt() and toString()

| Method       | Conversion                           | Example              | Result |
| ------------ | ------------------------------------ | -------------------- | ------ |
| `parseInt()` | Hexadecimal string to decimal number | `parseInt("12", 16)` | `18`   |
| `toString()` | Decimal number to hexadecimal string | `(18).toString(16)`  | `"12"` |

### 7. Important Points to Remember

1. Hexadecimal is a Base-16 number system.
2. It uses 16 symbols: `0–9` and `A–F`.
3. Letters `A–F` represent decimal values `10–15`.
4. In JavaScript, hexadecimal numbers are represented using the `0x` prefix.
5. JavaScript automatically interprets hexadecimal literals as numbers.
6. `parseInt(value, 16)` converts a hexadecimal string into a decimal number.
7. `toString(16)` converts a decimal number into a hexadecimal string.
8. One hexadecimal digit represents 4 binary bits.
9. Hexadecimal is widely used in memory addresses, debugging, and web color codes.

### 8. Practice Examples

```js
// Hexadecimal to Decimal

console.log(parseInt("10", 16)); // 16
console.log(parseInt("20", 16)); // 32
console.log(parseInt("FF", 16)); // 255
console.log(parseInt("A", 16)); // 10

// Decimal to Hexadecimal

console.log((16).toString(16)); // 10
console.log((32).toString(16)); // 20
console.log((255).toString(16)); // ff
console.log((10).toString(16)); // a
```

---

**Lecture Summary:**

- Hexadecimal = Base 16.
- Symbols = `0–9` and `A–F`.
- JavaScript hexadecimal representation = `0x`.
- Hexadecimal to Decimal = `parseInt(value, 16)`.
- Decimal to Hexadecimal = `number.toString(16)`.

**My Understanding:** Computers store data in binary, but hexadecimal makes large binary values shorter and easier for humans to read and understand.
