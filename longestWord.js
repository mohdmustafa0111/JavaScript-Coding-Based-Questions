//* ---------------------------------------------------------
//* Programming Question: Longest Word in a String
//* ---------------------------------------------------------

//? Q: Write a function findLongestWord that takes a string as input and returns the longest word in the string. If there are multiple longest words, return the first one encountered.

//* Constraints:
//? The input string may contain alphabetic characters, digits, spaces, and punctuation.
//? The input string is non-empty.
//? The input string may contain multiple words separated by spaces.

//* Note:
//? If the input string is empty or contains only whitespace, the function should return an false.
//? The function should ignore leading and trailing whitespace when determining the longest word.

function findLongestWord(str) {
  // Remove leading/trailing spaces
  str = str.trim();

  // If string becomes empty, return false
  if (str === "") return false;

  // Split into words
  const words = str.split(/\s+/);

  // let longest = "";

  // // Loop using forEach
  // words.forEach((word) => {
  //   if (word.length > longest.length) {
  //     longest = word;
  //   }
  // });

  // Use reduce to find the longest word
  const longest = words.reduce((acc, curr) => {
    return curr.length > acc.length ? curr : acc;
  }, "");

  return longest;
}

console.log(
  findLongestWord("The colorful birds sang a song to the morning sun.")
);
