//Operators

//Arithmetic Operators(+ - * / % **)
let number1 = 10;
let number2 = 20;
console.log(number1+number2); // 30
let sub = number1- number2;  // -10
console.log(sub); //-10
console.log(number1*number2);  //200
console.log(number1/number2);  //0.5
console.log(2**8);  //256

//Relational Operators (> < >= => == === !=)
var number3 = 30;
var number4 = 40;
console.log(number3<number4); //true
console.log(number3>number4); //false
console.log(number3>=number4); //false
console.log(number3<=number4); //true
console.log(9>=9); //true
console.log(10!=10); //false
console.log(10==10); //true
console.log(10=="10"); //true  (compares data)
console.log(10==="10"); //false (compares data and type of data)
console.log(10===10); // true

//Logical Operators (&& || !)
console.log(1 && 1);
console.log(1 || 0);
console.log(!0);

//Unary Operators (++ --)
let playerScore = 2;
console.log(++playerScore); //3
console.log(++playerScore); //4
console.log(--playerScore); //3
console.log(--playerScore); //2
console.log(--playerScore); //1
console.log(--playerScore); //0
console.log(--playerScore); //-1

//Asignment operator (= += -= *= /= %=)


//terinary Operators (?:)
let age = 20;
let eligibility = (age >= 18) ? "Eligible to vote" : "Not eligible to vote ";
console.log(eligibility); // Output: Eligible to vote