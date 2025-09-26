import { Stack } from "./stack/stack.js";

const stack = new Stack();
stack.push('a');
stack.push('b');
stack.push('c');

const c = stack.pop();
console.log(c);

stack.print();