/*

EX22 - stringifyNumbers

Write a function called stringifyNumbers which takes in an object and finds all of the values which are numbers and converts them to strings. 
Recursion would be a great way to solve this!

เขียนฟังก์ชันชื่อ stringifyNumbers ซึ่งรับวัตถุและค้นหาค่าทั้งหมดที่เป็นตัวเลขและแปลงเป็นสตริง
การเรียกซ้ำจะเป็นวิธีที่ดีในการแก้ปัญหานี้!

let obj = {
    num: 1,
    test: [],
    data: {
        val: 4,
        info: {
            isRight: true,
            random: 66
        }
    }
}

*/

function stringifyNumbers(obj) {
  var newObj = {};
  for (var key in obj) {
    if (typeof obj[key] === 'number') {
      newObj[key] = obj[key].toString();
    } else if (typeof obj[key] === 'object' && !Array.isArray(obj[key])) {
      newObj[key] = stringifyNumbers(obj[key]);
    } else {
      newObj[key] = obj[key];
    }
  }
  return newObj;
}
