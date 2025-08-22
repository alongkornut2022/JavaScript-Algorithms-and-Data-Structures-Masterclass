/* 

EX06 - Multiple Pointers - isSubsequence

Write a function called isSubsequence which takes in two strings and checks whether the characters in the first string form a subsequence of the characters in the second string. 
In other words, the function should check whether the characters in the first string appear somewhere in the second string, 
without their order changing.

Examples:
1.	isSubsequence('hello', 'hello world'); // true
2.	isSubsequence('sing', 'sting'); // true
3.	isSubsequence('abc', 'abracadabra'); // true
4.	isSubsequence('abc', 'acb'); // false (order matters)

Your solution MUST have AT LEAST the following complexities:
Time Complexity - O(N + M)
Space Complexity - O(1)

*/

function isSubsequence(first, second) {
  let left = 0;
  let right = first.length - 1;
  let count = 0;

  while (left < right) {
    for (let i = 0; i < second.length - 1; i++) {
      if (first[left] === second[i]) {
        left++;
        count += 1;
      }
      if (first[right] === second[second.length - i - 1]) {
        right--;
        count += 1;
      }
    }
  }
  if (count === first.length) {
    return true;
  } else {
    return false;
  }
}
