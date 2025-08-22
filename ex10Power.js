/*

EX10 - power

Write a function called power which accepts a base and an exponent. 
The function should return the power of the base to the exponent. 
This function should mimic the functionality of Math.pow()  
- do not worry about negative bases and exponents.

// power(2,0) // 1
// power(2,2) // 4
// power(2,4) // 16

*/

// LOOP
function power(numFirst, numSecond) {
  let numSum = 1;
  if (numSecond === 0) return 1;
  for (let i = 0; i < numSecond; i++) {
    numSum *= numFirst;
  }
  return numSum;
}

// Recursive
function power(numFirst, numSecond) {
  if (numSecond === 0) return 1;
  return numFirst * power(numFirst, numSecond - 1);
}
