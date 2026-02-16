//user-defined datatypes (components: object)

// number()
var numberObject = new Number(454);
console.log(numberObject,typeof numberObject); //boxing
var number = numberObject.valueOf(); // unboxing
console.log(number,typeof number);

// string()
var stringObject = new String("JAVA SCRIPT"); //boxing
console.log(stringObject,typeof stringObject);
var string = stringObject.valueOf(); //unboxing
console.log(string,typeof string)

// boolean()
var booleanObject = new Boolean(true); //boxing
console.log(booleanObject,typeof booleanObject);
var boolean = booleanObject.valueOf(); //unboxing
console.log(boolean,typeof boolean)
