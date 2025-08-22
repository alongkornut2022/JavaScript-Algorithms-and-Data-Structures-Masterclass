/*

EX12 - productOfArray
Write a function called productOfArray which takes in an array of numbers and returns the product of them all.

// productOfArray([1,2,3]) // 6
// productOfArray([1,2,3,10]) // 60

*/

// Loop
function productOfArray(number) {
  let sumMultiply = 1;

  for (let item of number) {
    sumMultiply *= item;
  }

  return sumMultiply;
}

// Recursive

function productOfArray(number) {
  if (number.length === 0) return 1;
  return number.pop() * productOfArray(number);
}

function productOfArray(arr) {
  if (arr.length === 0) return 1;
  return arr[0] * productOfArray(arr.slice(1));
}
