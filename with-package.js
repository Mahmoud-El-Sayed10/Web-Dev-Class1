import _ from 'lodash';

const array = [1, 4, 5, 3 ,5, 8, 8, 6];

console.log(_.sortBy (array));

//Sets are a collection of unique values
const newSet = new Set(array); //Convert array to set
console.log(Array.from(newSet)); //Convert set back to a new array
