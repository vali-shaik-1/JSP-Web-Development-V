//arrow function
// ()=>{};

// arrowFunction();
let arrowFunction =()=> console.log("ArrowFunctionExecuted");
arrowFunction();

//arrow function will not allow developer to perform function hoisting

//function without parameters and wihtout return value
let toFindRemainder =()=>{
    let numerator = 20;
    let de_numerator = 10;
    let remainderValue = numerator%de_numerator;
    console.log(remainderValue);
}
toFindRemainder();

//function with parameters and without return value
let toCalculateAreaOfEquilateralTriangle = sides=>console.log("Area of Equilateral Triangle : "+sides*3+"cm");
toCalculateAreaOfEquilateralTriangle(5);

//function with parameters and return value
let toSquaredNumber = (number)=>{
    return  number**2;
}
console.log(toSquaredNumber(4));
console.log("Squared number : "+toSquaredNumber(16));
console.log(toSquaredNumber)
