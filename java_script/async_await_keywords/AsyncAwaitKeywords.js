// async await keywords

async function exampleFunction(){
    // shorthand way of making the promise object to be settled
    return Promise.resolve("Resolved")
}
console.log(exampleFunction(),typeof exampleFunction());

function promiseOneObject(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
        // asynchronous operations
        let promiseObjectStatus=true;
        if(promiseObjectStatus)
            resolve("PromiseOneObject Resolved");
        else
            reject("PromiseOneObject Rejected")
    },5000);
    })
}

function promiseTwoObject(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
        // asynchronous operations
        let promiseObjectStatus=true;
        if(promiseObjectStatus)
            resolve("PromiseTwoObject Resolved");
        else
            reject("PromiseTwoObject Rejected")
    },7000);
    })
}
function promiseThreeObject(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
        // asynchronous operations
        let promiseObjectStatus=true;
        if(promiseObjectStatus)
            resolve("PromiseThreeObject Resolved");
        else
            reject("PromiseThreeObject Rejected")
    },3000);
    })
}

// we can handle or process the promise object by then() and catch()
function PromiseObjects(){
    console.log("Process Starts....");
    promiseOneObject()
    .then(promiseOneObjectResult=>console.log(promiseOneObjectResult))
    .catch(promiseOneObjectResult=>console.log(promiseOneObjectResult));

    promiseTwoObject()
    .then(promiseTwoObjectResult=>console.log(promiseTwoObjectResult))
    .catch(promiseTwoObjectResult=>console.log(promiseTwoObjectResult));

    promiseThreeObject()
    .then(promiseThreeObjectResult=>console.log(promiseThreeObjectResult))
    .catch(promiseThreeObjectResult=>console.log(promiseThreeObjectResult));
    console.log("Process Ends");
}
// PromiseObjects();

async function handlePromiseObjects() {
    console.log("Handling Starts....");
    try{
        let promiseOneObjectResult = await promiseOneObject();
        console.log(promiseOneObjectResult);
    }
    catch(errorObject)
    {
        console.log(errorObject);
    }

    try{
        let promiseTwoObjectResult = await promiseTwoObject();
        console.log(promiseTwoObjectResult);
    }
    catch(errorObject)
    {
        console.log(errorObject);
    }

    try{
        let promiseThreeObjectResult = await promiseThreeObject();
        console.log(promiseThreeObjectResult);
    }
    catch(errorObject)
    {
        console.log(errorObject);
    }
    console.log("Handling Ends");
}
handlePromiseObjects();
