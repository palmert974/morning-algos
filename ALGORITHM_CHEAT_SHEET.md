# Morning Algorithm Cheat Sheet

## Sorting Algorithms

### 1. Bubble Sort (`bubbleSort`)
**Description:** Compares adjacent elements and swaps if needed, repeatedly passes through array
**Time Complexity:** Best O(n), Average/Worst O(n²)
**Space Complexity:** O(1)
**Snippet:** `!bubbleSort`

### 2. Selection Sort (`selectionSort`)
**Description:** Finds minimum element and places at beginning, repeats for remaining elements
**Time Complexity:** O(n²) for all cases
**Space Complexity:** O(1)
**Snippet:** `!selectionSort`

## String Manipulation

### 3. String Encode (`stringEncode`)
**Description:** Compresses consecutive characters into character + count format
**Example:** "aaabbc" → "a3b2c1"
**Snippet:** `!stringEncode`

### 4. String Decode (`stringDecode`)
**Description:** Expands encoded string back to original format
**Example:** "a3b2c1" → "aaabbc"
**Snippet:** `!stringDecode`

### 5. Reverse Words (`reverseWords`)
**Description:** Reverses letters in each word while maintaining word order
**Example:** "hello world" → "olleh dlrow"
**Snippet:** `!reverseWords`

### 6. Acronymize (`acronymize`)
**Description:** Creates acronym from first letter of each word
**Example:** "object oriented programming" → "OOP"
**Snippet:** `!acronymize`

### 7. Book Index (`bookIndex`)
**Description:** Formats page numbers as ranges for consecutive pages
**Example:** [1, 2, 3, 7, 9] → "1-3, 7, 9"
**Snippet:** `!bookIndex`

### 27. Reverse Word Order (`reverseWordOrder`)
**Description:** Reverses the order of words in a string (not the letters)
**Example:** "This is a test" → "test a is This"
**Snippet:** `!reverseWordOrder`

### 28. Build Character Frequency (`buildCharFrequency`)
**Description:** Builds frequency map of characters in string (case-insensitive, ignores spaces)
**Time Complexity:** O(n)
**Example:** "hello world" → {h:1, e:1, l:3, o:2, w:1, r:1, d:1}
**Snippet:** `!buildCharFrequency`

### 29. Is Anagram (`isAnagram`)
**Description:** Checks if two strings are anagrams of each other
**Time Complexity:** O(n)
**Space Complexity:** O(n)
**Example:** "listen" and "silent" → true
**Snippet:** `!isAnagram`

## Validation Algorithms

### 8. Parentheses Valid (`parensValid`)
**Description:** Checks if parentheses are properly matched and ordered
**Example:** "Y(3(p)p(3)r)s" → true
**Snippet:** `!parensValid`

### 9. Braces Valid (`bracesValid`)
**Description:** Validates proper matching of (), [], and {} brackets
**Example:** "W(a{t}s[o(n{ c}o)m]e )" → true
**Snippet:** `!bracesValid`

## Search Algorithms

### 21. Binary Search (Non-Recursive) (`binarySearchIterative`)
**Description:** Efficiently searches sorted array using divide-and-conquer without recursion
**Time Complexity:** O(log n)
**Space Complexity:** O(1)
**Example:** `[1, 3, 5, 6]` searching for 4 → false
**Snippet:** `!binarySearchIterative`

## Array Algorithms

### 10. Join Array (`join`)
**Description:** Joins array elements with custom separator
**Example:** [1, 2, 3] with ", " → "1, 2, 3"
**Snippet:** `!joinArray`

### 11. Flatten 2D Array (`flatten2dArray`)
**Description:** Converts 2D array to 1D while preserving order
**Example:** [[1, 2], [3, 4]] → [1, 2, 3, 4]
**Snippet:** `!flatten2d`

### 12. Sum Array Columns (`sumArrColumns`)
**Description:** Adds corresponding elements from two arrays
**Example:** [1, 2] + [3, 4] → [4, 6]
**Snippet:** `!sumColumns`

### 13. Balance Point (`balancePoint`)
**Description:** Finds if sum of left elements equals sum of right elements
**Returns:** Boolean indicating if balance point exists
**Snippet:** `!balancePoint`

### 14. Balance Index (`balanceIndex`)
**Description:** Returns index where left sum equals right sum (excluding index value)
**Returns:** Index or -1 if not found
**Snippet:** `!balanceIndex`

### 15. Longest Consecutive Streak (`longestConsecutive`)
**Description:** Finds length of longest consecutive sequence in unsorted array
**Time Complexity:** O(n)
**Example:** [100, 4, 200, 1, 3, 2] → 4 (sequence: 1,2,3,4)
**Snippet:** `!longestStreak`

### 22. Deduplicate Sorted Array (`dedupeSorted`)
**Description:** Removes duplicates from a sorted array
**Time Complexity:** O(n)
**Space Complexity:** O(n) or O(1) for in-place
**Example:** [1, 1, 2, 2, 3] → [1, 2, 3]
**Snippet:** `!dedupeSorted`

### 23. First Non-Repeated Integer (`firstNonRepeated`)
**Description:** Returns the first integer that appears only once in the array
**Time Complexity:** O(n)
**Space Complexity:** O(n)
**Example:** [3, 5, 4, 3, 4, 6, 5] → 6
**Snippet:** `!firstNonRepeated`

### 24. Missing Value (`missingValue`)
**Description:** Finds missing integer in a sequence that should be consecutive
**Time Complexity:** O(n²) or O(n) optimized
**Example:** [3, 0, 1] → 2
**Snippet:** `!missingValue`

### 25. Index of Minimum Value (`indexOfMinVal`)
**Description:** Returns index of the smallest number in array
**Time Complexity:** O(n)
**Space Complexity:** O(1)
**Example:** [5, 2, 3] → 1 (index of 2)
**Snippet:** `!indexOfMinVal`

### 26. Reverse Array In-Place (`reverseArr`)
**Description:** Reverses array elements in place without built-in methods
**Time Complexity:** O(n)
**Space Complexity:** O(1)
**Example:** [1, 2, 3] → [3, 2, 1]
**Snippet:** `!reverseArr`

## Recursive Algorithms

### 16. Recursive Sigma (`recursiveSigma`)
**Description:** Recursively sums all positive integers from 1 to n
**Example:** 5 → 15 (1+2+3+4+5)
**Snippet:** `!recursiveSigma`

### 17. Recursive Sum Array (`recursiveSumArr`)
**Description:** Recursively sums all elements in an array
**Example:** [1, 2, 3] → 6
**Snippet:** `!recursiveSumArr`

### 18. Recursive Fibonacci (`fibonacci`)
**Description:** Returns nth Fibonacci number using recursion
**Sequence:** 0, 1, 1, 2, 3, 5, 8, 13...
**Time Complexity:** O(2^n)
**Snippet:** `!fibonacci`

### 19. Recursive Binary Search (`binarySearch`)
**Description:** Searches sorted array using divide-and-conquer recursion
**Time Complexity:** O(log n)
**Snippet:** `!binarySearch`

### 30. Factorial (`factorial`)
**Description:** Calculates factorial of a number (both iterative and recursive versions)
**Time Complexity:** O(n)
**Space Complexity:** O(1) iterative, O(n) recursive
**Example:** 5 → 120 (5*4*3*2*1)
**Snippet:** `!factorial`

## Data Structures

### 20. Singly Linked List (`SinglyLinkedList`)
**Description:** Implementation of singly linked list with various methods
**Methods Available:**
- `isEmpty()` - Check if list is empty
- `insertAtBack()` - Add node at end
- `insertAtFront()` - Add node at beginning  
- `removeHead()` - Remove first node
- `removeBack()` - Remove last node
- `contains()` - Search for value
- `average()` - Calculate average of values
- `secondToLast()` - Get second to last value
- `removeVal()` - Remove node with specific value
- `toArr()` - Convert to array
**Snippet:** `!linkedList`

## Quick Reference

| Algorithm | Snippet | Time | Space |
|-----------|---------|------|-------|
| Bubble Sort | `!bubbleSort` | O(n²) | O(1) |
| Selection Sort | `!selectionSort` | O(n²) | O(1) |
| String Encode | `!stringEncode` | O(n) | O(n) |
| String Decode | `!stringDecode` | O(n) | O(n) |
| Reverse Words | `!reverseWords` | O(n) | O(n) |
| Acronymize | `!acronymize` | O(n) | O(n) |
| Book Index | `!bookIndex` | O(n) | O(n) |
| Parens Valid | `!parensValid` | O(n) | O(1) |
| Braces Valid | `!bracesValid` | O(n) | O(n) |
| Join Array | `!joinArray` | O(n) | O(n) |
| Flatten 2D | `!flatten2d` | O(n*m) | O(n*m) |
| Sum Columns | `!sumColumns` | O(n) | O(n) |
| Balance Point | `!balancePoint` | O(n) | O(1) |
| Balance Index | `!balanceIndex` | O(n) | O(1) |
| Longest Streak | `!longestStreak` | O(n) | O(n) |
| Recursive Sigma | `!recursiveSigma` | O(n) | O(n) |
| Recursive Sum | `!recursiveSumArr` | O(n) | O(n) |
| Fibonacci | `!fibonacci` | O(2^n) | O(n) |
| Binary Search | `!binarySearch` | O(log n) | O(log n) |
| Linked List | `!linkedList` | Varies | Varies |
| Binary Search (Iterative) | `!binarySearchIterative` | O(log n) | O(1) |
| Dedupe Sorted | `!dedupeSorted` | O(n) | O(n) |
| First Non-Repeated | `!firstNonRepeated` | O(n) | O(n) |
| Missing Value | `!missingValue` | O(n) | O(n) |
| Index of Min Val | `!indexOfMinVal` | O(n) | O(1) |
| Reverse Array | `!reverseArr` | O(n) | O(1) |
| Reverse Word Order | `!reverseWordOrder` | O(n) | O(n) |
| Build Char Frequency | `!buildCharFrequency` | O(n) | O(n) |
| Is Anagram | `!isAnagram` | O(n) | O(n) |
| Factorial | `!factorial` | O(n) | O(1)/O(n) |

## Usage Tips

1. **Snippets are STARTER TEMPLATES** - they provide the function skeleton and hints, not complete solutions
2. Type the snippet shortcut (e.g., `!bubbleSort`) in VS Code and press Tab to insert the starter code
3. Each snippet includes:
   - Function signature with parameters
   - TODO comments with implementation hints
   - Basic test case to verify your solution
4. You implement the logic yourself for practice
5. Refer to your actual algorithm files for complete solutions
