// element creation

let headingNodeObject = document.body.appendChild(document.createElement("h1"));
Object.assign(headingNodeObject,{
    textContent:"WebDevelopment",
    id:"web_development",
    className:"course_headings"
});

Object.assign(headingNodeObject.style,{
    fontSize : "5em",
    textAlign:"center",
    textShadow:"0vw 0vw 1vw blue,0vw 0vw 2vw blue",
    color:"skyblue"
})
console.dir(headingNodeObject);

let colorBlock = document.body.appendChild(document.createElement("div"));
Object.assign(colorBlock,{
    id:"color_block",
    className:"block",
    textContent:".Web",
})
Object.assign(colorBlock.style,{
    fontSize:"4em",
    fontWeight:"bold",
    color:"lightblue",
    width:"10vw",
    height:"10vw",
    backgroundColor:"gray",
    borderRadius:"2vw",
    position:"relative",
    top:"2vw",
    left:"40vw",
    display:"flex",
    alignItems:"center",
    justifyContent:"center",
    cursor:"pointer"
})