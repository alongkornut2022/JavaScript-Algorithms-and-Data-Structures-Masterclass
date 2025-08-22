/*

EX11 - factorial
Write a function factorial which accepts a number and returns the factorial of that number. 
A factorial is the product of an integer and all the integers below it; e.g., 
factorial four ( 4! ) is equal to 24, because 4 * 3 * 2 * 1 equals 24.  factorial zero (0!) is always 1.

//factorial(1) // 1
// factorial(2) // 2
// factorial(4) // 24
// factorial(7) // 5040


*/

// Loop
function factorial(number) {
  if (number === 0) return 1;
  let arrNumber = [];
  let sumFactorial = 1;

  for (let i = 1; i < number + 1; i++) {
    arrNumber.push(i);
  }

  for (let item of arrNumber) {
    sumFactorial *= item;
  }

  return sumFactorial;
}

function factorial(num) {
  let total = 1;
  for (let i = num; i > 1; i--) {
    total *= i;
  }
  return total;
}

// Recursive

function factorial(num) {
  if (num === 1) return 1;
  return num * factorial(num - 1);
}
