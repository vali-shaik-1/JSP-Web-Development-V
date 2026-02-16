//named functions

namedFunction();
function namedFunction(){
    console.log("Named Function Executed.");
}
namedFunction();
//named function will allow developer to perform function hoisting

//function without parameters and without return value
function toAddTwoNumbers(){
    let numberOne = 10;
    let numberTwo = 20;
    let addedValue = numberOne + numberTwo;
    console.log(addedValue); 
    console.log("sum is "+addedValue); 
}
toAddTwoNumbers();

//function with parameters and without return value
function toSumTwoNumbers(numberOne,numberTwo){
    let addedValue = numberOne + numberTwo;
    console.log(addedValue);
}
toSumTwoNumbers(50,40);
toSumTwoNumbers(10,30);

//function with parameters and with return value
function toSquareRadius(radius){
    let squaredRadius = radius**2;
    return squaredRadius;
}
function toCalculateAreaOfCircle(){
    const piValue = 3.14;
    let areaOfCircle = piValue * toSquareRadius(4);
    console.log(areaOfCircle+"cm");
}
toCalculateAreaOfCircle();
