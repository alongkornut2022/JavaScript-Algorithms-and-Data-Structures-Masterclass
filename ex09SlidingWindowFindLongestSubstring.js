/*

EX09 - Sliding Window - findLongestSubstring

Write a function called findLongestSubstring, 
which accepts a string and returns the length of the longest substring with all distinct characters.

1.	findLongestSubstring('') // 0
2.	findLongestSubstring('rithmschool') // 7
3.	findLongestSubstring('thisisawesome') // 6
4.	findLongestSubstring('thecatinthehat') // 7
5.	findLongestSubstring('bbbbbb') // 1
6.	findLongestSubstring('longestsubstring') // 8
7.	findLongestSubstring('thisishowwedoit') // 6

Time Complexity - O(n)

*/

function findLongestSubstring(str) {
  let longest = 0;
  let seen = {};
  let start = 0;

  for (let i = 0; i < str.length; i++) {
    let char = str[i];
    if (seen[char]) {
      start = Math.max(start, seen[char]);
    }
    // index - beginning of substring + 1 (to include current in count)
    longest = Math.max(longest, i - start + 1);
    // store the index of the next char so as to not double count
    seen[char] = i + 1;
  }
  return longest;
}

function findLongestSubstring() {
  // add whatever parameters you deem necessary - good luck!
}
