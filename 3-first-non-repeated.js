/*
  Given an array of integers, return the first integer that appears only once.

  If multiple integers are non-repeated, return the one that appears first.

  If there are no non-repeated integers, return null.
*/

const numsA = [3, 5, 4, 3, 4, 6, 5];
const expectedA = 6;

const numsB = [3, 5, 5];
const expectedB = 3;

const numsC = [3, 3, 5];
const expectedC = 5;

const numsD = [5];
const expectedD = 5;

const numsE = [];
const expectedE = null;

const numsF = [3, 5, 4, 3, 6, 5];
const expectedF = 4;

/**
 * Returns the first non-repeated integer in the array.
 * Time: O(n)
 * Space: O(n)
 * @param {number[]} nums
 * @returns {number|null}
 */
// function firstNonRepeated(nums) {
//   let counts = {}; // value -> count
//   for (let i = 0; i < nums.length; i++)
//     counts[nums[i]] = (counts[nums[i]] || 0) + 1; // count
//   for (let i = 0; i < nums.length; i++)
//     if (counts[nums[i]] === 1) return nums[i]; //
//   return null; // none
// }

function firstNonRepeated(nums) {
  let values = {};
  for (let i = 0; i < nums.length; i++) {
    values[nums[i]] = values[nums[i]] ? [...values[nums[i]], i] : [i];
  }
  let min = Infinity;
  for (let key in values) {
    if (values[key].length === 1 && values[key][0] < min) {
      min = values[key][0];
    }
  }

  if (min < nums.length) {
    return nums[min];
  }
  return null;
}
console.log("Test A:", firstNonRepeated(numsA) === expectedA);
console.log("Test B:", firstNonRepeated(numsB) === expectedB);
console.log("Test C:", firstNonRepeated(numsC) === expectedC);
console.log("Test D:", firstNonRepeated(numsD) === expectedD);
console.log("Test E:", firstNonRepeated(numsE) === expectedE);
