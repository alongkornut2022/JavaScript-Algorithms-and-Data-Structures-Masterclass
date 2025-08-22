function validAnagram(first, second) {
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


1.	validAnagram('', '') // true
2.	validAnagram('aaz', 'zza') // false
3.	validAnagram('anagram', 'nagaram') // true
4.	validAnagram("rat","car") // false) // false
5.	validAnagram('awesome', 'awesom') // false
6.	validAnagram('amanaplanacanalpanama', 'acanalmanplanpamana') // false
7.	validAnagram('qwerty', 'qeywrt') // true
8.	validAnagram('texttwisttime', 'timetwisttext') // true

