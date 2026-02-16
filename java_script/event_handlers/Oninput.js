// Oninput EventHandler
function tovalidatePasswordLength(){
    let password = document.getElementById("password_inputbox").value;
    let validationStatement = document.getElementById("validation_statement");

    if(password==""){
        validationStatement.textContent="";
    }
    else if(password.length<8){
        validationStatement.textContent="Password is too short...";
        validationStatement.style.color="red";
    }
    else if(password.length>=8 && password.length<=16){
        validationStatement.textContent="Password is strong...";
        validationStatement.style.color="green";
    }
    else if(password.length>=16){
        validationStatement.textContent="Pasword is too long...";
        validationStatement.style.color="orange";
    }
}