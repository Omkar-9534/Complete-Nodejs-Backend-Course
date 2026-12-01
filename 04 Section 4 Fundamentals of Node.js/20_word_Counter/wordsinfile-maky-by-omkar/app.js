#!/usr/bin/env node

import { readFile } from "node:fs/promises";

const filePath = process.argv[2];
const searchWords = process.argv.slice(3);

if (!filePath) {
  console.log("Usage: wordpulse <filePath> [words...]");
  process.exit(1);
}

try {
  const fileContent = await readFile(filePath, "utf-8");

  const wordInFile = fileContent.toLowerCase().split(/\W+/).filter(Boolean);

  const wordCount = {};

  wordInFile.forEach((word) => {
    wordCount[word] = (wordCount[word] || 0) + 1;
  });

  if (searchWords.length > 0) {
    const result = {};

    searchWords.forEach((word) => {
      word = word.toLowerCase();
      result[word] = wordCount[word] || 0;
    });

    console.log(result);
  } else {
    console.log(wordCount);
  }
} catch (error) {
  console.error(`Error: ${error.message}`);
  process.exit(1);
}
