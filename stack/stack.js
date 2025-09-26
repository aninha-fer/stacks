import { Node } from "./node.js";

export class Stack {
    constructor(){
        this.top = null;
        this.size = 0;
    }

    push(value) {
        const node = new Node(value);
        node.next = this.top;
        this.top = node;
        this.size++;
    }

    pop() {
        if(this.top === null) {
            return null;
        }
        const poopedNode = this.top.value;
        this.top = this.top.next;
        this.size--;
        return poopedNode;
    }
    
    peek() {
        return this.top;
    }

    print() {
        let currentNode = this.top;
        while (currentNode !== null) {
            console.log(currentNode.value);
            currentNode = currentNode.next;
        }
    }
}