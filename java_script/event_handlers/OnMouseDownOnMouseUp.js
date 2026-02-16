// OnMouseDown OnMouseUp EventHandler

let passwordInputBox = document.getElementById("password_inputbox");
let iconContainer = document.getElementById("eye_icon_container");

function toShowPassword(){
    passwordInputBox.type="text";
    iconContainer.innerHTML="<i class='fa-solid fa-eye-slash' ></i>"
}
function toHidePassword(){
    passwordInputBox.type="password";
    iconContainer.innerHTML="<i class='fa-solid fa-eye' ></i>"
}