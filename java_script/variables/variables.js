//variable_declaration_keyword variableName = data/value;
//difference between var let const


//clarity one : declaration and intialization(var car const)
var numberOne = 10;
console.log(numberOne);
let courseName ="JAVA";
console.log(courseName);
const piValue = 3.14;
console.log(piValue);

//clarity two : only declaration (var let)
var numberTwo;
console.log(numberTwo);
let laptopName;
console.log(laptopName);
const earthGravity=9.8;
console.log(earthGravity);

//clarity three : only intialization (var let)
var socialScienceMarks = 90;
socialScienceMarks = 98;
console.log(socialScienceMarks);
let studentName = "GANESH";
studentName="SAI RAM"
console.log(studentName);
const isSunriseEast = true;
// isSunriseEast=false;
console.log(isSunriseEast);

//clarity four : re-declaration (var)
var laptopBag="sky bags";
var laptopBag= "wild craft";
console.log(laptopBag);
let classroomNumber = 101;
// let classroomNumber = 202;
console.log(classroomNumber);
const isSunsetWest = true;
// const isSunsetWest = false;
console.log(isSunsetWest);

//clarity five : block-scoped variable (let const)
{
    var studentRollNumber = 454;
    let studentNames="SAI";
    const studentGender="Male";
    console.log(studentNames);
    console.log(studentGender);
}
console.log(studentRollNumber);

//clarity six: function-scoped variable
function functionName(){
    var employeeName="Yaswanth";
    console.log(employeeName);
    let employeeSalary ="10LPA";
    console.log(employeeSalary);
    const employeeJobLocation="JspidersJNTU";
    console.log(employeeJobLocation);
}
functionName();

//clarity seven: variable hoisting (var)
console.log(technologyName);
var technologyName = "JavaScript";
// console.log(carBrandName);
let carBrandName = "BMW";
// console.log(bikeBrandName);
const bikeBrandName = "Benelli";
