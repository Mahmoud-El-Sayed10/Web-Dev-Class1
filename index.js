function sayHello(){
    console.log("# Hello, World!");
}


function exchangeVariables(a,b){
    let temp = a;
    a = b;
    b = temp;
    console.log(`a: ${a}, b: ${b}`)
}
exchangeVariables(1,2);


function Multiply(a,b){
    if (typeof a !== "number" || typeof b !== "number"){
        throw new Error("Both arguments must be numbers.");
}
return a * b;
}

function sayHelloToUser(name){
    return "Hello, " + name + "!";
}
console.log(sayHelloToUser(Mahmoud));

function isEven(a){
    if (a % 2 == 0){
        return true;
    }
    else{ //Not Mandatory
        return false;
    }
}
// function isEven(a){
//   return a % 2 == 0;
// }

const myObject = {
    name: "John Doe",
    age: 30,
};

console.log(myObject);
myObject.name = "Jane Doe";
myObject.age = 25;

console.log(myObject);

function updateAge(obj){
    obj.age = 20;
}
updateAge(myObject);
console.log(myObject);

// ARRAYS EXERCISES
//Find the Sum of Elts of an Array
const Array = [1,2,3,4,5];
function sumEveryElement(array){
    let sum = 0;
    for (let i = 0; i < array.length; i++){
        sum += array[i];
    }
}
console.log(sumEveryElement(Array));

//Find Max Method 1
function findMax(array){
    let max = array [0];
    for (i=0; i<array.length - 1; i++){
        if (array[i]>max){
        max = array[i];
        }
    }
    return max;
}

// Find Max Method 2 - The JS way
function findGreatestElement(array){
    return array.reduce((max,current) => Math.max(max, current), array[0]);
}

//Reverse an array
function reverseArray(array){
    let tempArray = [];
    for (i=array.length - 1; i >= 0; i--){
        tempArray.push(array[i]);
    }
    return tempArray;
}

//Calculate average value of the array
function calcAvgValue(array){
    const sum = array.reduce((acc, curr) => acc + curr, 0);
    return sum / array.length;
}

//Calculate the Sum of the elements
function calcSum(array){
    const sum = array.reduce((acc, curr) => acc + curr, 0);
    return sum;
}

// Find the Greatest element in the array
function findGreatestElement(array){
    if (array.length === 0){
        throw new Error("Array is empty");
    }
    return array.reduce((max,current) => Math.max(max, current), array[0]);
}

//Find the index of an element in an array
function findIndex(array, element){
    for (let i = 0; i < array.length; i++){
        if (array[i] === element){
            return i;
        }
    }
    return -1; //Element not found
}

//Check if an array contains a specific element
function containsElement(array, element){
    return array.includes(element);
}
//OR
function containsElement2(array, element){
    for (let i = 0; i < array.length; i++){
        if (array[i] === element){
            return true;
        }

    return false;
    }
}

//Remove duplicates from an array
function removeDuplicates(array){
    return [...new Set(array)];
}
//OR
function removeDuplicates2(array){
    const uniqueArray = [];
    for (let i = 0; i < array.length; i++){
        if (!uniqueArray.includes(array[i])){
            uniqueArray.push(array[i]);
        }
    }
    return uniqueArray;
}
//OR
function removeDuplicates3(array){
    const uniqueArray = [];
    array.forEach((item) => {
        if (!uniqueArray.includes(item)){
            uniqueArray.push(item);
        }
    });
    return uniqueArray;
}

// Fibonacci Sequence
function fibonacci(n){
    if (n <= 0) return [];
    if (n === 1) return [0];
    if (n === 2) return [0, 1];
    const fibSeq = [0, 1];
    for (let i = 2; i < n; i++){
        fibSeq.push(fibSeq[i - 1] + fibSeq[i - 2]);
    }
    return fibSeq;
}
console.log(fibonacci(10));
