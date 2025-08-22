/*

EX41 - Divide and Conquer - countZeroes

Given an array of 1s and 0s which has all 1s first followed by all 0s, 
write a function called countZeroes, which returns the number of zeroes in the array.

1.	countZeroes([1,1,1,1,0,0]) // 2
2.	countZeroes([1,0,0,0,0]) // 4
3.	countZeroes([0,0,0]) // 3
4.	countZeroes([1,1,1,1]) // 0

Time Complexity - O(log n)

*/

function countZeroes(array) {
  let min = 0;
  let max = array.length - 1;

  while (min < max) {
    let middle = Math.floor((min + max) / 2);

    if (array[middle] > 0) {
      min = middle + 1;
    } else if (array[middle] < 1) {
      min = middle + 1;
    } else {
      max = middle - 1;
    }
  }
  return 0;
}
