//direct selectors
//body:bodyElement
let bodyElement = document.body;
// bodyElement.style.width="100vw";
// bodyElement.style.height="100vh"
// bodyElement.style.backgroundImage="radial-gradient(circle at top,darkgreen 50% ,black)";
Object.assign(bodyElement.style,{
    width:"100vw",
    height:"100vh",
    backgroundImage:"radial-gradient(circle at top,darkgreen 50% ,black)",
})

//title:String
document.title="DS";

//images:HTML Collection
let heavenlyBodyImages = document.images
for (let heavenlyBodyImage of heavenlyBodyImages) {
    Object.assign(heavenlyBodyImage.style,{
        width:"20vw",
        height:"20vw",
        border:"0.9vw solid white",
        padding:"1.5vw",
        borderRadius:"30%",
    })
    // heavenlyBodyImage.style.width="20vw";
    // heavenlyBodyImage.style.height="20vw";
    // heavenlyBodyImage.style.border="0.9vw solid white";
    // heavenlyBodyImage.style.padding="1.5vw";
    // heavenlyBodyImage.style.borderRadius="30%";
}

//anchor:HTML Collection<HTML anchor elements>
let anchors = document.anchors;
for(let anchor of anchors){
    Object.assign(anchor.style,{
        fontSize:"2em",
        color:"white",
    });
}

//form :HTML Collection
let formsform = document.form;
for(let form of formsform){
    Object.assign(form.style,{
        fontSize:"2em",
        borderRadius:"3vw",
        padding:"2vh"
    })
    if(form.id=="login_form"){
        Object.assign(form.style,{
            color:"white",
            border:"0.5vw solid white"
        })
    }
    else{
        Object.assign(form.style,{
            color:"orange",
            border:"0.5vw solid orange"
        })

    }
}

//use object.assign()