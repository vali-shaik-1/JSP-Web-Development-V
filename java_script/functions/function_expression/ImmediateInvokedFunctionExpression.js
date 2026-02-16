//ImmediateInvokedFunctionExpression (IIFE)

// ()();   

(function(){
    console.log("ImmediateInvokedFunctionExpressionExecuted.");
})();

//function without parameters and without return value
(function(){
    let base = 10;
    let height = 20;
    let areaOfTriangle = 0.5 * base * height;
    console.log("Area of Traingle: "+areaOfTriangle);
})();

//function with parameters and without return value
((base,height)=>console.log("Area of Traiangle: "+0.5*base*height))(10,20);

//function with parameters and with return value
let squaredNumber = (number=>{return number**2})(25);
console.log(squaredNumber);