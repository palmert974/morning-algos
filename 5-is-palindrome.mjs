/*
  String: Is Palindrome

  Create a function that returns a boolean whether the string is a strict palindrome.
    - palindrome = string that is same forwards and backwards

  Do not ignore spaces, punctuation and capitalization
 */

const str1 = "a x a";
const expected1 = true;

const str2 = "racecar";
const expected2 = true;

const str3 = "Dud";
const expected3 = false;

const str4 = "oho!";
const expected4 = false;

/**
 * Determines if the given str is a palindrome (same forwards and backwards).
 * - Time: O(?).
 * - Space: O(?).
 * @param {string} str
 * @returns {boolean} Whether the given str is a palindrome or not.
 */
function isPalindrome(str) {
  return str == str.split("").reverse().join("");

  // Function to check if a string is a palindrome (same forwards and backwards)
  function isPalindrome(str) {
    // Split the string into an array of characters, reverse the array,
    // join it back into a string, and compare to the original
    return str == str.split("").reverse().join("");
  }

  // let i = 0;
  // let j = str.length - 1;

  // while (i < j) {
  //   if (str[i] !== str[j]) {
  //     return false;
  //   }
  //   i++;
  //   j--;
  // }

  return true;
}

console.log(`${isPalindrome(str1)} should equal ${expected1}`);
console.log(`${isPalindrome(str2)} should equal ${expected2}`);
console.log(`${isPalindrome(str3)} should equal ${expected3}`);
console.log(`${isPalindrome(str4)} should equal ${expected4}`);

export { isPalindrome };
