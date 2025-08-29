import { SinglyLinkedList } from "./singly-linked-lists.mjs";

function reverseStringUsingSLL(str) {
  const sll = new SinglyLinkedList();

  // 1️⃣ Build the SLL from the string
  for (let i = 0; i < str.length; i++) {
    sll.insertAtBack(str[i]);
  }

  // 2️⃣ Reverse the SLL
  sll.reverse();

  // 3️⃣ Convert reversed SLL back to string
  let result = "";
  let runner = sll.head;
  while (runner) {
    result += runner.data;
    runner = runner.next;
  }

  return result;
}

/* ====== Quick Tests ====== */
console.log(reverseStringUsingSLL("racecar")); // "racecar"
console.log(reverseStringUsingSLL("Nixie")); // "eixiN"
console.log(reverseStringUsingSLL("")); // ""
console.log(reverseStringUsingSLL("abcde")); // "edcba"
