/*
Frequency Counter - sameFrequency
Write a function called sameFrequency. Given two positive integers, find out if the two numbers have the same frequency of digits.
Your solution MUST have the following complexities:
Time: O(N)
Sample Input:
1.	sameFrequency(182,281) // true
2.	sameFrequency(34,14) // false
3.	sameFrequency(3589578, 5879385) // true
4.	sameFrequency(22,222) // false

*/

function sameFrequency(numberFirst, numberSecond) {
  let first = String(numberFirst);
  let second = String(numberSecond);

  if (first.length !== second.length) {
    return false;
  }

  const lookup = {};

  for (let i = 0; i < first.length; i++) {
    let letter = first[i];
    lookup[letter] ? (lookup[letter] += 1) : (lookup[letter] = 1);
  }

  for (let i = 0; i < second.length; i++) {
    let letter = second[i];
    lookup[letter] ? (lookup[letter] -= 1) : false;
  }

  return true;
}
