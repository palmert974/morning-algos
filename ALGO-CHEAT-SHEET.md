# 📚 MORNING ALGORITHMS CHEAT SHEET

Quick reference for all algorithm patterns with starter templates + complete solutions

---

## 🔄 SORTING ALGORITHMS

### Bubble Sort
**Time:** Best O(n), Avg/Worst O(n²) | **Space:** O(1)
```javascript
// STARTER TEMPLATE
function bubbleSort(numbers) {
  // TODO: Implement bubble sort
  // Hint: Use nested loops or while loop with swap flag
  return numbers;
}

// COMPLETE SOLUTION
function bubbleSort(numbers) {
  let swapped;
  do {
    swapped = false;
    for (let i = 0; i < numbers.length - 1; i++) {
      if (numbers[i] > numbers[i + 1]) {
        [numbers[i], numbers[i + 1]] = [numbers[i + 1], numbers[i]];
        swapped = true;
      }
    }
  } while (swapped);
  return numbers;
}
```

### Merge Sort
**Time:** O(n log n) all cases | **Space:** O(n)
```javascript
// MERGE FUNCTION - STARTER
function merge(left, right) {
  // TODO: Initialize result array
  // TODO: While both arrays have elements:
  //   - Compare first elements
  //   - Add smaller to result
  //   - Remove it from its array
  // TODO: Add remaining elements
  return result;
}

// MERGE FUNCTION - COMPLETE
function merge(left, right) {
  let result = [];
  while (left.length && right.length) {
    if (left[0] < right[0]) {
      result.push(left.shift());
    } else {
      result.push(right.shift());
    }
  }
  return [...result, ...left, ...right];
}

// MERGESORT - STARTER
function mergeSort(numbers) {
  // TODO: Base case - array with 0 or 1 element
  // TODO: Find middle point
  // TODO: Split array into left and right halves
  // TODO: Recursively sort both halves and merge
}

// MERGESORT - COMPLETE
function mergeSort(numbers) {
  if (numbers.length <= 1) return numbers;
  
  const mid = Math.floor(numbers.length / 2);
  const left = numbers.slice(0, mid);
  const right = numbers.slice(mid);
  
  return merge(mergeSort(left), mergeSort(right));
}
```

### Quick Sort
**Time:** Best/Avg O(n log n), Worst O(n²) | **Space:** O(1)
```javascript
// PARTITION - STARTER
function partition(numbers = [], left = 0, right = numbers.length - 1) {
  // TODO: Choose pivot (often last element)
  // TODO: Track position for next smaller element
  // TODO: Loop through elements (except pivot):
  //   - If element < pivot, swap it forward
  // TODO: Place pivot in correct position
  // TODO: Return pivot's final index
}

// PARTITION - COMPLETE
function partition(numbers = [], left = 0, right = numbers.length - 1) {
  let pivotValue = numbers[right];
  let pivotIndex = left;
  
  for (let i = left; i < right; i++) {
    if (numbers[i] < pivotValue) {
      [numbers[pivotIndex], numbers[i]] = [numbers[i], numbers[pivotIndex]];
      pivotIndex++;
    }
  }
  
  [numbers[pivotIndex], numbers[right]] = [numbers[right], numbers[pivotIndex]];
  return pivotIndex;
}

// QUICKSORT - STARTER
function quickSort(numbers = [], left = 0, right = numbers.length - 1) {
  // TODO: Base case - check if left < right
  // TODO: Partition the array and get pivot index
  // TODO: Recursively sort left side (before pivot)
  // TODO: Recursively sort right side (after pivot)
  return numbers;
}

// QUICKSORT - COMPLETE
function quickSort(numbers = [], left = 0, right = numbers.length - 1) {
  if (left < right) {
    const pivotIdx = partition(numbers, left, right);
    quickSort(numbers, left, pivotIdx - 1);
    quickSort(numbers, pivotIdx + 1, right);
  }
  return numbers;
}
```

---

## 🔗 LINKED LIST ALGORITHMS

### Singly Linked List with Reverse
```javascript
class ListNode {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class SinglyLinkedList {
  constructor() {
    this.head = null;
  }
  
  // REVERSE - STARTER TEMPLATE
  reverse() {
    // TODO: Initialize three pointers
    let prev = null;
    let runner = this.head;
    let next = null;
    
    // TODO: Implement the while loop
    // Hint: In each iteration:
    // 1. Save next node
    // 2. Reverse current node's pointer
    // 3. Move prev and runner forward
    
    // TODO: After loop, update this.head
    
    return this;
  }
  
  // REVERSE - COMPLETE SOLUTION
  reverse() {
    let prev = null;
    let runner = this.head;
    
    while (runner !== null) {
      let next = runner.next;  // Save next
      runner.next = prev;      // Reverse pointer
      prev = runner;           // Move prev forward
      runner = next;           // Move runner forward
    }
    
    this.head = prev;  // Update head
    return this;
  }
  
  // Helper methods
  insertAtBack(data) {
    const newNode = new ListNode(data);
    if (!this.head) {
      this.head = newNode;
      return this;
    }
    let runner = this.head;
    while (runner.next) {
      runner = runner.next;
    }
    runner.next = newNode;
    return this;
  }
  
  insertAtBackMany(vals) {
    for (const val of vals) {
      this.insertAtBack(val);
    }
    return this;
  }
  
  toArr() {
    const arr = [];
    let runner = this.head;
    while (runner) {
      arr.push(runner.data);
      runner = runner.next;
    }
    return arr;
  }
  
  removeBack() {
    if (!this.head) return null;
    if (!this.head.next) {
      const removed = this.head.data;
      this.head = null;
      return removed;
    }
    let runner = this.head;
    while (runner.next.next) {
      runner = runner.next;
    }
    const removed = runner.next.data;
    runner.next = null;
    return removed;
  }
  
  contains(val) {
    let current = this.head;
    while (current) {
      if (current.data === val) return true;
      current = current.next;
    }
    return false;
  }
  
  secondToLast() {
    let runner = this.head;
    if (!runner || !runner.next) return null;
    while (runner.next.next) {
      runner = runner.next;
    }
    return runner.data;
  }
  
  removeVal(val) {
    if (!this.head) return false;
    if (this.head.data === val) {
      this.head = this.head.next;
      return true;
    }
    let runner = this.head;
    while (runner.next) {
      if (runner.next.data === val) {
        runner.next = runner.next.next;
        return true;
      }
      runner = runner.next;
    }
    return false;
  }
  
  average() {
    if (!this.head) return 0;
    let runner = this.head;
    let count = 0;
    let total = 0;
    while (runner) {
      count++;
      total += runner.data;
      runner = runner.next;
    }
    return total / count;
  }
}
```

---

## 🔍 SEARCHING ALGORITHMS

### Binary Search
```javascript
// RECURSIVE VERSION
function binarySearchRecursive(sortedNums, searchNum, left = 0, right = sortedNums.length - 1) {
  if (left > right) return false;
  
  const mid = Math.floor((left + right) / 2);
  
  if (sortedNums[mid] === searchNum) return true;
  
  if (sortedNums[mid] > searchNum) {
    return binarySearchRecursive(sortedNums, searchNum, left, mid - 1);
  } else {
    return binarySearchRecursive(sortedNums, searchNum, mid + 1, right);
  }
}

// ITERATIVE VERSION
function binarySearch(sortedNumbers, searchNum) {
  let left = 0;
  let right = sortedNumbers.length - 1;
  
  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    
    if (sortedNumbers[mid] === searchNum) {
      return true;
    } else if (sortedNumbers[mid] > searchNum) {
      right = mid - 1;
    } else {
      left = mid + 1;
    }
  }
  
  return false;
}
```

---

## 📝 STRING ALGORITHMS

### String Encode/Decode
```javascript
// ENCODE - Compress consecutive characters
function stringEncode(str) {
  let temp = "";
  let counter = 1;
  
  for (let i = 0; i < str.length; i++) {
    if (str[i] === str[i + 1]) {
      counter++;
    } else {
      temp += `${str[i]}${counter}`;
      counter = 1;
    }
  }
  
  return temp.length < str.length ? temp : str;
}

// DECODE - Expand encoded string
function stringDecode(str) {
  let result = "";
  let i = 0;
  
  while (i < str.length) {
    let char = str[i];
    i++;
    let n = "";
    
    while (i < str.length && !isNaN(str[i])) {
      n += str[i];
      i++;
    }
    
    result += char.repeat(Number(n));
  }
  
  return result;
}
```

### Word Manipulation
```javascript
// Reverse letters in each word, keep word order
function reverseWords(str) {
  let words = str.split(" ");
  let result = "";
  
  for (let i = 0; i < words.length; i++) {
    for (let j = words[i].length - 1; j >= 0; j--) {
      result += words[i][j];
    }
    if (i < words.length - 1) {
      result += " ";
    }
  }
  
  return result;
}

// Reverse order of words, not letters
function reverseWordOrder(wordsStr) {
  let words = wordsStr.split(" ");
  let result = "";
  
  for (let i = words.length - 1; i >= 0; i--) {
    if (words[i] !== "") {
      result += words[i] + " ";
    }
  }
  
  return result.trim();
}

// Create acronym from first letters
function acronymize(wordsStr) {
  let words = wordsStr.trim().split(/\s+/);
  let firstLetters = "";
  
  for (let word of words) {
    if (word) {
      firstLetters += word.charAt(0).toUpperCase();
    }
  }
  
  return firstLetters;
}

// Check if two strings are anagrams
function isAnagram(s1, s2) {
  s1 = s1.replace(/\s/g, '').toLowerCase();
  s2 = s2.replace(/\s/g, '').toLowerCase();
  
  if (s1.length !== s2.length) return false;
  
  const freq = {};
  for (let char of s1) {
    freq[char] = (freq[char] || 0) + 1;
  }
  
  for (let char of s2) {
    if (!freq[char]) return false;
    freq[char]--;
  }
  
  return true;
}
```

---

## ✅ VALIDATION ALGORITHMS

### Parentheses & Braces
```javascript
// Check if parentheses are balanced
function parensValid(str) {
  let opening = 0;
  
  for (let i = 0; i < str.length; i++) {
    if (str[i] === "(") opening++;
    if (str[i] === ")") opening--;
    if (opening < 0) return false;
  }
  
  return opening === 0;
}

// Check if (), [], {} are all balanced
function bracesValid(str) {
  const stack = [];
  const pairs = {
    '(': ')',
    '[': ']',
    '{': '}'
  };
  
  for (let char of str) {
    if (char in pairs) {
      stack.push(char);
    } else if (Object.values(pairs).includes(char)) {
      if (stack.length === 0 || pairs[stack.pop()] !== char) {
        return false;
      }
    }
  }
  
  return stack.length === 0;
}
```

---

## 📊 ARRAY ALGORITHMS

### Balance Algorithms
```javascript
// Find if sum of left equals sum of right
function balancePoint(nums) {
  let totalSum = nums.reduce((sum, num) => sum + num, 0);
  let leftSum = 0;
  
  for (let i = 0; i < nums.length - 1; i++) {
    leftSum += nums[i];
    let rightSum = totalSum - leftSum;
    if (leftSum === rightSum) return true;
  }
  
  return false;
}

// Find index where left sum equals right sum (excluding index)
function balanceIndex(nums) {
  let totalSum = nums.reduce((sum, num) => sum + num, 0);
  let leftSum = 0;
  
  for (let i = 0; i < nums.length; i++) {
    let rightSum = totalSum - leftSum - nums[i];
    if (leftSum === rightSum) return i;
    leftSum += nums[i];
  }
  
  return -1;
}
```

### Array Manipulation
```javascript
// Remove duplicates from sorted array
function dedupeSorted(nums) {
  if (nums.length === 0) return [];
  
  const result = [nums[0]];
  
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] !== nums[i - 1]) {
      result.push(nums[i]);
    }
  }
  
  return result;
}

// Find first integer that appears only once
function firstNonRepeated(nums) {
  let counts = {};
  
  for (let i = 0; i < nums.length; i++) {
    counts[nums[i]] = (counts[nums[i]] || 0) + 1;
  }
  
  for (let i = 0; i < nums.length; i++) {
    if (counts[nums[i]] === 1) {
      return nums[i];
    }
  }
  
  return null;
}

// Find missing integer in sequence
function missingValue(unorderedNums) {
  if (unorderedNums.length === 0) return null;
  
  let min = Math.min(...unorderedNums);
  let max = Math.max(...unorderedNums);
  let expectedLength = max - min + 1;
  
  if (expectedLength === unorderedNums.length) {
    return null;
  }
  
  for (let i = min; i <= max; i++) {
    if (!unorderedNums.includes(i)) {
      return i;
    }
  }
  
  return null;
}

// Find length of longest consecutive sequence
function longestConsecutive(nums) {
  if (nums.length === 0) return 0;
  
  const numSet = new Set(nums);
  let maxStreak = 0;
  
  for (let num of numSet) {
    if (!numSet.has(num - 1)) {
      let currentNum = num;
      let currentStreak = 1;
      
      while (numSet.has(currentNum + 1)) {
        currentNum++;
        currentStreak++;
      }
      
      maxStreak = Math.max(maxStreak, currentStreak);
    }
  }
  
  return maxStreak;
}

// Reverse array in-place
function reverseArr(items) {
  if (items.length <= 1) return items;
  
  let left = 0;
  let right = items.length - 1;
  
  while (left < right) {
    [items[left], items[right]] = [items[right], items[left]];
    left++;
    right--;
  }
  
  return items;
}
```

---

## 🔁 RECURSIVE ALGORITHMS

### Math Recursion
```javascript
// Calculate factorial
function factorial(n) {
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}

// Return nth Fibonacci number
function fibonacci(num) {
  if (num <= 1) return num;
  return fibonacci(num - 1) + fibonacci(num - 2);
}

// Sum all integers from 1 to n
function recursiveSigma(num) {
  if (num <= 0) return 0;
  if (Math.floor(num) === 1) return 1;
  return Math.floor(num) + recursiveSigma(Math.floor(num) - 1);
}

// Sum all array elements recursively
function recursiveSumArr(nums) {
  if (nums.length === 0) return 0;
  if (nums.length === 1) return nums[0];
  return nums[nums.length - 1] + recursiveSumArr(nums.slice(0, -1));
}
```

---

## 🧮 UTILITY ALGORITHMS

### Array Utilities
```javascript
// Flatten 2D array to 1D
function flatten2dArray(arr2d) {
  let result = [];
  for (let i = 0; i < arr2d.length; i++) {
    for (let j = 0; j < arr2d[i].length; j++) {
      result.push(arr2d[i][j]);
    }
  }
  return result;
}

// Custom array join implementation
function join(arr, separator = ", ") {
  let result = "";
  for (let i = 0; i < arr.length; i++) {
    result += arr[i];
    if (i < arr.length - 1) {
      result += separator;
    }
  }
  return result;
}

// Format page numbers as ranges
function bookIndex(arr) {
  let result = "";
  let i = 0;
  
  while (i < arr.length) {
    let low = arr[i];
    let high = arr[i];
    
    while (arr[i] + 1 === arr[i + 1]) {
      high = arr[i + 1];
      i++;
    }
    
    if (low !== high) {
      result += `${low}-${high}`;
    } else {
      result += `${low}`;
    }
    
    if (i < arr.length - 1) {
      result += ", ";
    }
    i++;
  }
  
  return result;
}
```

---

## 🧪 TEST ALL ALGORITHMS

```javascript
function testAlgorithms() {
  console.log("=== TESTING ALGORITHMS ===\n");
  
  // Test Sorting
  console.log("SORTING:");
  console.log("Bubble Sort:", bubbleSort([9, 2, 5, 6, 4, 3, 7, 10, 1, 8]));
  console.log("Merge Sort:", mergeSort([9, 2, 5, 6, 4, 3, 7, 10, 1, 8]));
  console.log("Quick Sort:", quickSort([9, 2, 5, 6, 4, 3, 7, 10, 1, 8]));
  
  // Test Linked List
  console.log("\nLINKED LIST:");
  const list = new SinglyLinkedList();
  list.insertAtBackMany([1, 2, 3, 4, 5]);
  console.log("Original:", list.toArr());
  list.reverse();
  console.log("Reversed:", list.toArr());
  
  // Test Searching
  console.log("\nSEARCHING:");
  console.log("Binary Search for 5:", binarySearch([1, 3, 5, 7, 9], 5));
  console.log("Binary Search for 4:", binarySearch([1, 3, 5, 7, 9], 4));
  
  // Test Strings
  console.log("\nSTRINGS:");
  console.log("Encode 'aaabbcddd':", stringEncode("aaabbcddd"));
  console.log("Decode 'a3b2c1d3':", stringDecode("a3b2c1d3"));
  console.log("Reverse Words 'hello world':", reverseWords("hello world"));
  console.log("Is Anagram 'listen', 'silent':", isAnagram('listen', 'silent'));
  
  // Test Arrays
  console.log("\nARRAYS:");
  console.log("Balance Point [1,2,3,4,10]:", balancePoint([1, 2, 3, 4, 10]));
  console.log("First Non-Repeated [3,5,4,3,4,6,5]:", firstNonRepeated([3, 5, 4, 3, 4, 6, 5]));
  console.log("Longest Consecutive [100,4,200,1,3,2]:", longestConsecutive([100, 4, 200, 1, 3, 2]));
  
  // Test Recursion
  console.log("\nRECURSION:");
  console.log("Factorial(5):", factorial(5));
  console.log("Fibonacci(8):", fibonacci(8));
  console.log("Recursive Sigma(5):", recursiveSigma(5));
  
  console.log("\n=== ALL TESTS COMPLETE ===");
}

// Run tests
testAlgorithms();
```

---

## 📌 QUICK TIPS

### Time Complexity Guide
- **O(1)** - Constant: Direct access, single operation
- **O(log n)** - Logarithmic: Binary search, divide & conquer
- **O(n)** - Linear: Single loop, array traversal
- **O(n log n)** - Linearithmic: Efficient sorting (merge, quick)
- **O(n²)** - Quadratic: Nested loops, simple sorting
- **O(2ⁿ)** - Exponential: Recursive fibonacci (bad!)

### Space Complexity Guide
- **O(1)** - Constant: Fixed variables, in-place operations
- **O(n)** - Linear: New array/object proportional to input
- **O(log n)** - Logarithmic: Recursive call stack (binary search)

### Common Patterns
1. **Two Pointers**: Start/end pointers moving toward each other
2. **Sliding Window**: Track subset of array elements
3. **Hash Maps**: Track frequency/counts
4. **Stack**: Matching brackets, undo operations
5. **Recursion**: Break problem into smaller subproblems
6. **Divide & Conquer**: Split, solve, combine (merge sort)

## 🆕 RECENT ADDITIONS (LAST 2 WEEKS)

### Reverse String
**Time:** O(n) | **Space:** O(n)
```javascript
// STARTER TEMPLATE (Two Pointers)
function reverseString(str) {
  // TODO: Convert to array and swap characters from ends toward center
  // Hints:
  // - Use two indexes, left and right
  // - Swap, then move inward until they cross
  return str;
}

// COMPLETE SOLUTION (Two Pointers)
function reverseString(str) {
  const arr = str.split("");
  let left = 0;
  let right = arr.length - 1;
  while (left < right) {
    [arr[left], arr[right]] = [arr[right], arr[left]];
    left++;
    right--;
  }
  return arr.join("");
}

// ALTERNATIVE USING SLL (from your reverse-string.mjs)
// Requires SinglyLinkedList from the Linked List section
function reverseStringUsingSLL(str) {
  const list = new SinglyLinkedList();
  for (const ch of str) list.insertAtBack(ch);
  list.reverse();
  let out = "";
  let runner = list.head;
  while (runner) { out += runner.data; runner = runner.next; }
  return out;
}
```

### Binary Search Tree (BST) Basics
**Time (avg):** insert/search O(log n) | **Worst:** O(n) | **Space:** O(n)
```javascript
// NODE
class BSTNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

// STARTER TEMPLATE
class BinarySearchTree {
  constructor() {
    this.root = null;
  }

  // TODO: Insert value recursively
  insert(value) {
    // this.root = this.#insertRec(this.root, value);
  }

  // TODO: Returns true if value is found
  contains(value) {
    // return this.#containsRec(this.root, value);
  }

  // TODO: Return smallest / largest value
  min() {}
  max() {}

  // Optional: In-order traversal → sorted values
  inOrder() {}
}

// COMPLETE SOLUTION (Core Ops)
class BinarySearchTreeComplete {
  constructor() { this.root = null; }

  insert(value) { this.root = this.#ins(this.root, value); }
  #ins(node, value) {
    if (node === null) return new BSTNode(value);
    if (value < node.value) node.left = this.#ins(node.left, value);
    else if (value > node.value) node.right = this.#ins(node.right, value);
    return node; // ignore duplicates
  }

  contains(value) { return this.#has(this.root, value); }
  #has(node, value) {
    if (node === null) return false;
    if (node.value === value) return true;
    return value < node.value
      ? this.#has(node.left, value)
      : this.#has(node.right, value);
  }

  min() {
    if (!this.root) return null;
    let cur = this.root;
    while (cur.left) cur = cur.left;
    return cur.value;
  }

  max() {
    if (!this.root) return null;
    let cur = this.root;
    while (cur.right) cur = cur.right;
    return cur.value;
  }

  inOrder() {
    const out = [];
    (function walk(n){ if(!n) return; walk(n.left); out.push(n.value); walk(n.right); })(this.root);
    return out;
  }
}
```

---

Updated: 2025 | Your Morning Algo Reference 🚀
