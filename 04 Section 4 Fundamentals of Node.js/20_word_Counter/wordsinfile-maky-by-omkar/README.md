# WordPulse ⚡

**A lightweight Node.js CLI tool to count words in files and analyze word frequency.**

WordPulse helps you count all words in a text file or find the frequency of specific words directly from your terminal.

## ✨ Features

- Count all words in a text file.
- Search for a single word or multiple words.
- Case-insensitive word counting (`The`, `the`, and `THE` are treated equally).
- Returns `0` when a searched word is not found.
- Simple and fast command-line interface.
- No external dependencies.

## 📦 Usage

### Using npx (No installation required)

```bash
npx wordpulse file.txt
```

### Count all words

```bash
npx wordpulse file.txt
```

### Count a specific word

```bash
npx wordpulse file.txt networking
```

### Count multiple words

```bash
npx wordpulse file.txt networking cloud data
```

## 📊 Output Examples

**Count a single word:**

```js
{
  networking: 6;
}
```

**Count multiple words:**

```js
{
  networking: 6,
  cloud: 2,
  data: 4
}
```

**Count all words:**

```js
{
  networking: 6,
  is: 4,
  the: 10,
  process: 1,
  // ... more words
}
```

## 🌍 Global Installation (Optional)

Install WordPulse globally:

```bash
npm install -g wordpulse
```

Then use it directly:

```bash
wordpulse file.txt networking
```

## ⚙️ Requirements

- Node.js
- npm

## 👨‍💻 Author

**Omkar**

- npm: [wordpulse](https://www.npmjs.com/package/wordpulse)

## 📄 License

This project is licensed under the [MIT License](LICENSE).
