// array objects

//object literals {}

/* object {
    key:value,
    key :value,
    key : value
 }*/



let student = {
    firstName : "Rahul",
    lastName : "Gupta",
    age : 22,
    toGetFullName : function(){
        return `${this.firstName} ${this.lastName}`;
    }
}

console.log(student.firstName);
console.log(student.lastName);
console.log(student.age);
console.log(student.toGetFullName());





let mathematicalOperation = {
    numberOne : 20,
    numberTwo : 15,

    toAdd : function(){
        return `Addition between ${this.numberOne} and ${this.numberTwo} is ${this.numberOne+this.numberTwo}`;
    },
    toSubract: function(){
        return `Subtraction between ${this.numberOne} and ${this.numberTwo} is ${this.numberOne-this.numberTwo}`;
    },
    toMultiply: function(){
        return `Multiply between ${this.numberOne} and ${this.numberTwo} is ${this.numberOne*this.numberTwo}`
    },
    toDivide : function(){
        return `Division between ${this.numberOne} and ${this.numberTwo} is ${this.numberOne/this.numberTwo}`;
    },
    toModulus: function(){
        return `Modulus between ${this.numberOne} and ${this.numberTwo} is ${this.numberOne%this.numberTwo}`;
    },
    toExponentiate: function(){
        return `Exponentiation between ${this.numberOne} and ${this.numberTwo} is ${this.numberOne**this.numberTwo}`
    }
}
console.log(mathematicalOperation.toAdd());
console.log(mathematicalOperation.toSubract());
console.log(mathematicalOperation.toMultiply());
console.log(mathematicalOperation.toDivide());
console.log(mathematicalOperation.toModulus());
console.log(mathematicalOperation.toExponentiate());


let studentRollNumbers ={
    1:100,
    2:200,
    3:300,
    4:400,
    5:500
}

console.log(studentRollNumbers["1"]);
console.log(studentRollNumbers[2]);
console.log(studentRollNumbers[3]);
console.log(studentRollNumbers[4]);
console.log(studentRollNumbers[5]);


//Object() : object
//new Onject() : object

let hpLaptopObject = new Object();
hpLaptopObject.price =50000;
hpLaptopObject.color ="Blue";
hpLaptopObject.brandName="HP";
hpLaptopObject.modelName ="NoteBookPC";
console.log(hpLaptopObject,typeof hpLaptopObject);

let dellLaptopObject = new Object();
dellLaptopObject.price =75000;
dellLaptopObject.color ="Gray";
dellLaptopObject.brandName="Dell";
dellLaptopObject.modelName ="G15";
console.log(dellLaptopObject,typeof dellLaptopObject);

let lenovoLaptopObject = new Object();
lenovoLaptopObject.price =45000;
lenovoLaptopObject.color ="LightGrey";
lenovoLaptopObject.brandName="Lenovo";
lenovoLaptopObject.modelName ="ThinkPad";
console.log(lenovoLaptopObject,typeof lenovoLaptopObject);


// Constructors:object
function Laptop(price,color,brandName,modelName){
    this.price=price;
    this.color=color;
    this.brandName = brandName;
    this.modelName = modelName;
}

let hpLaptop = new Laptop(85000,"Black","HP","NotebookPC");
console.log(hpLaptop,typeof hpLaptop);
let dellLaptop = new Laptop(76000,"Silver","Dell","G16");
console.log(dellLaptop,typeof dellLaptop);
let lenovaLaptop = new Laptop(65000,"Grey","Lenovo","SlimPad");
console.log(lenovaLaptop,typeof lenovaLaptop);