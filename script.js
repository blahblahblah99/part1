// File: script.js
// Desc: This file shows a few algorithms
// Author: Keegan Hughes
// Date: 08/08/2025
// Modified: 05/09/2025

// Defines the original array
const array = [11, 5, 8, 3, 25, 16, 31, 45, 14, 20];
console.log(array);
// Sorts the array into numerical order
array.sort(function(a, b){return a - b});
console.log(array);

// Adds 3 extra numbers to the end of the array, and then sorts it numerically again
array.push(19, 23, 30);
array.sort(function(a, b){return a - b});
console.log(array);

// Defines 2 numbers we want to remove
const numsremov = [8, 31];
// Finds the index's of the values we want to remove, and then removes them from the array
numsremov.forEach(num => {
  const index = array.findIndex(n => n === num);
  if (index !== -1){
    array.splice(index, 1);
  }
})
console.log(array);

// Defines the function for linear searching through an array and then returning the index of the specified target
function sequentialSearch(arraySearch, target) {
  // Set up the found variable, set the found variable to -1
  let found = -1;
  // Console.log
  console.log(`Array to search: ${arraySearch}`);
  console.log(`Target to find: ${target}`);
  // Loop through the array
  for (i = 0; i < arraySearch.length; i++) {
    // log out the current element
    console.log(`arraySearch[${i}]: ${arraySearch[i]}`);
    // Test to see we have found the target
    if (arraySearch[i] == target) {
      found = i;
      break;
    }
  }
  return found;
};
console.log(sequentialSearch(array, 14));
console.log(sequentialSearch(array, 99));
console.log(sequentialSearch(array, 19));
console.log(sequentialSearch(array, 8));

// Defines the function for binary searching through an array and then returning the index of the specified target
function binarySearch(searchArray, target) {
  // Set the found value to -1 (not found)
  let found = -1;
  console.log(`Array to search: ${searchArray}`);
  console.log(`Target to find: ${target}`);

  // init the start and end points
  let start = 0;
  let end = searchArray.length - 1;
  console.log(`Start: ${start}, End: ${end}`);

  // Loop through the array while the start does not meet the end
  while (start <= end) {
    // find the midpoint
    let mid = Math.floor((start + end) / 2);
    console.log(`Mid: ${mid}`);

    // Test if the element is present at the mid point
    if (searchArray[mid] == target) {
      console.log(`SearchArray[${mid}] :${searchArray[mid]}`);
      found = mid;
      break;
    } else if (searchArray[mid] < target) {
      // look at the right side of the array
      console.log(`SearchArray[${mid}] :${searchArray[mid]}`);
      start = mid + 1;
      console.log(`Start: ${start}, End: ${end}`);
    } else {
      // look at the left side of the array
      console.log(`SearchArray[${mid}] :${searchArray[mid]}`);
      end = mid - 1;
      console.log(`Start: ${start}, End: ${end}`);
    }
  }
  return found;
}
console.log(binarySearch(array, 25));
console.log(binarySearch(array, 5));
console.log(binarySearch(array, 31));
console.log(binarySearch(array, 30));