/*

EX08 - Sliding Window - minSubArrayLen

Write a function called minSubArrayLen which accepts two parameters - an array of positive integers and a positive integer.
This function should return the minimal length of a contiguous subarray of which the sum is greater than or equal to the integer passed to the function. 
If there isn't one, return 0 instead.

Examples:
1.	minSubArrayLen([2,3,1,2,4,3], 7) // 2 -> because [4,3] is the smallest subarray
2.	minSubArrayLen([2,1,6,5,4], 9) // 2 -> because [5,4] is the smallest subarray
3.	minSubArrayLen([3,1,7,11,2,9,8,21,62,33,19], 52) // 1 -> because [62] is greater than 52
4.	minSubArrayLen([1,4,16,22,5,7,8,9,10],39) // 3
5.	minSubArrayLen([1,4,16,22,5,7,8,9,10],55) // 5
6.	minSubArrayLen([4, 3, 3, 8, 1, 2, 3], 11) // 2
7.	minSubArrayLen([1,4,16,22,5,7,8,9,10],95) // 0

Time Complexity - O(n)
Space Complexity - O(1)

*/

function minSubArrayLen(arr, num) {
  let maxSum = 0;
  let tempSum = 0;

  for (let i = 0; i < arr.length; i++) {}
}

// function minSubArrayLen(arr, num) {
//   let maxSum = 0;
//   let tempSumLeftUp = 0;
//   let tempSumRightDown = 0;
//   let minLenLeftUp = 0;
//   let minLenRightDown = 0;
//   let minLen = 0;

//   for (let i = 0; i < arr.length; i++) {
//     maxSum += arr[i];
//   }
//   tempSumLeftUp = maxSum;
//   tempSumRightDown = maxSum;

//   for (let i = 0; i < arr.length; i++) {
//     tempSumLeftUp = tempSumLeftUp - arr[i];
//     minLenLeftUp = tempSumLeftUp >= num ? arr.length - 1 - i : minLenLeftUp;
//   }

//   for (let i = arr.length - 1; i < 0; i--) {
//     tempSumRightDown = tempSumRightDown - arr[i];
//     minLenRightDown = tempSumRightDown >= num ? i + 1 : minLenRightDown;
//   }
//   console.log(minLenRightDown);

//   if (minLenLeftUp === 0 && minLenRightDown === 0) {
//     return 0;
//   } else if (minLenLeftUp === 0 || minLenRightDown === 0) {
//     return (minLen = Math.max(minLenLeftUp, minLenRightDown));
//   } else {
//     return (minLen = Math.min(minLenLeftUp, minLenRightDown));
//   }
// }

function minSubArrayLen(nums, sum) {
  let total = 0;
  let start = 0;
  let end = 0;
  let minLen = Infinity;

  while (start < nums.length) {
    // if current window doesn't add up to the given sum then
    // move the window to right
    if (total < sum && end < nums.length) {
      total += nums[end];
      end++;
    }
    // if current window adds up to at least the sum given then
    // we can shrink the window
    else if (total >= sum) {
      minLen = Math.min(minLen, end - start);
      total -= nums[start];
      start++;
    }
    // current total less than required total but we reach the end, need this or else we'll be in an infinite loop
    else {
      break;
    }
  }

  return minLen === Infinity ? 0 : minLen;
}
