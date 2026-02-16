// string object

//string literal : string
let laptopBrandName ="Dell";
console.log(laptopBrandName,typeof laptopBrandName)
let bagBrandName ='SKY"B"AGS';
console.log(bagBrandName,typeof bagBrandName);

//string(): string
let projectorName = String("EP'S'ON");
console.log(projectorName,typeof projectorName);
let speakerName = String('JBL');
console.log(speakerName,typeof speakerName);

//new string (): stringObject
let facultyName = new String("Yash");
console.log(facultyName,typeof facultyName);
var purposeOfWebDevelopment = new String('The process of designing and developing the front-end of the webpages by using WebTechnologies....');
console.log(purposeOfWebDevelopment);

//template literals (` `) : string
var purposeOfWebDevelopment = `The process of "designing" and 'developing' 
    the front-end of the webpages by using WebTechnologies....`;
console.log(purposeOfWebDevelopment);


// string interpolation (` ${ variable name | functionName | constructorName}`)
function toCheckNumberDivisible(){
    let givenNunber = 15;
    if((givenNunber%3==0) && (givenNunber%5==0)){
        return `${givenNunber} is divisible by 3 and 5`;
    }
    else{
        return `${givenNunber} is not  divisible by 3 and 5`;
    }
}
console.log(`Number is divisible Status : ${toCheckNumberDivisible()}`);
console.log(`Today's DATE and Time :  ${Date()}`)
// To concatenate we go with + and readable spaces (" "), It is hard to organize multiple variable, constructor or function names.
// So we used to interpolation to perform concatenation in easier way.


let accountNumber = 78945612301;
let accountBalance = 2000;
let withdrawAmount = 500;
let processTotalBalance = accountBalance - withdrawAmount;
console.log("Your account no : "+accountNumber+" debited with Rs."+withdrawAmount+"/- and remaining Balance is Rs."+processTotalBalance);
console.log(`Your account no : ${accountNumber} is debited with Rs.${withdrawAmount}/- and remaining balance is ${processTotalBalance}`);
