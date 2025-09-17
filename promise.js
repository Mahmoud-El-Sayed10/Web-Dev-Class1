function test(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Promise resolved");
        }, 5000);
    });
}

async function asyncTest(){ // async is another way to write promises
    const result = await test(); // We can remove await and it will still work since we are logging inside the function
    console.log(result); //Also removed the variable and logged directly
    return "Async function finished"; // This will be returned after the promise is resolved
}

try {
    const result = await asyncTest(); // Top level await
    console.log(result);
}
catch (error) {
    console.error("Error:", error); // Catch any error that might occur in the async function
}

const result = await asyncTest();
console.log(result);

function randomPromise(){
    return new Promise((resolve) => {
        setTimeout (() => {
            const value = Math.random();

            if (value < 0.5){
                reject ("Value is less than 0.5");
            } else {
                resolve ("Value is greater than or equal to 0.5");
            }
        }, 1000);
    });
}

async function asyncRandom(){
    const value = Math.random();
    if (value < 0.5){
        throw new Error("Value is less than 0.5");
    }
    resolve(value);
}
