// named higher order funtion
// named callback funtion
function namedHigherOrderFunction(namedCallBackFunction){
console.log(namedCallBackFunction);
}
namedHigherOrderFunction(function namedCallBackFunction(){
console.log("NamedCallBackFunctionExecuted.");
});