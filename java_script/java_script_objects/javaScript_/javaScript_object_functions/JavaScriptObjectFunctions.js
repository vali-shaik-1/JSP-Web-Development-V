//java script object functions

let student ={
    studentName :"Raju",
    age:24,
    isGraduate:true,
    isMarried:false,
    address:{
        plotNumber:"238C",
        roadNumber:8,
        colony:"WesternHillsColony",
        area:"addagutttaSociety",
        landmark:"CoconutTheories",
        pinCode:500085
    }
}

console.log(student);

//object() functions
//keys(object):keysArray
console.log(Object.keys(student));

//values(object):valuesArray
console.log(Object.values(student));

//entries(object):entriesArray
console.log(Object.entries(student).flat(Infinity));

//seal(object):sealedArray
console.log(Object.seal(student));
Object.seal(student.address);
// modification,updation,addition


//freeze(object):frozenArray
Object.freeze(student);
student.roadNumber=21;
console.log(student);



//how to deep freeze java script objects






function toDeepFreezeSongObjects(object){
    Object.freeze(object);
    object.values(object).forEach(value => {
        if(typeof value === "object" && value!==null){
            toDeepFreezeSongObjects(value);
        }
    });
}