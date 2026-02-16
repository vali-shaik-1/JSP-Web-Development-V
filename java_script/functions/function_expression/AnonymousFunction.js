//Anonymous function

var anonymousFunction=function(){
    console.log("AnonymousFunctionExecuted..");
}
anonymousFunction();
//anonymous function will not allow developer to perfrom function hoisting

//function without parameters and without return value
function toProductTwoNumbers(){
    let numberOne = 10;
    let numberTwo = 20;
    let productValue = numberOne * numberTwo;
    console.log(productValue);
}
toProductTwoNumbers();

//function with parameters and without return value
let toCalculateAreaOfTriangle=function(base,height){
    let areaOfTriangle = 0.5 * base * height;
    console.log("Area of Triangle "+areaOfTriangle+"cm");
}
toCalculateAreaOfTriangle(10,2);
toCalculateAreaOfTriangle(5,3);
console.log(toCalculateAreaOfTriangle);

//function with parameters and with return value
var toSquareNumber = function(number){
    let squaredNumber = number**2;
    return squaredNumber;
}
console.log("Squared Number :"+toSquareNumber(25));
console.log(toSquareNumber);
