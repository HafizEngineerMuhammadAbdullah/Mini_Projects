// Asynchronous Programming
// this function body will execute after a specified(delay) Time of period only once
// it requires two arguments , one is function(callback function) and second one is delay(delay is optional)
// by default,when we don't pass delay '0' is placed on the second argument
// setTimeout(() => {
//     console.log("Welcome to Asynchronous Programming in JS");
// }, 5000);

// function sum(a, b) {
//     console.log(a + b);
// }
// function calculator(a, b, sumCallBack) {
//     sumCallBack(a, b);
// }

// calculator(1, 2, sum);// sum is a call-back function that is passed as an argument to calculator function
// // so Call-Back works in Synchronous as well as in Asynchronous Programming
// const hello = () => {
//     console.log("hello");
// }

// setTimeout(hello, 0);


// for (var i = 0; i < 5; i++) {
//     setTimeout(() => {
//         console.log(i);
//     }, 1000);
// }


// CallBack HELL
// when we have multiple nested call-backs then it is called call-back hell
// it is also known as pyramid of doom because of its shape
// it is difficult to read and maintain the code in call-back hell
// it is also difficult to handle errors in call-back hell
// function getData(dataId, getNextData) {
//     setTimeout(() => {
//         console.log(`Data: ${dataId}`);
//         if (getNextData)
//             getNextData();//execute after 2 sec & after getting dataId
//     }, 2000);
// }

// Callback Hell (Pyramid of Doom)
// it is a problem in asynchronous programming when we have multiple nested call-backs & in JS
// getData(1, () => {
//     console.log("getting data 2...");
//     getData(2, () => {
//         console.log("getting data 3...");
//         getData(3, () => {
//             console.log("getting data 4...");
//             getData(4);
//         });
//     });
// });


// Promises in JS
// A Promise is an object that represents the eventual completion (or failure) of an asynchronous operation and its resulting value.
// A Promise is in one of these states:
// 1. Pending: initial state, neither fulfilled nor rejected.
// 2. Fulfilled(Resolve): meaning that the operation completed successfully.
// 3. Rejected: meaning that the operation failed.

// let promise = new Promise((resolve, reject) => {
//     console.log("Promise is pending...");
//     // resolve("Promise is resolved successfully");
//     reject("Promise is rejected");
// });



// Promise is pending...
// it is in pending state because we have not called resolve or reject function yet

// const getPromise = () => {
//     return new Promise((resolve, reject) => {
//         console.log("Promise is pending...");
//         resolve("Promise is resolved successfully");
//         // reject("Promise is rejected");
//     });
// }

// let promise1 = getPromise();
// promise1.then((data) => {
//     console.log("Success", data);
// });

// promise1.catch((error) => {
//     console.log("rejected", error);
// });



// function asyncFunc1() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("Async Function 1 is executed");
//             resolve("Async Function 1 is resolved successfully");
//         }, 4000);
//     });
// }

// function asyncFunc2() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("Async Function 2 is executed");
//             resolve("Async Function 2 is resolved successfully");
//         }, 6000);
//     });
// }

// console.log("Before executing async 1 functions");
// asyncFunc1().then((data) => {
//     // console.log("Success", data);
//     console.log("Before executing async 2 functions");
//     asyncFunc2().then((data) => {
//         // console.log("Success", data);
//     });
// });

// let p2 = asyncFunc2();
// p2.then((data) => {
//     console.log("Success",data);
// });


// let counter = 0;
// function incrementCounter() {
//     counter++;
//     console.log(counter);
// }

// incrementCounter();
// incrementCounter();
// incrementCounter();

// Promise Chaining :-
// function getData(dataId) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log(`Data: ${dataId}`);
//             resolve(`Data: ${dataId} is resolved successfully`);
//             // reject(`Data: ${dataId} is rejected`);
//         }, 5000);
//     });
// }

// getData(1).then((res) => {
//     console.log(res);
//     getData(2).then((res) => {
//         console.log(res);
//         getData(3).then((res) => {
//             console.log(res);
//             getData(4).then((res) => {
//                 console.log(res);
//                 getData(5).then((res) => {
//                     console.log(res);
//                     getData(6).then((res) => {
//                         console.log(res);
//                     }).catch((err) => {
//                         console.log(err);
//                     });
//                 });
//             });
//         });
//     });
// });

// Chain of then() is called Promise Chaining,
// // Chain of Promises is called Promise Chaining, it is a technique to avoid callback hell and to handle asynchronous operations in a more readable and maintainable way.
// getData(1).then((res) => {
//     console.log(res);
//     return getData(2);
// }).then((res) => {
//     console.log(res);
//     return getData(3);
// }).then((res) => {
//     console.log(res);
//     return getData(4);
// }).then((res) => {
//     console.log(res);
//     // return getData(5);
// });

// Async/Await in JS
// Async/Await is a syntactic sugar over Promises, it makes asynchronous code look like synchronous code and it is easier to read and maintain.
// Async/Await is built on top of Promises, it is a way to write asynchronous code in a more synchronous way.
// Async/Await is a way to handle asynchronous operations in a more readable and maintainable way.
// Async/Await is a way to avoid callback hell and to handle asynchronous operations in a more readable and maintainable way.
// It always returns a Promise, if the function body returns a value then it is wrapped in a resolved Promise, if the function body throws an error then it is wrapped in a rejected Promise.
// async function hello() {
//     console.log("Hello");
// }
// hello();


function api() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("API is called");
            resolve(200);
        }, 2000);
    });
}

async function getDataFromAPI() {
    await api();
    console.log("Data is received from API");
}

// getDataFromAPI();

function getData(dataId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log(`Data: ${dataId}`);
            resolve(`Data: ${dataId} is resolved successfully`);
            // reject(`Data: ${dataId} is rejected`);
        }, 2000);
    });
}

// async function getDataFromAPI() {
//     console.log("Before getting data from API");
//     await getData(1);
//     await getData(2);
//     await getData(3);
//     await getData(4);
//     await getData(5);
//     await getData(6);
// }

// getDataFromAPI();

// IIFE (Immediately Invoked Function Expression) with Async/Await
// IIFE is a function that is executed immediately after it is defined, it is a way to create a new scope and to avoid polluting the global scope.
// also known as Self-Invoking Function, it is an anonymous function without a name
(async function () {
    console.log("Before getting data from API");
    await getData(1);
    await getData(2);
    await getData(3);
    await getData(4);
    await getData(5);
    await getData(6);
}());