//Variable
{
    var name = "anything";
}
console.log(name); {
    let a = 1;
    console.log(a);
} {
    let a = 2;
    console.error(a);
}
//DataTypes in JS:
let age = 29;
console.log(typeof age);
let price = 22.0003003003;
console.log(typeof price);
let fullName = "Abdullah";
let isFollow = false;
let x;
let c = null;
let y = BigInt("123");
let z = Symbol("Hello!");
//Objects In JavaScript(collection of values)
const student = {
    name: "Dr Abdullah Khalid",
    age: 19,
    cgpa: 9.2,
    isPass: true
};
student["age"] = student["age"] + 1;
console.log(student["age"]);
student["name"] = "Dr Hafiz Professor Muhammad Abdullah";
console.log(student["name"]);
//task1 related to Objects In JavaScript
const product = {
    title: "Ball Pen",
    rating: 4,
    isDeal: true,
    offer: 5,
    price: 270
};
console.log(product); //print the product
console.log(typeof product);
//task2 related to Objects In JavaScript
const profile = {
    userName: "Dr Abdul",
    isFollow: true,
    followers: 569000,
    posts: 195,
    following: 4,
    detail: "codeWithAbdullah|Ex-Nasa,Space Company"
};
console.log(profile);
console.log(typeof profile);
console.log(typeof profile["userName"]);
console.log(typeof profile["isFollow"]);
console.log(typeof profile["followers"]);
console.log(typeof profile["posts"]);
console.log(typeof profile["following"]);
console.log(typeof profile.detail);
//Arithmetic Operators In JavaScript:
let a = 10;
let b = 5;
console.log("a = ", a, " & b = ", b);
//Addition:
console.log("a + b = ", a + b);
//Subtraction:
console.log("a - b = ", a - b);
//Multiplication:
console.log("a * b = ", a * b);
//Division:
console.log("a / b = ", a / b);
//Modulus(Modulo / Remainder) Operator:
console.log("a % b = ", a % b);
//Exponentiation Operator:
console.log("a ** b = ", a ** b);

//Unary Operators In JavaScript:
let t = 5;
console.log("t = ", t);
//Increment Operators In JavaScript:
console.log("t++ = ", t++);
console.log("t = ", t);
console.log("++t = ", ++t);
//Decrement Operators In JavaScript:
console.log("t-- = ", t--);
console.log("--t = ", --t);
//Assignment Operators In JavaScript:
var q = 5;
var p = 10;
//Addition Assignment Operator:
p += q;
console.log("p += q => ", p);
//Subtraction Assignment Operator:
p -= q;
console.log("p -= q => ", p);
//Multiplication Assignment Operator:
p *= q;
console.log("p *= q => ", p);
//Division Assignment Operator:
p /= q;
console.log("p /= q => ", p);
//Modulus(Remainder) Assignment Operator:
p %= q;
console.log("p %= q => ", p);
//Exponentiation Assignment Operator:
p **= q;
console.log("p **= q => ", p);
//Conditional Statements In JavaScript:
let num = 10;
if (num > 0) {
    console.log("Number is positive")
} else if (num < 0) {
    console.log("Number is negative")
} else {
    console.log("Number is zero")
}
//conditional task 1
let loggedIn = true;
if (loggedIn) {
    console.log("Welcome!");
} else {
    console.log("Please login");
}
//Ternary Operator In JavaScript:
let myAge = 19;
let result = age > 18 ? "You are adult" : "You are not adult"; //simpler,compact if-else.
console.log(result);
//OR
let yourAge = 19;
yourAge > 18 ? console.log("You are adult") : console.log("You are not adult");
//let's Practice if-else and ternary operator:
let myNum = prompt("Enter a Number:");
//Using if-else:
if (myNum % 5 === 0) {
    console.log("Given inputted number is a multiple of 5");
} else {
    console.log("Given inputted number is not a multiple of 5");
}
//using Ternary Operator:
myNum % 5 === 0 ? console.log("Given inputted number is a multiple of 5") : console.log("Given inputted number is not a multiple of 5");
//Grade Calculation using if-else-if statement:
let marks = prompt("Enter your Marks (0-100):...");
if (marks > 0 || marks <= 100) {
    if (marks >= 90 && marks <= 100) {
        console.log("Congratulation,Your Grade is A+");
    } else if (marks >= 70 && marks < 90) {
        console.log("Your Grade is B");
    } else if (marks >= 60 && marks < 70) {
        console.log("Your Grade is C");
    } else if (marks >= 50 && marks < 60) {
        console.log("Your Grade is D");
    } else {
        console.log("Your Grade is F,Better Luck for the next time");
    }
} else {
    console.log("Invalid Marks! , Please enter a valid marks between 0 to 100");
}
//Loop(Iteration) statement:
//1:For Loop:
for (let i = 0; i <= 5; ++i) {
    console.log("Dr Abdullah");
}
//2: while Loop:
let i = 1;
let sum = 0;
while (i <= 5) {
    sum += i;
    ++i;
}
console.log("sum = ", sum);
//do-while Loop:
i = 1;
do {
    console.log("i = ", i);
    i++;
} while (i <= 5);
//for-of Loop:
let str = "DrAbdullah";
let size = 0;
for (let val of str) { //iterator -> characters
    console.log("val = ", val);
    size++;
}
console.log("My String length/size is: ", size);
//for-in Loop:
let myStudent = {
    name: 'Abdul',
    age: 19,
    cgpa: 9.3,
    isPass: true

};
for (let key in myStudent) {
    console.log("key = ", key, "value = ", myStudent[key]); //return the key of Object.
}
//Print All Even Numbers from '0' to '100' Using Loop:
for (let i = 0; i <= 100; i += 2) {
    console.log("even number : ", i);
}
for (let num = 0; num <= 100; ++num) {
    if (num % 2 === 0) {
        console.log("Even Number : ", num);
    }
}
//Guessing Number Game:
let randomNum = 10;
let attempt = 0;
let gameNum = prompt("Enter your Guessing Number to check:...");
while (gameNum != randomNum) {
    attempt++;
    if (gameNum < randomNum) {
        alert("Your Guessing number is too low,so please Enter your Guess Number again");
        gameNum = prompt("Enter your Guessing Number to check: ...");
    } else if (gameNum > randomNum) {
        alert("Your Guessing number is too high,so please Enter your Guess Number again");
        gameNum = prompt("Enter your Guessing Number to check: ...");
    }
}
alert("Congratulation! , You have Guess the number in " + attempt + " attempt");
//Strings:
let str1 = "DrAbdul";
let str2 = 'DrAbdul';
//Template Literal:
let specialString = `This is a template literal`;
console.log(specialString);
console.log(typeof specialString);
let obj = {
    item: "pen",
    price: 10,
};
console.log("the cost of", obj.item, "is", obj.price, "rupees");
let output = `the cost of ${obj.item} is ${obj.price} rupees`;
console.log(output);
//String:
let str3 = "             Dr      Abdullah         ";
console.log(str3);
let str4 = "IloveJavaScript";
//slice():
console.log(str4.slice(1, 5));
//concatenate():
let firstName = "Dr";
let lastName = "Abdullah";
console.log(lastName.concat(firstName));
let fullName1 = firstName + " " + lastName;
console.log(fullName1);
//replace():
let msg = "hellololo";
console.log(msg.replaceAll('lo', 'p'));
//charAt():
console.log(msg.charAt(2));
//Immutable Nature Of String:
msg[0] = 'y';
console.log(msg);
//Let's Practice String:
let userName = prompt("Enter Your Name Here:...");
userName = `@${userName}${userName.length}`;
console.log("Your New UserName is : ", userName);
//Array Data Structure:
let myMarks = [83, 34, 34, 67, 89, 23, 56];
console.log(myMarks);
console.log(myMarks.length);
//Loop over an Array:
//Print all  the elements(items) of Array:
let heroes = ["ironman", "thor", "hulk", "shaktiman", "spiderman", "antman"];
//standard loop:
for (let idx = 0; idx < heroes.length; ++idx) {
    console.log(heroes[idx]);
}
//another way of writing loop:
for (let idx = 1; idx <= heroes.length; ++idx) {
    console.log(heroes[idx - 1]);
}
//using for-of loop:
for (let hero of heroes) {
    console.log(hero); //accessing the individual items(elements) of array without using index
}
//Let's Practice:
let yourMarks = [];
let Sum = 0;
let sz = prompt(" Enter the size of array:...");
//take the value of Marks for each student of the class  as input from the user:
for (let i = 0; i < yourMarks.length; ++i) {
    yourMarks[i] = Number(prompt("Enter the elements or items in an Array:..."));
}
document.writeln();
//using for-in loop:
document.write("Your marks are:...");
for (let marks of yourMarks) {
    document.write(marks, " ");
}
document.writeln();
for (let marks in yourMarks) {
    Sum += marks;
}
document.writeln();
let avg = sum / yourMarks.length;
document.write("the average marks of the entire class is ", avg);
//AnotherTask:
let items = [250, 645, 300, 900, 50];
for (let j = 0; j < items.length; ++j) {
    items[j] -= (items[j] / 10);
}
console.log(items);
//how do we track the index of any array using for-of-loop:
let k = 0;
for (let val of items) {
    let offer = val / 10;
    items[k] = items[k] - offer;
    console.log(`value after offer = ${items[k]}`);
    k++;
}
console.log(items);
//Array Methods:
let foodItems = ["potato", "apple", "litchi", "tomato"];
foodItems.push("chips", "burger", "paneer");
console.log(foodItems);
let deleteItems = foodItems.pop();
console.log(foodItems);
console.log(deleteItems);
//Concatenation:
let marvelHeroes = ["thor", "spiderman", "ironman"];
let dcHeroes = ["superman", "batman"];
let indianHeroes = ["shaktiman", "kirish"];
let Heroes = marvelHeroes.concat(dcHeroes, indianHeroes);
console.log(Heroes);
Heroes.unshift("Abdul");
let deleteVal = Heroes.shift();
//slice():
console.log(Heroes.slice());
//splice():
let arr = [1, 2, 3, 4, 5, 6, 7];
arr.splice(2, 2, 101, 102);
//Add Element:
arr.splice(2, 0, 1234);
//delete element:
arr.splice(3, 1);
//Replace Element:
arr.splice(4, 1, 12);
//Let's Practice Array:
let arr1 = ["Bloomberg", "Microsoft", "Uber", "Google", "IBM", "Netflix"];
arr1.shift();
console.log(arr1);
arr1.splice(1, 1, "Ola");
console.log(arr1);
arr1.push("Amazon");
console.log(arr1);
//Functions In JavaScript:
//Function definition:
function sum1(a, b) {
    let s = a + b;
    console.log("before return");
    return s;
    console.log("before return");
}
let val = sum1(23, 34);
console.log(val);
//ArrowFunction://here the arrowSum function name treat as a variable for storing a value which was returned by a function
const arrowSum = (a, b) => {
    console.log(a + b);
};
arrowSum(2, 3);
let printHello = () => console.log("Print Hello");

printHello();
//Let's Practice Functions:
//using normal function:
function countVowels(string) {
    let count = 0;
    string = string.toLowerCase();
    for (let i = 0; i < string.length; ++i) {
        if (string[i] === 'a' | string[i] === 'e' | string[i] === 'i' | string[i] === 'o' | string[i] === 'u') {
            count++;
        }
    }
    return count;
}

function myVowels(string) {
    count = 0;
    for (let char of string) {
        if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
            count++;
        }
    }
    return count;
}
//using Arrow Function:
let vowels = (string) => {
    let count = 0;
    string = string.toLowerCase();
    for (let i = 0; i < string.length; ++i) {
        if (string[i] === 'a' || string[i] === 'e' || string[i] === 'i' || string[i] === 'o' || string[i] === 'u') {
            count++;
        }
    }
    return count;
};
//Alert Keyword:
alert("Thanks for watching this video!");
alert("I will see you next time");
window.alert("Ok Abdullah!");
//Variable:
var userAlert = "Abdul";
document.write(userAlert);
//For Each Loop:
let arr2 = ["karachi", "lahore", "Islamabad"];
arr2.forEach(function printVal(val) {
    console.log(val);
})
//using Arrow Function:
arr2.forEach((val, idx, arr2) => {
    console.log(val.toUpperCase(), idx, arr2);
});
//Let's Practice:
let n = [1, 2, 3, 4, 5, 6];
//Using For Each Loop(Arrow CallBack Function):
n.forEach((n, idx) => {
    console.log("square of val = " + n ** 2, idx);
});
//Using For Each Loop(Normal Call Back Function):
n.forEach(function square(n, idx) {
    console.log("square of value = " + n * n, idx);
})
let calcSquare = (n, idx) => {
    console.log("square of val = " + n ** 2, idx);
};
//forEachLoop:
n.forEach(calcSquare);
//Some More Array Methods:
//Map Method:
let newArray = n.map((val) => {
    return val;
});
console.log(newArray);
//Filter Method:
let newArr = n.filter((val) => {
    return val % 2 === 0;
});
console.log(newArr);
//Reduce Method:
let out = n.reduce((res, curr) => {
    return res + curr;
});
console.log(out);
//to find the largest number:
let res = n.reduce((prev, curr) => {
    //using conditional operator:
    return prev > curr ? prev : curr;
});
//Let's Practice some Array Methods:
let marksOfStudent = [80, 90, 95, 98, 99, 100, 34, 56, 79, 89];
let newMarksArr = marksOfStudent.filter((marks) => {
    return marks >= 90;
});
console.log(newMarksArr);
//Another Practice question:
let number = Number(prompt("Input any positive number..."));
let myArr = [1, 2, 3, 4, 5, 6];
for (let i = 0; i < number; ++i) {
    myArr[i] = i + 1;
}
console.log(myArr);
//Calculate sum using reduce method:
let resultArr = myArr.reduce((res, curr) => {
    return res + curr;
});
console.log(resultArr);
//Calculate factorial(product) using reduce method:
resultArr = myArr.reduce((res, curr) => {
    return res * curr;
});
console.log(resultArr);
//DOM Manipulation:
let firstEl = document.querySelector("p"); //first elements
console.dir(firstEl);
//for all elements:
allEl = document.querySelectorAll("div"); //select all elements
console.dir(allEl);
//for first related className:
let myClass = document.querySelector(".myclass"); //first className
console.dir(myClass);
//DOM Properties:
let div = document.querySelector("div");
console.dir(div);
//select the heading:
let heading = document.querySelector("h1");
//Let's Practice DOM Concept:
heading = document.querySelector("h2");
console.dir(heading.innerText);
heading.innerText = heading.innerText + " from Apna College"; //contatenate
console.log(heading.innerText);
//Another Practice Qs:
let myDiv = document.querySelectorAll(".box");
console.log(myDiv);
console.log(myDiv[0]);
myDiv[0].innerText = "new unique value 1";
myDiv[1].innerText = "new unique value 2";
myDiv[2].innerText = "new unique value 3";
//Using For Loop:
idx = 1;
for (let divs of myDiv) {
    divs.innerText = `old unique value ${idx++}`;
}
//DOM Manipulation(Chapter 2):
div = document.querySelector("div");
console.log(div);
//set the backgroundColor of first div
div.style.backgroundColor = "green";
//set the text(font) size of first div
div.style.fontSize = "28px";
div.innerText = "Hello!";
div.style.visibility = "hidden";
//to get the attribute value:
let id = div.getAttribute("class");
console.log(id);
let script = document.querySelector("script");
console.log(script.getAttribute("src"));
//Creating and Inserting new Elements to Html using JavaScript:
let newBtn = document.createElement("button");
newBtn.innerText = "Click me!";
console.log(newBtn);
div = document.querySelectorAll("div");
div[1].append(newBtn.cloneNode(true)); //add the button to the end of second div node
div[2].prepend(newBtn.cloneNode(true)); //add the button to the starting of third div node
div[3].before(newBtn.cloneNode(true)); //add the button just before the fourth div node
div[4].after(newBtn); //add the button just after the fifth div node
h2 = document.querySelector("h2");
h2.after(newBtn);
//Add heading
heading = document.createElement("h1");
heading.innerHTML = "<i>I am new!</i>";
document.querySelector("body").prepend(heading);
document.querySelector("h1").remove();
//Let's Practice DOM Manipulation(Chapter 2):-
//Create a newbutton element:
myBtn = document.createElement("button");
//add some text inside the button
myBtn.innerText = "Click Me!";
myBtn.style.backgroundColor = "red";
myBtn.style.color = "white";
//select the body tag from HTML using JS and add the button to the top(start) of body element
document.querySelector("body").prepend(myBtn);
//Qs 2:
para = document.querySelector("p");
//add the new class name:
para.classList.add("newClass");
//Event & EventHandling:
let btn1 = document.querySelector("#btn1");
btn1.onclick = (evt) => {
    console.log(evt);
    console.log(evt.type);
    console.log(evt.target);
    console.log(evt.clientX, evt.clientY);
    console.log("you have clicked the button");
}
btn1.addEventListener("mouseover", () => {
    console.log("button was hover-handler1!");
});
btn1.addEventListener("mouseover", () => {
    console.log("button was hover - handler2!");
});
const handler = () => {
    console.log("button was hover-handler3!");
}
btn1.addEventListener("mouseover", handler);
btn1.addEventListener("mouseover", () => {
    console.log("button was hover - handler4!");
});
btn1.removeEventListener("mouseover", handler);
let box = document.querySelectorAll(".box");
box[1].onmouseover = (evt) => {
    console.log(evt);
    console.log(evt.type);
    console.log(evt.target);
    console.log(evt.clientX, evt.clientY);
    console.log("you are inside the box");
}
//Let's Practice Event & Event Handler:
console.log("you are trying to change the mode");
let modeBtn = document.querySelector("#mode1");
let currMode = "light";
modeBtn.addEventListener("click", () => {
    if (currMode === "light") {
        currMode = "dark";
        document.querySelector("body").style.backgroundColor = "black";
    } else {
        currMode = "light";
        document.querySelector("body").style.backgroundColor = "white";
    }
    console.log(currMode);
});
//Qs:Alternate method:
modeBtn = document.querySelector("#mode2");
let body = document.querySelector("body");
currMode = "light";
modeBtn.addEventListener("click", () => {
    if (currMode === "light") {
        currMode = "dark";
        body.classList.add("dark");
        body.classList.remove("light");
    } else {
        currMode = "light";
        body.classList.add("light");
        body.classList.remove("dark");
    }
    console.log(currMode);
});
//Classes & Objects:
const student1 = {
    fullName: "DrAbdullah",
    marks: 99.9,
    printMarks: function () {
        console.log("marks = ", this.marks);//this points to the current object. 
    }
};
//Prototype in JS(A special obj that have special properties and methods that automatically be inherited by the custom objects).
const employee = {
    calcTax() {
        console.log("tax rate is 10%");
    },
    calcRate: function () {
        console.log("rate is 50%");
    },
};
const Abdul = {
    salary: 100000,
    calcTax() {
        console.log("tax rate is 50%");
    },
};
Abdul.__proto__ = employee;
//Classes:
class ToyotaCar {
    constructor(brand, mileage) {
        console.log("creating an object");
        this.brand = brand;
        this.mileage = mileage;
    }
    start() {
        console.log("start!");
    }
    stop() {
        console.log("stop!");
    }
    setBrand(brand) {
        this.brand = brand;
    }
}
let fortuner = new ToyotaCar("fortuner", 10);//automatically invoke constructor
fortuner.setBrand("Fortuner");
let corolla = new ToyotaCar("corolla", 18);//automatically invoke constructor
//Inheritance in JS:
class Person {
    constructor() {
        console.log("enter parent constructor");
        console.log("homo sapiens!");
    }
    eat() {
        console.log("eat");
    }
    sleep() {
        console.log("sleep");
    }
    work() {
        console.log("do nothing!");
    }
}
class Engineer extends Person {
    constructor(branch) {
        console.log("enter child constructor");
        super();//to invoke parent class constructor 
        this.branch = branch;
        console.log("exit child constructor");
    }

    work() {
        super.eat();
        console.log("solve problems,build something!");
    }
}
class Doctor extends Person {
    work() {
        console.log("treat patients!");
    }
}
let AbdulObj = new Engineer("Computer Science");
// let person = new Person();
//Let's Practice Qs1 of Classes & Objects Topic
let DATA = "secret information";
class User {
    //properties:
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }
    viewData() {
        console.log(this.name);
        console.log(this.email);
        console.log("data = ", DATA);
    }
}
let student0 = new User("Abdullah", "abdul@gmail.com");
let student2 = new User("DrAbdullah", "abdul2@gmail.com");
//Let's Practice Qs2 of Classes & Objects Topic:
class Admin extends User {
    constructor(name, email) {
        super(name, email);
    }
    editData() {
        DATA = "reveal secret information";
    }
}
let admin = new Admin("Admin", "admin@gmail.com");
//Error Handling:
let ab = 10;
let bc = 15;
console.log(ab + bc);
try {
    console.log(ab / o);
} catch (err) {
    console.log(err);
}
console.log();
//Array:
var array = [];
array.push("fish", "octopus", "snake", "crocodile", "cockroach", "flies");
document.write("<br>");
for (let val of array) {
    document.write(val + "<br>");
}
array.splice(0, 1, "starfish");
for (let val of array) {
    document.write(val + "<br>");
}
//Synchronous & Asynchronous Programming: 
function hello() {
    console.log("hello");
}
setTimeout(hello, 2000);//timeout => 2s = 2000ms
setTimeout(() => {
    console.log("hello world!");
}, 8000);
//CallBack:
function sUm(a, b) {
    console.log(a + b);
}
function calculator(a, b, sumCallBack) {
    sumCallBack(a, b);
}
calculator(1, 2, sUm);
calculator(1, 2, (a, b) => {
    console.log(a + b);
});
//CallBack Hell:
function getData(dataId, getNextData) {
    //3s
    setTimeout(() => {
        console.log("data", dataId);
        if (getNextData) {
            getNextData();
        }
    }, 3000);
}
getData(1, () => {
    getData(2, () => {
        getData(3, () => {
            getData(4);
        });
    });
});
// getData(2);
// getData(3);
//Promises in JS:
let promise = new Promise((resolve, reject) => {
    console.log("I am a promise");
    // resolve("succeed");
    reject("some error occurred!");
});
function getData(dataId, getNextData) {
    //3s
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // console.log("data", dataId);
            // resolve("success!");
            reject("some error");
            if (getNextData) {
                getNextData();
            }
        }, 5000);
    });
}
const getPromises = () => {
    return new Promise((resolve, reject) => {
        console.log("I am a promise");
        resolve("succeed");
        // reject("some error occurred!");
    });
};
let promises = getPromises();
promises.then((res) => {
    console.log("promise fulfilled!", res);
});
promises.catch((err) => {
    console.log("rejected!", err);
})
//Promise chain:
function asyncFunc1() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("some data1");
            resolve("success");
        }, 4000);
    });
}

function asyncFunc2() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("some data2");
            resolve("success");
        }, 4000);
    });
}

console.log("fetching data1:...");
asyncFunc1().then((res) => {
    console.log("fetching data2:...");
    asyncFunc2().then((res) => {
        console.log(res);
    });
});
//Promise Chaining:
function getData(dataId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("data", dataId);
            resolve("success");
        }, 5000);
    });
}
getData(1).then((res) => {
    console.log(res);
    getData(2).then((res) => {
        console.log(res);
    });
});
getData(1)
    .then((res) => {
        return getData(2);
    }).then((res) => {
        return getData(3);
    }).then((res) => {
        console.log(res);
    })
//Async-Await:
async function myFunct() {
    console.log("hello");
}
function api() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("weather data");
            resolve(200);
        }, 3000);
    });
}
// await api();
async function getWeatherData() {
    await api();
    await api();
}
//Async-awit:
async function getAllData() {
    await getData(1);
    await getData(2);
    await getData(3);
}
//IIFE(Immediately Invoked Function Expression):
(async function () {
    await getData(1);
    await getData(2);
    await getData(3);
})();
//Fetching API(Application Programming Interface):
const URL = "https://cat-fact.herokuapp.com/facts";
const factPara = document.querySelector("#fact");
const btn = document.querySelector("#btn");
const getFacts = async () => {
    let response = await fetch(URL);
    console.log(response);//JSON format
    let data = response.json();//json method
    console.log(data);
    factPara.innerText = data[0].text;
};
btn.addEventListener("click", getFacts);
//Fetching API using Promise Chaining:
function getFact() {
    fetch(URL)
        .then((response) => {
            return response.json();
        }).then((data) => {
            console.log(data);//readable format
            factPara.innerText = data[0].text;
        })
}


