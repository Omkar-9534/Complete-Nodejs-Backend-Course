import { readFile } from "fs/promises";

const filePath = process.argv[2];
const searchWords = process.argv.slice(3);

const fileContent = await readFile(filePath, "utf-8");

const wordInFile = fileContent.toLowerCase().split(/\W+/).filter(Boolean);

const wordCount = {};

wordInFile.forEach((word) => {
  wordCount[word] = (wordCount[word] || 0) + 1;
});

// If specific words are passed, show only their counts
if (searchWords.length > 0) {
  const result = {};

  searchWords.forEach((word) => {
    word = word.toLowerCase();
    result[word] = wordCount[word] || 0;
  });

  console.log(result);
} else {
  // If no words are passed, show the complete word count
  console.log(wordCount);
}