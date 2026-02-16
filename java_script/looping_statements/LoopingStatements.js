//looping statements

// for loop  (for finite iteration)
// while loop (for infinite iteration)
// do while loop

//for
let number = 100;
for ( let i = 1;i<=number;i++)
{
    if (i%10==0)
    console.log(i)
}

//do-while
// let enteredUserName = prompt("Enter username");
// let enteredPassword = prompt("Enter Password");
// let databaseUserName = "sai_kumar";
// let databasePassword = "sai_123";
// do{
//     if(enteredUserName == databaseUserName)
//     {
//         if(enteredPassword==databasePassword)
//         {
//             document.getElementById("login_sucessful_heading").innerText="Login Successful🤪 ";
//         }
//         else
//         {
//             enteredPassword= prompt("Re-enter password");
//         }

//     }
//     else{
//         enteredUserName= prompt("Re-enter username");
//     }
// }while(!(enteredUserName == databaseUserName && enteredPassword == databasePassword));


// let databaseUserName = "sai_kumar";
// let databasePassword = "sai_123";

// let enteredUserName = prompt("Enter username");

// if (enteredUserName == databaseUserName)
//      {
//     let enteredPassword;
//     do {
//         enteredPassword = prompt("Enter password");
//         if (enteredPassword != databasePassword) 
//             {
//             alert("Incorrect password. Please try again.");
//         }
//     } while (enteredPassword != databasePassword);

//     document.getElementById("login_sucessful_heading").innerText = "Login Successful 🤪";
// } else 
//     {
//     alert("Incorrect username.");
// }


// let databaseUserName = "sai_kumar";
// let databasePassword = "sai_123";

// let enteredUserName;
// let enteredPassword;

// do {
//     enteredUserName = prompt("Enter username");
//     enteredPassword = prompt("Enter password");

//     if (enteredUserName == databaseUserName && enteredPassword == databasePassword) {
//         document.getElementById("login_sucessful_heading").innerText = "Login Successful 🤪";
//         break; // Exit loop if login is successful
//     } else {
//         alert("Incorrect username or password. Please try again.");
//     }

// } while (true);