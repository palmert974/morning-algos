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

  /**
   * Determines if this list is empty.
   * - Time: O(?).
   * - Space: O(?).
   * @returns {boolean}
   */
  isEmpty() {
    return this.head === null;
  }

  /**
   * Creates a new node with the given data and inserts it at the back of
   * this list.
   * - Time: O(?).
   * - Space: O(?).
   * @param {any} data The data to be added to the new node.
   * @returns {SinglyLinkedList} This list.
   */
  insertAtBack(data) {
    const newNode = new ListNode(data);
    if (this.isEmpty()) {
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

  /**
   * Creates a new node with the given data and inserts it at the back of
   * this list.
   * - Time: O(?).
   * - Space: O(?).
   * @param {any} data The data to be added to the new node.
   * @param {?ListNode} runner The current node during the traversal of this list
   *    or null when the end of the list has been reached.
   * @returns {SinglyLinkedList} This list.
   */
  insertAtBackRecursive(data, runner = this.head) {
    const newNode = new ListNode(data);

    if (this.isEmpty()) {
      this.head = newNode;
      return this;
    }

    if (runner.next === null) {
      runner.next = newNode;
      return this;
    }

    return this.insertAtBackRecursive(data, runner.next);
  }

  /**
   * Calls insertAtBack on each item of the given array.
   * - Time: O(n * m) n = list length, m = arr.length.
   * - Space: O(1) constant.
   * @param {Array<any>} vals The data for each new node.
   * @returns {SinglyLinkedList} This list.
   */
  insertAtBackMany(vals) {
    for (const item of vals) {
      this.insertAtBack(item);
    }
    return this;
  }

  /**
   * Creates a new node with the given data and inserts that node at the front
   * of this list.
   * - Time: (?).
   * - Space: (?).
   * @param {any} data The data for the new node.
   * @returns {SinglyLinkedList} This list.
   */
  insertAtFront(data) {
    const newNode = new ListNode(data);
    if (this.isEmpty()) {
      this.head = newNode;
    } else {
      newNode.next = this.head;
      this.head = newNode;
    }

    return this;
  }

  /**
   * Removes the first node of this list.
   * - Time: (?).
   * - Space: (?).
   * @returns {any} The data from the removed node.
   */
  removeHead() {
    if (this.isEmpty()) {
      return null;
    }

    const removed = this.head.data;
    this.head = this.head.next;

    return removed;
  }

  // EXTRA
  /**
   * Calculates the average of this list.
   * - Time: (?).
   * - Space: (?).
   * @returns {number|NaN} The average of the node's data.
   */
  average() {
    if (this.isEmpty()) {
      return null;
    }

    let runner = this.head;
    let total = 0;
    let count = 0;
    while (runner) {
      count++;
      total = total + runner.data;
      runner = runner.next;
    }

    return total / count;
  }

  /**
   * Removes the last node of this list.
   * - Time: O(?).
   * - Space: O(?).
   * @returns {any} The data from the node that was removed.
   */
  removeBack() {
    if (this.isEmpty()) {
      return null;
    }
    if (this.head.next === null) {
      const removed = this.head.data;
      this.head = null;
      return removed;
    }

    let runner = this.head;
    while (runner.next.next !== null) {
      runner = runner.next;
    }
    const removed = runner.next.data;
    runner.next = null;
    return removed;
  }

  /**
   * Determines whether or not the given search value exists in this list.
   * - Time: O(?).
   * - Space: O(?).
   * @param {any} val The data to search for in the nodes of this list.
   * @returns {boolean}
   */
  contains(val) {
    if (!this.head) {
      return false;
    }

    let current = this.head;
    while (current) {
      if (current.data === val) {
        return true;
      }
      current = current.next;
    }
    return false;
  }

  /**
   * Determines whether or not the given search value exists in this list.
   * - Time: O(?).
   * - Space: O(?).
   * @param {any} val The data to search for in the nodes of this list.
   * @param {?ListNode} current The current node during the traversal of this list
   *    or null when the end of the list has been reached.
   * @returns {boolean}
   */
  containsRecursive(val, current = this.head) {
    if (current === null) return false;
    if (current.data === val) return true;
    return this.containsRecursive(val, current.next);
  }

  /**
   * Converts this list into an array containing the data of each node.
   * - Time: O(n) linear.
   * - Space: O(n).
   * @returns {Array<any>} An array of each node's data.
   */
  toArr() {
    const arr = [];
    let runner = this.head;

    while (runner) {
      arr.push(runner.data);
      runner = runner.next;
    }
    return arr;
  }

  /**
   * Retrieves the data of the second to last node in this list.
   * - Time: O(?).
   * - Space: O(?).
   * @returns {any} The data of the second to last node or null if there is no
   *    second to last node.
   */
  secondToLast() {
    let runner = this.head; // start runner at the head of the list
    if (!runner || !runner.next) return null; // if list is empty or only one node, no second-to-last
    while (runner.next.next) {
      // keep going until runner is at the 2nd-to-last node
      runner = runner.next; // move runner forward one node
    }
    return runner.data; // return the data of the second-to-last node
  }

  /**
   * Removes the node that has the matching given val as it's data.
   * - Time: O(?).
   * - Space: O(?).
   * @param {any} val The value to compare to the node's data to find the
   *    node to be removed.
   * @returns {boolean} Indicates if a node was removed or not.
   */
  removeVal(val) {
    let runner = this.head; // start runner at head
    if (!runner) return false; // if list is empty, nothing to remove
    while (runner.next) {
      /// loop while there next node
      if (runner.next.data === val) {
        // check if next node has value we want to remove
        runner.next = runner.next.next; // skip over the matching node
        return true;
      }
      runner = runner.next; // move runner forward
    }
    return false; // if we reached the end value not found
  }
}

// TODO: Reverse the list in place.
// Use three pointers: prev, runner, next.
// Return the list.

reverse();
{
  let prev = null;
  let runner = this.head;

  // null check statement (empty list case)
  if (runner === null) {
    return this;
  }

  let next = runner.next;

  while (next) {
    runner.next = prev;
    prev = runner;
    runner = next;
    next = next.next;
  }

  // last node
  runner.next = prev;
  this.head = runner;

  return this;
}

/**
 * Concatenates the nodes of a given list onto the back of this list.
 * - Time: O(n) to reach this list's tail (0 if this list is empty).
 * - Space: O(1).
 * @param {SinglyLinkedList} addList An instance of a different list whose
 *    nodes will be added to the back of this list.
 * @returns {SinglyLinkedList} This list with the added nodes.
 */
concat(addList);
{
  // your code here
  let runner = this.head;
  while (runner.next) {
    runner = runner.next;
  }
  runner.next = addList.head;
  return this;
}
/**
 * Finds the node with the smallest data and moves that node to the front of
 * this list.
 * - Time: O(n).
 * - Space: O(1).
 * @returns {SinglyLinkedList} This list.
 */
moveMinToFront();
{
  // your code here
  if (this.isEmpty()) return null;
  if (!this.head.next) {
    return this;
  }
  let runner = this.head;
  // let index = 0;
  // let minIndex = 0;
  let min = this.head.data;
  while (runner.next) {
    if (runner.next.data < min) {
      min = runner.next.data;
      // minIndex = index;
    }
    runner = runner.next;
    // index++;
  }
  this.removeVal(min);
  this.insertAtFront(min);
  return this;
}
/**
 * Helper: move the min node of the sublist starting at `start`
 * to the front of that sublist, returning the new sublist head.
 * - Time: O(k) where k is length of the sublist.
 * - Space: O(1).
 * @param {ListNode} start
 * @returns {ListNode} new head of the sublist
 */
// static;
// _moveMinToFrontFrom(start);
// {
//   if (!start || !start.next) return start;
//   let prev = null;
//   let runner = start;
//   let minPrev = null;
//   let minNode = start;
//   while (runner) {
//     if (runner.data < minNode.data) {
//       minNode = runner;
//       minPrev = prev;
//     }
//     prev = runner;
//     runner = runner.next;
//   }
//   if (minNode === start) return start;
//   minPrev.next = minNode.next;
//   minNode.next = start;
//   return minNode;
// }

/**
 * Stretch Goal: In-place selection sort for the entire list.
 * - Time: O(n^2) (n passes, each pass scans the remaining suffix).
 * - Space: O(1).
 * @returns {SinglyLinkedList} This list sorted ascending.
 */
selectionSort();
{
  if (!this.head || !this.head.next) return this;
  let sortedTail = null;
  let unsortedHead = this.head;
  while (unsortedHead) {
    unsortedHead = SinglyLinkedList._moveMinToFrontFrom(unsortedHead);
    if (!sortedTail) {
      this.head = unsortedHead;
    } else {
      sortedTail.next = unsortedHead;
    }
    sortedTail = unsortedHead;
    unsortedHead = unsortedHead.next;
  }
  return this;
}

/**
/******************************************************************* 
Multiple test lists already constructed to test your methods on.
Below commented code depends on insertAtBack method to be completed,
after completing it, uncomment the code.
*******************************************************************/
const emptyList = new SinglyLinkedList();
console.log(emptyList.contains(2)); // false
const unorderedList = new SinglyLinkedList().insertAtBackMany([
  -5, -10, 4, -3, 6, 1, -7, -2,
]);
const mySLL = new SinglyLinkedList();
mySLL.insertAtBackMany([1, 2, 3, 4]);
console.log(mySLL.contains(2)); // true
console.log(mySLL.secondToLast()); // 3
console.log(mySLL.removeVal(3)); // true
console.log(mySLL.toArr()); // [1, 2, 4]

function assertArrayEq(actual, expected, label) {
  const pass =
    Array.isArray(actual) &&
    Array.isArray(expected) &&
    actual.length === expected.length &&
    actual.every((v, i) => v === expected[i]);

  if (!pass) {
    console.error(
      `❌ ${label}\n expected: [${expected}]\n      got: [${actual}]`
    );
    throw new Error(`Test failed: ${label}`);
  } else {
    console.log(`✅ ${label}`);
  }
}

let TOTAL = 0,
  PASSED = 0;
function test(label, fn) {
  TOTAL++;
  try {
    fn();
    PASSED++;
    console.log(`✔️  ${label}`);
  } catch (e) {
    console.error(`✖️  ${label}`);
  }
}

// --- concat ---
test("Concat: empty <- non-empty", () => {
  const a = new SinglyLinkedList();
  const b = new SinglyLinkedList();
  b.insertAtBack(1).insertAtBack(2).insertAtBack(3);
  a.concat(b);
  assertArrayEq(a.toArr(), [1, 2, 3], "concat result");
  assertArrayEq(b.toArr(), [], "source detached");
});

test("Concat: non-empty <- empty", () => {
  const a = new SinglyLinkedList();
  a.insertAtBack(10).insertAtBack(20);
  const b = new SinglyLinkedList();
  a.concat(b);
  assertArrayEq(a.toArr(), [10, 20], "concat no-op");
  assertArrayEq(b.toArr(), [], "empty addList unchanged");
});

// --- moveMinToFront ---
test("moveMinToFront: min already at front", () => {
  const s = new SinglyLinkedList();
  s.insertAtBack(1).insertAtBack(50).insertAtBack(100);
  s.moveMinToFront();
  assertArrayEq(s.toArr(), [1, 50, 100], "no change");
});

test("moveMinToFront: min in middle", () => {
  const s = new SinglyLinkedList();
  s.insertAtBack(50).insertAtBack(10).insertAtBack(70);
  s.moveMinToFront();
  assertArrayEq(s.toArr(), [10, 50, 70], "min to front");
});

test("moveMinToFront: min at end", () => {
  const s = new SinglyLinkedList();
  s.insertAtBack(100).insertAtBack(90).insertAtBack(5);
  s.moveMinToFront();
  assertArrayEq(s.toArr(), [5, 100, 90], "min to front");
});

// --- selectionSort (stretch) ---
test("selectionSort: random order", () => {
  const s = new SinglyLinkedList();
  [50, 10, 70, 20].forEach((v) => s.insertAtBack(v));
  s.selectionSort();
  assertArrayEq(s.toArr(), [10, 20, 50, 70], "sorted ascending");
});

test("selectionSort: already sorted", () => {
  const s = new SinglyLinkedList();
  [1, 2, 3, 4].forEach((v) => s.insertAtBack(v));
  s.selectionSort();
  assertArrayEq(s.toArr(), [1, 2, 3, 4], "unchanged");
});

test("selectionSort: reverse order", () => {
  const s = new SinglyLinkedList();
  [5, 4, 3, 2, 1].forEach((v) => s.insertAtBack(v));
  s.selectionSort();
  assertArrayEq(s.toArr(), [1, 2, 3, 4, 5], "sorted ascending");
});

// --- summary ---
console.log(`\n${PASSED}/${TOTAL} tests passed`);

export { SinglyLinkedList, ListNode };
