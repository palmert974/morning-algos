/*
  Rotate String
  Write a function that takes a string and a non-negative
  integer, and rotates the string’s characters to the right
  by the given amount. Characters shifted off the end wrap
  around to the front.
*/

const str = "Hello World";

const rotateAmnt1 = 0;
const expected1 = "Hello World";

const rotateAmnt2 = 1;
const expected2 = "dHello Worl";

const rotateAmnt3 = 2;
const expected3 = "ldHello Wor";

const rotateAmnt4 = 4;
const expected4 = "orldHello W";

const rotateAmnt5 = 13;
const expected5 = "ldHello Wor"; // length is 11
/*
  Explanation: 13 is 2 more than the string length (11), so it
  behaves the same as rotating by 2 characters—full rotations
  return the string to its original order.
*/

/**
 * Rotates the characters of a string to the right by the given amount.
 * Characters that move past the end wrap around to the beginning.
 * - Time: O(?).
 * - Space: O(?).
 * @param {string} str
 * @param {number} amnt The amount of characters in the given str to
 * rotate to the right.
 * @returns {string} The string rotated by the given amount.
 */
function rotateStr(str, amnt) {
  //Your code here
  let result = "";
  if (str.length <= amnt) {
    amnt %= str.length;
  }
  for (let i = str.length - amnt; i < str.length; i++) {
    result += str[i];
  }
  for (let i = 0; i < str.length - amnt; i++) {
    result += str[i];
  }
  return result;
}


// function rotateStr(str, amnt) {                          // Rotate the string to the right by `amnt` characters

//   let result = "";                                       // Start with an empty string to build the rotated result

//   if (str.length <= amnt) {                              // If the rotate amount is longer than the string itself,
//     amnt %= str.length;                                  // wrap it using modulo so it stays within bounds
//   }

//   for (let i = str.length - amnt; i < str.length; i++) { // Loop through the last `amnt` characters of the string
//     result += str[i];                                    // Add those characters to the beginning of the result
//   }

//   for (let i = 0; i < str.length - amnt; i++) {          // Then loop through the remaining characters (the front part)
//     result += str[i];                                    // Add those to the end of the result
//   }

//   return result;                                         // Return the final rotated string
// }



console.log(`${rotateStr(str, rotateAmnt1)} should equal ${expected1}`);
console.log(`${rotateStr(str, rotateAmnt2)} should equal ${expected2}`);
console.log(`${rotateStr(str, rotateAmnt3)} should equal ${expected3}`);
console.log(`${rotateStr(str, rotateAmnt4)} should equal ${expected4}`);
console.log(`${rotateStr(str, rotateAmnt5)} should equal ${expected5}`);

export { rotateStr };
