// Promise Object (pending -> resolved or rejected)

//synchronous operation
console.log("Step One");
console.log("Step Two");
console.log("Step Three");
console.log("Step Four");

// asynchronous operation
setInterval(() => {
    console.log("Asynchronous")
}, 2000);


//fetch user data
function fetchUserData(){
    setInterval(()=>{
        //asynchronous operations
        let isUserDataFetched = true;
        if(isUserDataFetched){
            return "User Data Fetched";
        }
        else{
            return "User Not Data Fetched";
            
        }
    },5000)
};

console.log(fetchUserData());


let buttons = document.querySelectorAll(".buttons");
let userDataButton = buttons[0];
let placeOrderButton = buttons[1];
let operationalStatus = document.getElementById("operational_status");

function fetchUserInformations(){
    return new Promise((resolve,reject)=>{
        setInterval(()=>{
            let isUserDataFetched=false;
            if(isUserDataFetched){
                resolve("User Data Fetched");
            }
            else{
                reject("User Data Not Fetched")
            }
        },5000)
    });
}

userDataButton.addEventListener("click",()=>{
    fetchUserInformations()
    .then((fetchUserDataPromise)=>{
        operationalStatus.textContent=fetchUserDataPromise;
    })
    .catch((fetchUserDataPromise)=>{
        operationalStatus.textContent=fetchUserDataPromise;
    })
});

// place order
function placeOrder(){
    return new Promise((resolve,reject)=>{
        setInterval(()=>{
            let orderStatus= true;
            if(orderStatus){
                resolve("Order Placed Successful....")
            }
            else{
                reject("Something went wrong....")
            }
        },5000);
    })
};

placeOrderButton.addEventListener("click",()=>{
    placeOrder()
    .then((placeOrderPromise)=>operationalStatus.textContent=placeOrderPromise)
    .catch((placeOrderPromise)=>operationalStatus.textContent=placeOrderPromise);
});