import { BinarySearchTree } from "./bst.mjs";

export const seed = [8, 3, 10, 1, 6, 14, 4, 7, 13];

const bst = new BinarySearchTree();
seed.forEach((v) => bst.insert(v));
const empty = new BinarySearchTree();

bst.prettyPrint();
console.log(empty.contains(8));

console.log(bst.min());
console.log(bst.max());
console.log(bst.inOrder());
console.log(bst.height());
