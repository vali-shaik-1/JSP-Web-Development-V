//indirect selectors

//speclized functions
//getElementsByTagName("tagname"):HTML Collection
let headingElements = document.getElementsByTagName("h1");
console.log(headingElements,typeof headingElements);
headingElements[0].innerText="Core Java";
headingElements[1].innerText="Core Python";

//getElementsByClassName("class_value"):HTML Collection
let paymentButtons=document.getElementsByClassName("payment_button");
paymentButtons[0].innerText="Paid"


//getElemetsByName("name_value"):NodeList
let genderRadioButtons = document.getElementsByName("Gender");
console.log(genderRadioButtons,typeof genderRadioButtons);

//getElementById("id_value"):HTMLElement
let payLaterButton = document.getElementById("pay_later_button");
console.log(payLaterButton);


//generalized functions
//querySelector("tagname" | "#id_value" | ".class_value"):FirstElement
console.log(document.querySelector("h1"));
console.log(document.querySelector(".payment_button"));
//querySelector("tagname" | "#id_value" | ".class_value"):NodeList
console.log(document.querySelectorAll(".payment_button"));
console.log(document.querySelectorAll(".payment_button")[1].innerText="PaidLater");
