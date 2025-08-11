/*
  Balance Index

  A balance index is an index where the sum of the elements to the left is equal
  to the sum of the elements to the right—excluding the value at the index itself.

  Return the index if such a point exists, otherwise return -1.
*/

const nums1 = [-2, 5, 7, 0, 3];
const expected1 = 2;

const nums2 = [9, 9];
const expected2 = -1;

/**
 * Finds the index in the array where the sum of all elements to the left
 * equals the sum of all elements to the right, excluding the value at the index.
 *
 * - Time: O(?).
 * - Space: O(?).
 *
 * @param {Array<number>} nums - The input array of numbers.
 * @returns {number} The balance index, or -1 if none exists.
 */
function balanceIndex(nums) {
  let totalSum = nums.reduce((sum, num) => sum + num, 0);
  let leftSum = 0;
  let rightSum = 0;
  for (let i = 1; i < nums.length; i++) {
    leftSum += nums[i - 1];
    rightSum = totalSum - leftSum - nums[i];
    if (leftSum === rightSum) return i;
  }
  return -1;
}
console.log(`${balanceIndex(nums1)} should equal ${expected1}`);
console.log(`${balanceIndex(nums2)} should equal ${expected2}`);

// function balanceIndex(nums) {
//   // your code here
//   // your code here
//   let totalSum = nums.reduce((sum, num) => sum + num, 0); // get total sum of array
//   let leftSum = 0; // track sum on the left of index
//   let rightSum = 0; // track sum on the right of index

//   for (let i = 1; i < nums.length; i++) { // start from second item
//     leftSum += nums[i - 1]; // add previous item to left sum
//     rightSum = totalSum - leftSum - nums[i]; // right = total - left - current item
//     if (leftSum === rightSum) return i; // if both sides match, return index
//   }

//   return -1; // no balance index found
// }
