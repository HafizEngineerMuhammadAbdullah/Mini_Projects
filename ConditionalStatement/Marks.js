//Prompt the User to Enter their Marks:
let myMarks = prompt("Please ,Enter Your Marks(0-100):...");
//convert the String marks into the integer number.
myMarks = Number(myMarks);
//check the Grade based upon Marks
if (myMarks > 0 && myMarks <= 100) {
    //if myMarks is between 80 to 100, Grade is A+
    if (myMarks >= 80 && myMarks <= 100) {
        alert("Your Grade is A+");
    } //if myMarks is between 70 to 80, Grade is A
    else if (myMarks >= 70 && myMarks < 80) {
        alert("Your Grade is A");
    } //if myMarks is between 60 to 70, Grade is B
    else if (myMarks >= 60 && myMarks < 70) {
        alert("your Grade is B");
    } //if myMarks is between 50 to 60, Grade is C
    else if (myMarks >= 50 && myMarks < 60) {
        alert("Your Grade is C");
    } //else Failed
    else {
        alert("Your Grade is F means Fail,Better Luck for the Next Time")
    }
} else {
    alert("Invalid Input,Please Enter Marks between 0 to 100");
}