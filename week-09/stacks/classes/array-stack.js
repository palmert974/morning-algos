/**
 * Array-based implementation of a Stack.
 * Stack = LIFO (Last-In First-Out).
 * Operations:
 *  - push: add to the top
 *  - pop: remove from the top
 *  - peek: look at the top without removing
 *  - isEmpty: check if empty
 *  - size: return number of elements
 */
class ArrayStack {
  constructor() {
    // underlying storage = plain array
    this.items = [];
  }

  /**
   * Push a value on top of the stack.
   * @param {*} value
   */
  push(value) {
    this.items.push(value);
    // return the instance to support chaining
    return this;
  }

  /**
   * Pop the top value off the stack and return it.
   * If stack is empty, return null.
   * @returns {*|null}
   */
  pop() {
    if (this.isEmpty()) {
      return null; // nothing to remove
    }
    return this.items.pop();
  }

  /**
   * Peek at the top value without removing it.
   * If stack is empty, return null.
   * @returns {*|null}
   */
  peek() {
    if (this.isEmpty()) {
      return null;
    }
    return this.items[this.items.length - 1];
  }

  /**
   * Check if the stack is empty.
   * @returns {boolean}
   */
  isEmpty() {
    return this.items.length === 0;
  }

  /**
   * Get the number of items in the stack.
   * @returns {number}
   */
  size() {
    return this.items.length;
  }

  /**
   * Remove all items from the stack.
   * @returns {ArrayStack} this, to allow chaining
   */
  clear() {
    this.items.length = 0;
    return this;
  }

  /**
   * Return a shallow-copied array in top→bottom order.
   * @returns {Array<*>}
   */
  toArray() {
    // items are stored bottom..top, so reverse for top-first
    return [...this.items].reverse();
  }

  /**
   * Print stack contents as a string for debugging.
   * Example: "bottom -> a, b, c <- top"
   */
  print() {
    // log each element from top to bottom (one per line)
    for (let i = this.items.length - 1; i >= 0; i--) {
      console.log(this.items[i]);
    }
    return this;
  }
}

export { ArrayStack };
