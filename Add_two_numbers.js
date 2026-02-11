class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
  }

  add(data) {
    let node = new Node(data);
    if (this.head == null) this.head = node;
    else {
      let currunt = this.head;
      while (currunt.next !== null) {
        currunt = currunt.next;
      }
      currunt.next = node;
    }
  }

  print() {
    let currunt = this.head;
    while (currunt !== null) {
      console.log(currunt.data);
      currunt = currunt.next;
    }
  }
}

var addTwoNumbers = function (l1, l2) {
  let stack1 = [];
  let currunt1 = l1.head;
  while (currunt1 !== null) {
    stack1.push(currunt1.data);
    currunt1 = currunt1.next;
  }
  const num1 = +stack1.join("");

  let stack2 = [];
  let currunt2 = l2.head;
  while (currunt2 !== null) {
    stack2.push(currunt2.data);
    currunt2 = currunt2.next;
  }
  const num2 = +stack2.join("");
  const num3 = String(num1 + num2).split("");
  const l3 = new LinkedList();
  for (let i = num3.length - 1; i >= 0; i--) {
    l3.add(parseInt(num3[i]));
  }
  return l3;
};

let l1 = new LinkedList();
l1.add(2);
l1.add(4);
l1.add(3);

let l2 = new LinkedList();
l2.add(5);
l2.add(6);
l2.add(4);

const l3 = addTwoNumbers(l1, l2);
l3.print();