//Immediately invoked function expression higher order function 
//Immediately invoked function expression callback function 

(function(){
    function namedHigherOrderFunction(namedCallBackFunction){
        console.log("NamedHigherOrderFunction..");
        console.log(namedCallBackFunction);
    }
    namedHigherOrderFunction(function namedCallBackFunction(){
        console.log("NamedCalledBackFunction..");
    });
})();