// event  listeners

let buttons = document.querySelectorAll(".buttons");
let redButton = buttons[0];
let greenButton = buttons[1];
let darkBlueButton = buttons[2];

// nodeObject.addEventlistener("eventType",listener)
//red button functionality
redButton.addEventListener("click",()=>{
    document.body.style.backgroundColor=redButton.textContent;
    Object.assign(redButton.style,{
        color:"red",
        backgroundColor:"white"
    })
});
redButton.addEventListener("mouseout",()=>{
    Object.assign(redButton.style,{
        color:"white",
        backgroundColor:"red"
    })
    document.body.style.backgroundColor="transparent";
});


//green button functionality
greenButton.addEventListener("click",()=>{
    document.body.style.backgroundColor=greenButton.textContent;
    Object.assign(greenButton.style,{
        color:"green",
        backgroundColor:"white"
    })
});
greenButton.addEventListener("mouseout",()=>{
    Object.assign(greenButton.style,{
        color:"white",
        backgroundColor:"green"
    })
    document.body.style.backgroundColor="transparent";
});


//darkBlue button functionality
darkBlueButton.addEventListener("mouseout",(mouseOutObject)=>document.body.style.backgroundColor=darkBlueButton.textContent);