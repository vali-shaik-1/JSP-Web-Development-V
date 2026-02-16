// OnFocus OnBlur Event Handler

let passwordInputBox = document.getElementById("password_inputbox");
let passwordToolTip = document.getElementById("password_tool_tip");

let searchInputBox = document.getElementById("search_inputbox");

function toDisplayToolTip(){
    passwordToolTip.textContent="Password must contain 5 alphabets,3 numbers,2 special character";
}
function toHideToolTip(){
    passwordToolTip.textContent="";
}

function toDisplayOutline(){
    searchInputBox.style.outline="5px solid skyblue";
    searchInputBox.style.outlineOffset="5px";
}
function toHideOutline(){
    searchInputBox.style.outline="none";
}