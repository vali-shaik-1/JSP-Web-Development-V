let carBrandName = prompt("Enter Car BrandName (User 1)");
let colorName = prompt("Enter ColorName");
document.getElementById("user1_statement").innerHTML=`User1 likes  <span style="color:${colorName};background-color:lightyellow">${colorName}</span> color  <span style="color :${colorName};">${carBrandName}</span> Car.`;


let carBrandName2 = prompt("Enter Car BrandName (User 2)");
let colorName2 = prompt("Enter ColorName");
document.getElementById("user2_statement").innerHTML=`User2 likes  <span style="color:${colorName2};background-color:lightyellow">${colorName2}</span> color  <span style="color :${colorName2};">${carBrandName2}</span> Car.`;