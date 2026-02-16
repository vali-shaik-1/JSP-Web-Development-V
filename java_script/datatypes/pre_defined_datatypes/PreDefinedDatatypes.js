//pre-defined datatypes

//number
var numberOne=15;
console.log(numberOne,typeof numberOne);
var academicCGPA=7.8;
console.log(academicCGPA,typeof academicCGPA);

//string
let studentName="RAVI KIRAN";
console.log(studentName,typeof studentName);
let studentGrade ='A';
console.log(studentGrade,typeof studentGrade);

//boolean
let isPasswordValid = true;
console.log(isPasswordValid,typeof isPasswordValid);
let isMobileNumberValid = false;
console.log(isMobileNumberValid,typeof isMobileNumberValid);

//undefined
var carBrandName =undefined;
console.log(carBrandName,typeof carBrandName);

//null
var laptopName = null;
console.log(laptopName,typeof laptopName);

// bigint
let gPayTransactionID =7896321452144789632789632141n;
console.log(gPayTransactionID,typeof gPayTransactionID);
let phonePeTransactionID =7896321452144789632789632141n;
console.log(phonePeTransactionID,typeof phonePeTransactionID);

// symbol
let usernameSymbol = Symbol("username");
console.log(usernameSymbol,typeof usernameSymbol);
let passwordSymbol = Symbol("password");
console.log(passwordSymbol,typeof passwordSymbol);

// clarity
console.log(10==10);  // true
console.log(10.5 == 11.5); // false
console.log("Ravi"=="Revi"); // false
console.log('A'=='D');  // false
console.log(undefined == null);  // true
console.log(gPayTransactionID == phonePeTransactionID);  //true
console.log(usernameSymbol == passwordSymbol); //false



