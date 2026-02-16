// arrow higher order function 
// arrow callback function

let arrowHigherOrderFunction = arrowCallBackFunction => console.log(arrowCallBackFunction);
arrowHigherOrderFunction(()=>{
    console.log("ArrowCallBackFunctionExecuted.");
});