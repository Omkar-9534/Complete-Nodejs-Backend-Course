# Section 5: Data Representation in Computing

## Lecture 8 – Binary Data on Physical Level

## 1. Introduction

Computers store and transfer all digital data in binary form (0s and 1s).

But how are these 0s and 1s physically stored or transferred?

At the physical level, computers use different technologies such as:

- Magnetic storage
- Electrical charge
- Light signals
- Electromagnetic waves

Historically, data storage technologies have evolved from older physical storage mediums to modern HDDs and SSDs.

## 2. Two Main Categories

There are two major operations involving digital data:

1. **Data Storage:** Saving data for future use.
2. **Data Transfer:** Sending data from one device or location to another.

---

## 3. Data Storage

Data storage means keeping digital information in a physical medium so that it can be accessed later.

Different technologies are used to store binary data.

### A. Hard Disk Drive (HDD)

An HDD is a traditional storage device that uses magnetic technology to store data.

**How does it work?**

- An HDD contains circular magnetic disks called **platters**.
- Data is stored by changing the magnetic orientation of tiny regions on the platters.
- A read/write head reads and writes the stored information.
- These magnetic patterns are interpreted as binary data (0s and 1s).

**Important terms:**

- **Platter:** Circular magnetic disk where data is stored.
- **Read/Write Head:** Reads and writes information on the platter.
- **RPM (Revolutions Per Minute):** Indicates how many times the disk rotates in one minute.

Common HDD speeds:

- 5400 RPM
- 7200 RPM

**Characteristics of HDD:**

- Contains moving mechanical parts.
- Generally cheaper than SSDs.
- Usually offers more storage at a lower price.
- Produces some mechanical noise.
- More vulnerable to physical damage due to moving parts.
- Generally slower than SSDs.

### B. Solid State Drive (SSD)

An SSD is a modern storage device that uses flash memory to store data.

**How does it work?**

- SSDs use NAND flash memory chips.
- Data is stored using electrical charge in memory cells.
- These cells represent binary information.
- SSDs do not require spinning disks or mechanical read/write heads.

**Characteristics of SSD:**

- No moving mechanical parts.
- Faster than traditional HDDs.
- Silent operation.
- Generally more resistant to physical shocks.
- Usually more expensive per GB than HDDs.

### HDD vs SSD

| Feature      | HDD                               | SSD                     |
| ------------ | --------------------------------- | ----------------------- |
| Technology   | Magnetic storage                  | Flash memory            |
| Moving Parts | Yes                               | No                      |
| Speed        | Generally slower                  | Generally faster        |
| Noise        | Some mechanical noise             | Silent                  |
| Price per GB | Lower                             | Higher                  |
| Durability   | More sensitive to physical shocks | Better shock resistance |

---

## 4. Data Transfer

Data transfer means sending digital information from one device to another.

There are two major ways to transfer data:

### A. Wired Communication

Wired communication uses physical cables to transfer information.

**1. Copper Wires**

- Use electrical signals to transfer data.
- Different voltage levels or signal patterns represent binary information.
- The receiver interprets these electrical signals as 0s and 1s.

**2. Fiber Optic Cables**

- Use light signals to transfer data.
- Data is encoded using patterns of light pulses.
- Light pulses and their absence can represent binary information in a simple model.
- They support high-speed data transmission over long distances.

### B. Wireless Communication

Wireless communication transfers data without physical cables.

It uses **Electromagnetic (EM) Waves**, such as radio waves.

Examples:

- Wi-Fi
- Bluetooth
- Mobile networks

**How does it work?**

Digital data is encoded into electromagnetic signals using different modulation techniques.

These techniques can change:

- Amplitude
- Frequency
- Phase

The receiver detects and decodes these signals to recover the original binary data.

---

## 5. How Are Images, Videos, Music and Text Stored?

An important concept:

Computers do not physically store images, videos, music or documents in the same way humans understand them.

At the physical level, everything is represented using binary data (0s and 1s).

Different file formats define how that binary data should be interpreted.

Examples:

| File Type | Common Formats  |
| --------- | --------------- |
| Images    | `.png`, `.jpg`  |
| Videos    | `.mp4`, `.mov`  |
| Audio     | `.mp3`, `.wav`  |
| Text      | `.txt`, `.docx` |

**Example:**

When you save an image as `photo.jpg`:

1. The image is converted into binary data according to its file format.
2. The binary data is stored on an HDD or SSD.
3. When you open the image, software reads and decodes the binary data.
4. The software displays the image on your screen.

Therefore, the physical storage contains binary data, while the file format defines how software interprets it.

---

## 6. What Is a Bit?

**Bit** stands for **Binary Digit**.

- It is the smallest basic unit of digital information.
- A bit can have only two possible values: `0` or `1`.

Examples:

- `0` = One binary state
- `1` = Another binary state

8 bits = 1 byte.

---

## 7. Quick Revision

- Computers store digital information in binary form (0s and 1s).
- Data storage means saving information.
- Data transfer means sending information.
- HDD uses magnetic storage technology
