/*

EX24 - Linear Search Exercise

Write a function called linearSearch which accepts an array and a value, and returns the index at which the value exists. If the value does not exist in the array, return -1.
Don't use indexOf to implement this function!

เขียนฟังก์ชันที่เรียกว่า linearSearch ซึ่งยอมรับอาร์เรย์และค่า และส่งคืนดัชนีที่มีค่านั้นอยู่ หากไม่มีค่าในอาร์เรย์ ให้คืนค่า -1
อย่าใช้ indexOf เพื่อใช้ฟังก์ชันนี้!

Examples:
1.	linearSearch([10, 15, 20, 25, 30], 15) // 1
2.	linearSearch([9, 8, 7, 6, 5, 4, 3, 2, 1, 0], 4) // 5
3.	linearSearch([100], 100) // 0
4.	linearSearch([1,2,3,4,5], 6) // -1
5.	linearSearch([9, 8, 7, 6, 5, 4, 3, 2, 1, 0], 10) // -1
6.	linearSearch([100], 200) // -1

*/

function linearSearch(arr, key) {
  if (arr.length === 0) return -1;
  if (arr.pop() === key) return arr.length;
  return linearSearch(arr, key);
}
