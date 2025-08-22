/*

EX19 - capitalizeFirstWrite a recursive function called capitalizeFirst. Given an array of strings, capitalize the first letter of each string in the array.

// capitalizeFirst(['car','taco','banana']); // ['Car','Taco','Banana']

*/

function capitalizeFirst(arr) {
  if (arr.length === 0) return [];
  let str = arr.shift();
  let array = [];
  return array.concat(
    str[0].toUpperCase() + str.slice(1),
    capitalizeFirst(arr)
  );
}

function capitalizeWords(array) {
  if (array.length === 1) {
    return [array[0].toUpperCase()];
  }
  let res = capitalizeWords(array.slice(0, -1));
  res.push(array.slice(array.length - 1)[0].toUpperCase());
  return res;
}
