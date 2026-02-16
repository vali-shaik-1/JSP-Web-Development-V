//Anonymous higher order function
//Anonymous callback function

let anonymousHigherOrderFunction = function(anonymousCallBackFunction){
    console.log(anonymousCallBackFunction);
}

anonymousHigherOrderFunction(function(){
    console.log("AnonymousCallBackFunction..");
});
