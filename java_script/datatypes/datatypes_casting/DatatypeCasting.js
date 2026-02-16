//datatypes casting

// implicit datatype casting
var numberOne ="90";   //100??
var numberTwo = "40";
console.log(numberOne+numberTwo,typeof(numberOne+numberTwo)); //"1020" string
console.log(numberOne<numberTwo,typeof(numberOne<numberTwo)); //true

//explicit datatype casting 
//any datatype to number datatype

//number(anyData):: number
var numberOne ="10";
var numberTwo = "50";
console.log(Number(numberOne)+Number(numberTwo),typeof(Number(numberOne)+Number(numberTwo))); // 60 number

let studentRollNumber = "101";
console.log(Number(studentRollNumber),typeof(Number(studentRollNumber))); // 101 number

var isDataValid = false;
console.log(Number(isDataValid),typeof(Number(isDataValid))); // 0 number

let milkQuantity ="10.5L";
console.log(Number(milkQuantity),typeof(Number(milkQuantity))); // NaN number

//parseInt(string): number
let waterBottleQuantity ="5litres";
console.log(parseInt(waterBottleQuantity),typeof(parseInt(waterBottleQuantity))); // 5 number
let isUserConfirmed = true;
console.log(parseInt(isUserConfirmed),typeof(parseInt(isUserConfirmed))) // NaN number

// parseFloat(string):number(decimal)
let oilQuantity = "10.5Litres";
console.log(parseFloat(oilQuantity),typeof(parseFloat(oilQuantity))) // 10.5 numnber
var isMobileNumberValid = true;
console.log(parseFloat(isMobileNumberValid),typeof(parseFloat(isMobileNumberValid))); //NaN number


// any datatype to string datatype
//String(anyData):string

var rollNumber = 100;
console.log(String(rollNumber),typeof(String(rollNumber))); // "100" string

var isPasswordValid = true;
console.log(String(isPasswordValid),typeof(String(isPasswordValid))) //"true" string

// object.toString():string
var rollNumber = 101;
console.log(rollNumber.toString(),typeof (rollNumber.toString())); // "101" string 
var isPasswordValid = false;
console.log(isPasswordValid.toString(isPasswordValid),typeof(isPasswordValid.toString(isPasswordValid))) //"false" string


// any datatype to boolean datatype

//boolean(anyData): boolean
let userName ="ravi_kumar";
console.log(Boolean(userName),typeof(Boolean(userName)));
let positionValue = null;
console.log(Boolean(positionValue),typeof(Boolean(positionValue)));