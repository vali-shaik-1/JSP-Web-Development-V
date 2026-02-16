// On Change Event Handler
let colorStatement = document.getElementById("color_statement");

function toChangeBackgroundColor(){
    let colorName = document.getElementById("color_drop_down_list").value;
    if(colorName!="--SelectColor--"){
        document.body.style.backgroundColor=colorName;
        colorStatement.textContent=`I Like ${colorName} color`;
    }
    else
        document.body.style.backgroundColor="transparent";
        colorStatement.textContent=``;
}