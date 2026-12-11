# Signed and Unsigned Values

## 1. Basics

Computers represent numbers in binary (0s and 1s).

Binary values can be interpreted as **Signed** or **Unsigned** numbers.

## 2. Unsigned Binary

- Stores only non-negative numbers (0 and positive values).
- All bits are used to represent the magnitude.

**8-bit Unsigned Range:**

- Minimum: 0
- Maximum: 255
- Total values: \(2^8 = 256\)

## 3. Signed Binary (2's Complement)

- Stores both positive and negative numbers.
- Uses the Most Significant Bit (MSB) to determine the sign.
- `0` → Positive
- `1` → Negative (in two's complement representation).

**8-bit Signed Range:**

- Minimum: -128
- Maximum: +127
- Total values: 256

## 4. Two's Complement

To represent a negative number in binary:

1. Convert the positive number into binary.
2. Flip all bits (0 → 1 and 1 → 0).
3. Add 1 to the result.

**Example: Represent -5 in 8 bits**

```text
Positive 5:  00000101
Flip bits:   11111010
Add 1:       11111011

Result:      11111011 = -5 (signed 8-bit)
```

## 5. Important Difference

The same binary pattern can represent different values depending on whether it is signed or unsigned.

| Binary | Unsigned | Signed |
|---|---:|---:|
| 01111111 | 127 | 127 |
| 10000000 | 128 | -128 |
| 11111111 | 255 | -1 |

**Remember:**
- Unsigned 8-bit range: `0 to 255`
- Signed 8-bit range: `-128 to 127`
- Both have 256 possible values.
- Signed and unsigned interpretations differ when the MSB is `1`.