// math object
let mathObject = Math;
// PI:piValue
console.log(mathObject.PI);
// cbrt(number):cubeRootValue
console.log(mathObject.cbrt(125));
// ceil(number):celingNumber
console.log(mathObject.ceil(11.2));
// floor(number):floorNumber
console.log(mathObject.floor(11.2));
//max(elements):maxElement
console.log(mathObject.max(1,2,3,4,5));
//min(elements):minElement
console.log(mathObject.min(1,2,3,4,5));
//pow(number,powerValue):poweredValue
console.log(mathObject.pow(2,5));
//round(number):roundFiguredValue
console.log(mathObject.round(11.5));
// sqrt(number):squaredRootValue
console.log(mathObject.sqrt(25));
// trunc(decimalValue):Integer Value
console.log(mathObject.trunc(11.233));

console.log(mathObject.random());
console.log(mathObject.random()*10);
console.log(mathObject.random()*10000);
console.log(mathObject.trunc(mathObject.random()*1000));

// random() : randomNumber(0 an 1)
let otpDigitCount=1;
let generatedOTP=``;
for(let otpDigitCount=1;otpDigitCount<=6;otpDigitCount++){
    generatedOTP+=mathObject.trunc(mathObject.random()*10);
}
console.log(Number(generatedOTP));