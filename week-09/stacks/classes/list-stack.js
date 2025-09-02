/**
 * Node used internally by LinkedListStack to store values.
 */
class StackNode {
  /**
   * @param {any} value - The value to store in the stack node.
   */
  constructor(value) {
    this.value = value;
    /** @type {StackNode|null} */
    this.next = null; // pointer to the next node
  }
}

/**
 * Stack implementation using a singly linked list.
 * Top of stack is the head node for O(1) push/pop/peek.
 */
class LinkedListStack {
  constructor() {
    /** @type {StackNode|null} */
    this.head = null; // head points to the top of the stack
    /** @type {number} */
    this._size = 0; // keeps track of number of elements
  }

  /**
   * Checks whether the stack is empty.
   * @returns {boolean} True if stack has no elements, false otherwise.
   */
  isEmpty() {
    return this._size === 0;
  }

  /**
   * Pushes a value onto the top of the stack.
   * @param {*} val - The value to push.
   * @returns {LinkedListStack} The stack instance for chaining.
   */
  push(val) {
    const newNode = new StackNode(val); // create a new node
    newNode.next = this.head; // new node points to old head
    this.head = newNode; // head is now the new node
    this._size++;
    return this;
  }

  /**
   * Removes and returns the value at the top of the stack.
   * @returns {*|null} The popped value, or null if stack is empty.
   */
  pop() {
    if (this.isEmpty()) return null;
    const value = this.head.value; // store top value
    this.head = this.head.next; // move head down one node
    this._size--;
    return value;
  }

  /**
   * Returns the value at the top of the stack without removing it.
   * @returns {*|null} The value at the top, or null if stack is empty.
   */
  peek() {
    return this.isEmpty() ? null : this.head.value;
  }

  /**
   * Returns the number of elements in the stack.
   * @returns {number} The size of the stack.
   */
  size() {
    return this._size;
  }

  /**
   * Removes all elements from the stack.
   * @returns {LinkedListStack} The stack instance for chaining.
   */
  clear() {
    this.head = null;
    this._size = 0;
    return this;
  }

  /**
   * Converts the stack into an array (top element is first).
   * @returns {Array<*>} An array representation of the stack.
   */
  toArray() {
    const arr = [];
    let current = this.head;
    while (current) {
      arr.push(current.value);
      current = current.next;
    }
    return arr;
  }

  /**
   * Prints the stack contents to the console (top to bottom).
   * @returns {LinkedListStack} The stack instance for chaining.
   */
  print() {
    if (this.isEmpty()) {
      console.log('(empty)');
      return this;
    }
    const line = this.toArray().join(' → ');
    console.log(line);
    return this;
  }
}

export { LinkedListStack };
