//Program to create table using for loop
//declare a variable 'n' and prompt user to input a number 
let n = prompt("Kindly, Enter Which table do you want to print?");
n = Number(n);
let noOfRows = prompt("Kindly, Enter till where do you want to print the table?");
noOfRows = Number(noOfRows);
for (let i = 1; i <= noOfRows; ++i) {
    document.write(n, " x ", i, " = ", n * i, "<br>");
    console.log(n, " * ", i, " = ", n * i);
}