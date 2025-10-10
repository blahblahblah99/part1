// File: script.js
// Desc: This file shows a few algorithms
// Author: Keegan Hughes
// Date: 08/08/2025
// Modified: 05/09/2025

const array = [11, 5, 8, 3, 25, 16, 31, 45, 14, 20];
console.log(array);
array.sort(function(a, b){return a - b});
console.log(array);

array.push(19, 23, 30);
array.sort(function(a, b){return a - b});
console.log(array);

const numsremov = [8, 31];
numsremov.forEach(num => {
  const index = array.findIndex(n => n === num);
  if (index !== -1){
    array.splice(index, 1);
  }
})
console.log(array);

function sequentialSearch(arraySearch, target) {
  let found = -1;
  console.log(`Array to search: ${arraySearch}`);
  console.log(`Target to find: ${target}`);
  for (i = 0; i < arraySearch.length; i++) {
    console.log(`arraySearch[${i}]: ${arraySearch[i]}`);
    if (arraySearch[i] == target) {
      found = i;
      break;
    }
  }
  return found;
};
console.log(sequentialSearch(array, 14));

function binarySearch(searchArray, target) {
  let found = -1;
  console.log(`Array to search: ${searchArray}`);
  console.log(`Target to find: ${target}`);

  let start = 0;
  let end = searchArray.length - 1;
  console.log(`Start: ${start}, End: ${end}`);

  while (start <= end) {
    let mid = Math.floor((start + end) / 2);
    console.log(`Mid: ${mid}`);

    if (searchArray[mid] == target) {
      console.log(`SearchArray[${mid}] :${searchArray[mid]}`);
      found = mid;
      break;
    } else if (searchArray[mid] < target) {
      console.log(`SearchArray[${mid}] :${searchArray[mid]}`);
      start = mid + 1;
      console.log(`Start: ${start}, End: ${end}`);
    } else {
      console.log(`SearchArray[${mid}] :${searchArray[mid]}`);
      end = mid - 1;
      console.log(`Start: ${start}, End: ${end}`);
    }
  }
  return found;
}
console.log(binarySearch(array, 25));