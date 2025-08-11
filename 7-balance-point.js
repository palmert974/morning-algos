/*
  Balance Point

  A balance point occurs BETWEEN two indices if the sum of the values to the
  left equals the sum of the values to the right.

  Return true if such a point exists in the array, otherwise return false.
*/

const nums1 = [1, 2, 3, 4, 10];
const expected1 = true;
// Explanation: Balance point is between indices 3 and 4

const nums2 = [1, 2, 4, 2, 1];
const expected2 = false;

/**
 * Determines whether a balance point exists BETWEEN any two indices in the array,
 * where the sum of elements to the left equals the sum of elements to the right.
 *
 * - Time: O(?).
 * - Space: O(?).
 *
 * @param {Array<number>} nums - The input array of numbers.
 * @returns {boolean} True if a balance point exists, otherwise false.
 */
function balancePoint(nums) {
  // your code here
  let totalSum = nums.reduce((sum, num) => sum + num, 0);
  let leftSum = 0;
  let rightSum = 0;
  for (let i = 0; i < nums.length - 1; i++) {
    leftSum += nums[i];
    rightSum = totalSum - leftSum;
    if (leftSum === rightSum) return true;
  }
  return false;
}
console.log(`${balancePoint(nums1)} should equal ${expected1}`);
console.log(`${balancePoint(nums2)} should equal ${expected2}`);

// function balancePoint(nums) {
//   // your code here
//   let totalSum = nums.reduce((sum, num) => sum + num, 0); // sum all elements in array
//   let leftSum = 0; // initialize left side sum
//   let rightSum = 0; // initialize right side sum

//   for (let i = 0; i < nums.length - 1; i++) { // loop until second-to-last index
//     leftSum += nums[i]; // add current number to left sum
//     rightSum = totalSum - leftSum; // right sum is what's left of total
//     if (leftSum === rightSum) return true; // if both sides equal, return true
//   }

//   return false; // no balance point found
// }
