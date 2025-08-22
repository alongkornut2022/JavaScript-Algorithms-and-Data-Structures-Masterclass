/*

EX26 - DLL push - Exercise

Implement the following on the DoublyLinkedList class

push
This function should accept a value add a node to the end of the DoublyLinkedList with the given value. It should return the DoublyLinkedList.

Examples
1.	var doublyLinkedList = new DoublyLinkedList;
2.	doublyLinkedList.push(5); // doublyLinkedList
3.	doublyLinkedList.length; // 1
4.	doublyLinkedList.head.val; // 5
5.	doublyLinkedList.tail.val; // 5
6.	doublyLinkedList.head.prev // null
7.	doublyLinkedList.push(10); doublyLinkedList 
8.	doublyLinkedList.length; // 2
9.	doublyLinkedList.head.val; // 5
10.	doublyLinkedList.head.next.val; // 10
11.	doublyLinkedList.tail.val; // 10
12.	doublyLinkedList.head.next.prev.val // 10
13.	doublyLinkedList.push(15); doublyLinkedList
14.	doublyLinkedList.length; // 3
15.	doublyLinkedList.head.val; // 5
16.	doublyLinkedList.tail.val; // 15
17.	doublyLinkedList.tail.prev.val; // 10
18.	doublyLinkedList.head.next.next.val; // 15
19.	 
20.	doublyLinkedList.pop().val; // 15
21.	doublyLinkedList.length; // 2
22.	doublyLinkedList.pop().val; // 10
23.	doublyLinkedList.length; // 1
24.	doublyLinkedList.pop().val; // 5
25.	doublyLinkedList.length; // 0
26.	doublyLinkedList.pop(); // undefined
27.	doublyLinkedList.length; // 0


---- Pushing pseudocode

o	Create a new node with the value passed to the function
o	If the head property is null set the head and tail to be the newly created node 
o	If not, set the next property on the tail to be that node
o	Set the previous property on the newly created node to be the tail
o	Set the tail to be the newly created node
o	Increment the length
o	Return the Doubly Linked List
•	สร้างโหนดใหม่พร้อมค่าที่ส่งไปยังฟังก์ชัน
•	หากคุณสมบัติส่วนหัวเป็น null ให้ตั้งค่าส่วนหัวและส่วนท้ายเป็นโหนดที่สร้างขึ้นใหม่
•	หากไม่มี ให้ตั้งค่าคุณสมบัติถัดไปที่ส่วนท้ายเป็นโหนดนั้น
•	ตั้งค่าคุณสมบัติก่อนหน้าบนโหนดที่สร้างขึ้นใหม่ให้เป็นส่วนท้าย
•	กำหนดให้ส่วนท้ายเป็นโหนดที่สร้างขึ้นใหม่
•	เพิ่มความยาว
•	ส่งคืนรายการเชื่อมโยงทวีคูณ





*/

class Node {
  constructor(val) {
    this.val = val;
    this.next = null;
    this.prev = null;
  }
}

class DoublyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.length = 0;
  }

  push(val) {
    var newNode = new Node(val);
    if (this.length === 0) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      this.tail.next = newNode;
      newNode.prev = this.tail;
      this.tail = newNode;
    }
    this.length++;
    return this;
  }

  pop() {
    if (!this.head) return undefined;
    var poppedNode = this.tail;
    if (this.length === 1) {
      this.head = null;
      this.tail = null;
    } else {
      this.tail = poppedNode.prev;
      this.tail.next = null;
      poppedNode.prev = null;
    }
    this.length--;
    return poppedNode;
  }

  shift() {
    if (this.length === 0) return undefined;
    var oldHead = this.head;
    if (this.length === 1) {
      this.head = null;
      this.tail = null;
    } else {
      this.head = oldHead.next;
      this.head.prev = null;
      oldHead.next = null;
    }
    this.length--;
    return oldHead;
  }

  unshift(val) {
    var newNode = new Node(val);
    if (this.length === 0) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      this.head.prev = newNode;
      newNode.next = this.head;
      this.head = newNode;
    }
    this.length++;
    return this;
  }

  get(index) {
    if (index < 0 || index >= this.length) return null;
    var count, current;
    if (index <= this.length / 2) {
      count = 0;
      current = this.head;
      while (count !== index) {
        current = current.next;
        count++;
      }
    } else {
      count = this.length - 1;
      current = this.tail;
      while (count !== index) {
        current = current.prev;
        count--;
      }
    }
    return current;
  }

  set(index, val) {
    var foundNode = this.get(index);
    if (foundNode != null) {
      foundNode.val = val;
      return true;
    }
    return false;
  }

  insert(index, val) {
    if (index < 0 || index > this.length) return false;
    if (index === 0) return !!this.unshift(val);
    if (index === this.length) return !!this.push(val);

    var newNode = new Node(val);
    var beforeNode = this.get(index - 1);
    var afterNode = beforeNode.next;

    (beforeNode.next = newNode), (newNode.prev = beforeNode);
    (newNode.next = afterNode), (afterNode.prev = newNode);
    this.length++;
    return true;
  }

  remove(index) {
    if (index < 0 || index >= this.length) return undefined;
    if (index === 0) return this.shift();
    if (index === this.length - 1) return this.pop();
    var removedNode = this.get(index);
    var beforeNode = removedNode.prev;
    var afterNode = removedNode.next;
    beforeNode.next = afterNode;
    afterNode.prev = beforeNode;
    // removedNode.prev.next = removedNode.next;
    // removedNode.next.prev = removedNode.prev;
    removedNode.next = null;
    removedNode.prev = null;
    this.length--;
    return removedNode;
  }
}
