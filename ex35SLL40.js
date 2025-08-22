/*
---- Pseudocode ----

---- Pushing

o	This function should accept a value
o	Create a new node using the value passed to the function
o	If there is no head property on the list, set the head and tail to be the newly created node
o	Otherwise set the next property on the tail to be the new node and set the tail property on the list to be the newly created node
o	Increment the length by one
o	Return the linked list
•	ฟังก์ชันนี้ควรยอมรับค่า
•	สร้างโหนดใหม่โดยใช้ค่าที่ส่งไปยังฟังก์ชัน
•	หากไม่มีคุณสมบัติส่วนหัวในรายการ ให้ตั้งค่าส่วนหัวและส่วนท้ายเป็นโหนดที่สร้างขึ้นใหม่
•	มิฉะนั้น ให้ตั้งค่าคุณสมบัติถัดไปที่ส่วนท้ายเป็นโหนดใหม่ และตั้งค่าคุณสมบัติส่วนท้ายใน list ให้เป็นโหนดที่สร้างขึ้นใหม่
•	เพิ่มความยาวทีละหนึ่ง
•	ส่งคืนรายการที่เชื่อมโยง


---- Popping

o	If there are no nodes in the list, return undefined
o	Loop through the list until you reach the tail
o	Set the next property of the 2nd to last node to be null
o	Set the tail to be the 2nd to last node
o	Decrement the length of the list by 1
o	Return the value of the node removed
•	หากไม่มีโหนดในรายการ ให้ส่งคืน undefined
•	วนซ้ำรายการจนกว่าจะถึงส่วนท้าย
•	ตั้งค่าคุณสมบัติถัดไปของโหนดที่ 2 ถึงโหนดสุดท้ายให้เป็นค่าว่าง
•	กำหนดให้หางเป็นโหนดที่ 2 ถึงโหนดสุดท้าย
•	ลดความยาวของรายการลง 1
•	คืนค่าของโหนดที่ถูกลบ


---- Shifting 

o	If there are no nodes, return undefined
o	Store the current head property in a variable
o	Set the head property to be the current head's next property
o	Decrement the length by 1
o	Return the value of the node removed
•	หากไม่มีโหนด ให้ส่งคืน undefined
•	เก็บคุณสมบัติส่วนหัวปัจจุบันในตัวแปร
•	ตั้งค่าคุณสมบัติส่วนหัวเป็นคุณสมบัติถัดไปของส่วนหัวปัจจุบัน
•	ลดความยาวลง 1
•	คืนค่าของโหนดที่ถูกลบ


---- Unshifting 

o	This function should accept a value
o	Create a new node using the value passed to the function
o	If there is no head property on the list, set the head and tail to be the newly created node
o	Otherwise set the newly created node's next property to be the current head property on the list
o	Set the head property on the list to be that newly created node
o	Increment the length of the list by 1
o	Return the linked list
•	ฟังก์ชันนี้ควรยอมรับค่า
•	สร้างโหนดใหม่โดยใช้ค่าที่ส่งไปยังฟังก์ชัน
•	หากไม่มีคุณสมบัติส่วนหัวในรายการ ให้ตั้งค่าส่วนหัวและส่วนท้ายเป็นโหนดที่สร้างขึ้นใหม่
•	มิฉะนั้น ให้ตั้งค่าคุณสมบัติถัดไปของโหนดที่สร้างขึ้นใหม่เป็นคุณสมบัติส่วนหัวปัจจุบันในรายการ
•	ตั้งค่าคุณสมบัติส่วนหัวในรายการเป็นโหนดที่สร้างขึ้นใหม่
•	เพิ่มความยาวของรายการทีละ 1
•	ส่งคืนรายการที่เชื่อมโยง


---- Get 

o	This function should accept an index
o	If the index is less than zero or greater than or equal to the length of the list, return null
o	Loop through the list until you reach the index and return the node at that specific index
•	ฟังก์ชันนี้ควรยอมรับดัชนี
•	ถ้าดัชนีมีค่าน้อยกว่าศูนย์หรือมากกว่าหรือเท่ากับความยาวของรายการ ให้ส่งคืนค่า null
•	วนซ้ำรายการจนกว่าคุณจะไปถึงดัชนีและส่งคืนโหนดที่ดัชนีเฉพาะนั้น


---- Set 

o	This function should accept a value and an index
o	Use your get function to find the specific node.
o	If the node is not found, return false
o	If the node is found, set the value of that node to be the value passed to the function and return true
•	ฟังก์ชันนี้ควรยอมรับค่าและดัชนี
•	ใช้ฟังก์ชัน get เพื่อค้นหาโหนดที่ต้องการ
•	หากไม่พบโหนด ให้ส่งคืนค่าเท็จ
•	หากพบโหนด ให้ตั้งค่าของโหนดนั้นเป็นค่าที่ส่งไปยังฟังก์ชันและส่งกลับค่าจริง


----- Insert 

o	If the index is less than zero or greater than the length, return false
o	If the index is the same as the length, push a new node to the end of the list
o	If the index is 0, unshift a new node to the start of the list
o	Otherwise, using the get method, access the node at the index - 1
o	Set the next property on that node to be the new node
o	Set the next property on the new node to be the previous next
o	Increment the length
o	Return true
•	ถ้าดัชนีมีค่าน้อยกว่าศูนย์หรือมากกว่าความยาว ให้ส่งกลับค่าเท็จ
•	ถ้าดัชนีเท่ากับความยาว ให้กดโหนดใหม่ไปที่ท้ายรายการ
•	ถ้าดัชนีเป็น 0 ให้ยกเลิกการเลื่อนโหนดใหม่ไปที่จุดเริ่มต้นของรายการ
•	มิฉะนั้น ให้ใช้วิธี get เข้าถึงโหนดที่ดัชนี - 1
•	ตั้งค่าคุณสมบัติถัดไปบนโหนดนั้นเป็นโหนดใหม่
•	ตั้งค่าคุณสมบัติถัดไปบนโหนดใหม่ให้เป็นรายการก่อนหน้าถัดไป
•	เพิ่มความยาว
•	กลับเป็นจริง


---- Remove

o	If the index is less than zero or greater than the length, return undefined
o	If the index is the same as the length-1, pop
o	If the index is 0, shift
o	Otherwise, using the get method, access the node at the index - 1
o	Set the next property on that node to be the next of the next node
o	Decrement the length
o	Return the value of the node removed
•	ถ้าดัชนีมีค่าน้อยกว่าศูนย์หรือมากกว่าความยาว ให้ส่งคืน undefined
•	หากดัชนีเหมือนกับความยาว -1 ให้ป๊อป
•	หากดัชนีเป็น 0 ให้เปลี่ยน
•	มิฉะนั้น ให้ใช้วิธี get เข้าถึงโหนดที่ดัชนี - 1
•	ตั้งค่าคุณสมบัติถัดไปบนโหนดนั้นให้เป็นโหนดถัดไป
•	ลดความยาว
•	คืนค่าของโหนดที่ถูกลบ


---- Reverse 

o	Swap the head and tail
o	Create a variable called next
o	Create a variable called prev
o	Create a variable called node and initialize it to the head property
o	Loop through the list
o	Set next to be the next property on whatever node is
o	Set the next property on the node to be whatever prev is
o	Set prev to be the value of the node variable
o	Set the node variable to be the value of the next variable
o	Once you have finished looping, return the list
•	สลับหัวและหาง
•	สร้างตัวแปรชื่อถัดไป
•	สร้างตัวแปรชื่อ prev
•	สร้างตัวแปรชื่อโหนดและเตรียมใช้งานคุณสมบัติส่วนหัว
•	วนซ้ำรายการ
•	ตั้งค่าถัดไปเป็นคุณสมบัติถัดไปของโหนดใดก็ตาม
•	ตั้งค่าคุณสมบัติถัดไปบนโหนดให้เป็นค่าก่อนหน้า
•	ตั้งค่า prev เป็นค่าของตัวแปรโหนด
•	กำหนดให้ตัวแปรโหนดเป็นค่าของตัวแปรถัดไป
•	เมื่อคุณวนซ้ำเสร็จแล้ว ให้คืนรายการ


---- RECAP

o	Singly Linked Lists are an excellent alternative to arrays when insertion and deletion at the beginning are frequently required
o	Arrays contain a built in index whereas Linked Lists do not
o	The idea of a list data structure that consists of nodes is the foundation for other data structures like Stacks and Queues
•	SLL เป็นทางเลือกที่ยอดเยี่ยมสำหรับ Array เมื่อจำเป็นต้อง แทรก และ ลบ ที่จุดเริ่มต้นบ่อยครั้ง
•	อาร์เรย์มีดัชนีในตัวในขณะที่รายการที่เชื่อมโยงไม่มี
•	แนวคิดของโครงสร้างข้อมูลรายการที่ประกอบด้วยโหนดเป็นรากฐานสำหรับโครงสร้างข้อมูลอื่นๆ เช่น Stacks และ Queues


*/

class Node {
  constructor(val) {
    this.val = val;
    this.next = null;
  }
}

class SinglyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.length = 0;
  }

  push(val) {
    var newNode = new Node(val);
    if (!this.head) {
      this.head = newNode;
      this.tail = this.head;
    } else {
      this.tail.next = newNode;
      this.tail = newNode;
    }
    this.length++;
    return this;
  }

  pop() {
    if (!this.head) return undefined;
    var current = this.head;
    var newTail = current;
    while (current.next) {
      newTail = current;
      current = current.next;
    }
    this.tail = newTail;
    this.tail.next = null;
    this.length--;
    if (this.length === 0) {
      this.head = null;
      this.tail = null;
    }
    return current;
  }

  shift() {
    if (!this.head) return undefined;
    var currentHead = this.head;
    this.head = currentHead.next;
    this.length--;
    if (this.length === 0) {
      this.tail = null;
    }
    return currentHead;
  }

  unshift(val) {
    var newNode = new Node(val);
    if (!this.head) {
      this.head = newNode;
      this.tail = this.head;
    }
    newNode.next = this.head;
    this.head = newNode;
    this.length++;
    return this;
  }

  get(index) {
    if (index < 0 || index >= this.length) return null;
    var counter = 0;
    var current = this.head;
    while (counter !== index) {
      current = current.next;
      counter++;
    }
    return current;
  }

  set(index, val) {
    var foundNode = this.get(index);
    if (foundNode) {
      foundNode.val = val;
      return true;
    }
    return false;
  }

  insert(index, val) {
    if (index < 0 || index > this.length) return false;
    if (index === this.length) return !!this.push(val);
    if (index === 0) return !!this.unshift(val);

    var newNode = new Node(val);
    var prev = this.get(index - 1);
    var temp = prev.next;
    prev.next = newNode;
    newNode.next = temp;
    this.length++;
    return true;
  }

  remove(index) {
    if (index < 0 || index >= this.length) return undefined;
    if (index === 0) return this.shift();
    if (index === this.length - 1) return this.pop();
    var previousNode = this.get(index - 1);
    var removed = previousNode.next;
    previousNode.next = removed.next;
    this.length--;
    return removed;
  }

  reverse() {
    var node = this.head;
    this.head = this.tail;
    this.tail = node;
    var next;
    var prev = null;
    for (var i = 0; i < this.length; i++) {
      next = node.next;
      node.next = prev;
      prev = node;
      node = next;
    }
    return this;
  }

  print() {
    var arr = [];
    var current = this.head;
    while (current) {
      arr.push(current.val);
      current = current.next;
    }
    console.log(arr);
  }
}
