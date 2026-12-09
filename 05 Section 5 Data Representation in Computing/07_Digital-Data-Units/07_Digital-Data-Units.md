# Digital Data Units

## 1. Introduction

Just like we measure physical things using meters, kilograms, and liters, we also need units to measure digital data.

**Digital Data Units** help us understand how much data a computer can store, process, or transfer.

Computers store and process data in the form of binary digits (`0` and `1`).

## 2. Basic Units of Digital Data

### Bit (Binary Digit)

- A bit is the smallest unit of digital data.
- It can have only two possible values: `0` or `1`.
- The word Bit comes from **Binary Digit**.

### Nibble

- A group of 4 bits is called a Nibble.
- It represents half of a byte.

### Byte

- A group of 8 bits is called a Byte.
- A byte is commonly used to represent a character or a small piece of data.

| Unit     | Equivalent |
| -------- | ---------- |
| 1 Bit    | 0 or 1     |
| 1 Nibble | 4 Bits     |
| 1 Byte   | 8 Bits     |

## 3. Two Systems of Measuring Digital Data

There are two commonly used measurement systems:

1. SI (International System of Units)
2. IEC (International Electrotechnical Commission)

### A. SI System (Decimal System)

- Uses Base 10.
- Each unit increases by a power of 10.
- Commonly used by storage manufacturers.

| Unit | Full Form |                   Bytes |
| ---- | --------- | ----------------------: |
| 1 KB | Kilobyte  |             1,000 Bytes |
| 1 MB | Megabyte  |         1,000,000 Bytes |
| 1 GB | Gigabyte  |     1,000,000,000 Bytes |
| 1 TB | Terabyte  | 1,000,000,000,000 Bytes |

**Remember:** SI units use powers of 10.

- 1 KB = 10³ Bytes
- 1 MB = 10⁶ Bytes
- 1 GB = 10⁹ Bytes
- 1 TB = 10¹² Bytes

### B. IEC System (Binary System)

- Uses Base 2.
- Each unit increases by a power of 2.
- Commonly used when describing binary data sizes in computing.

| Unit  | Full Form |                   Bytes |
| ----- | --------- | ----------------------: |
| 1 KiB | Kibibyte  |             1,024 Bytes |
| 1 MiB | Mebibyte  |         1,048,576 Bytes |
| 1 GiB | Gibibyte  |     1,073,741,824 Bytes |
| 1 TiB | Tebibyte  | 1,099,511,627,776 Bytes |

**Remember:** IEC units use powers of 2.

- 1 KiB = 2¹⁰ Bytes
- 1 MiB = 2²⁰ Bytes
- 1 GiB = 2³⁰ Bytes
- 1 TiB = 2⁴⁰ Bytes

## 4. Difference Between SI and IEC

The main difference is the base used for calculation.

| SI (Decimal) | IEC (Binary) |
| ------------ | ------------ |
| KB           | KiB          |
| MB           | MiB          |
| GB           | GiB          |
| TB           | TiB          |
| Base 10      | Base 2       |
| Powers of 10 | Powers of 2  |

**Important clarification:**

- 1 KB = 1,000 Bytes, NOT 1,024 Bytes.
- 1 KiB = 1,024 Bytes.
- 1 MB = 1,000,000 Bytes.
- 1 MiB = 1,048,576 Bytes.
- 1 GB = 1,000,000,000 Bytes.
- 1 GiB = 1,073,741,824 Bytes.

KB and KiB are different units. The same applies to MB/MiB, GB/GiB, and TB/TiB.

## 5. Real-World Example: 1 TB Hard Drive

Suppose you purchase a hard drive advertised as **1 TB**.

The manufacturer uses the SI decimal system:

1 TB = 1,000,000,000,000 Bytes

But if we convert this into binary units:

1 TB ≈ 931.32 GiB

Therefore, your computer may show approximately 931 GiB instead of 1,000 GiB.

**Why does this happen?**

Because storage manufacturers use decimal units (TB), while some operating systems display storage capacity using binary units (GiB), sometimes labeling them incorrectly as GB.

The storage is not missing. It is simply a difference in measurement systems.

## 6. Quick Revision

- Bit is the smallest unit of digital data.
- 1 Bit = 0 or 1.
- 1 Nibble = 4 Bits.
- 1 Byte = 8 Bits.
- SI uses Base 10.
- IEC uses Base 2.
- KB, MB, GB, TB belong to the SI system.
- KiB, MiB, GiB, TiB belong to the IEC system.
- 1 KB = 1,000 Bytes.
- 1 KiB = 1,024 Bytes.

## 7. Conclusion

Digital data units help us measure the amount of information stored and processed by computers.

Understanding the difference between decimal (SI) and binary (IEC) measurement systems is important for programmers because we frequently work with file sizes, memory, storage, and data transfer.
