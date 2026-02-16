//string object functions

//length:number(length)
let courseName ="JavaScript";
console.log(`Length of the ${courseName} is ${courseName.length}.`);

//charAt(index):string
console.log(courseName.charAt(0));

for(let courseNameIndex =0;courseNameIndex<=courseName.length;courseNameIndex++)
    {
   console.log(courseName.charAt(courseNameIndex));
 // console.log(courseName[courseNameIndex]);
    }

//10 9 8 7 6 5 4 3 2 1 
// J a v a S c r i p t
// 0 1 2 3 4 5 6 7 8 9


//indexOf(searchString):index
//indexOf(searchString,searchIndex):index
console.log(courseName.indexOf("a")); // 1
console.log(courseName.indexOf("a",2)); //3

// lastIndexOf(searhString):index
//indexOf(searchString,searchIndex):index

// -9 8 7 6 5 4 3 2 1
//  M a l a y a l a m
//  0 1 2 3 4 5 6 7 8

let languageName ="malayalam";
console.log(languageName.lastIndexOf("m")); //8
console.log(languageName.lastIndexOf("M")); //0
console.log(languageName.lastIndexOf("a")); //7

console.log(languageName.lastIndexOf("m",languageName.lastIndexOf(0)));//???


//slice(startIndex,endIndex):subString
let fullStack = "CoreJava";

//-8 7 6 5 4 3 2 -1
// C O R E J A V A
// 0 1 2 3 4 5 6 7

console.log(fullStack.slice(0));// coreJava
console.log(fullStack.slice(0,4));// core
console.log(fullStack.slice(4,8));// java
console.log(fullStack.slice(4));// java
console.log(fullStack.slice(-1));// a
console.log(fullStack.slice(-8,-4));// Core
console.log(fullStack.slice(-4,8));// Java



//substring (startIndex,endIndex):subString
// endIndex is not considered (excluded)
let productName = "Chair";

//-5 4 3 2 -1
// C h a i r
// 0 1 2 3 4

console.log(productName.substring(1,4));//hai
console.log(productName.substring(2));//hai
console.log(productName.substring(0,4));//chai
console.log(productName.substring(2,5));// air
console.log(productName.substring(-1,4));//chai  // -1 becomes 0
console.log(productName.substring(0,-2)); // (0,0)
console.log(productName.substring(-3,-2)); // (0,0)
console.log(productName.substring(1,-2)); // (1,0) C
console.log(productName.substring(1,-4)); // (0,1) C
console.log(productName.substring(4,-4)); // (0,4) Chai

//substr(startingIndex,length):substring
let bagBrandName = "WildCraft";
console.log(bagBrandName.substr(0,4)); // wild
console.log(bagBrandName.substr(4,5)); //craft

//concat(strings):concatenatedString
let instituteName="Jspiders";
let concatenatedInstituteName=instituteName.concat(" Qspiders"," Pyspiders");
console.log(concatenatedInstituteName);

// startsWith(searchString,searchIndex):boolean
if(concatenatedInstituteName.startsWith("J")){
    console.log("The given string starts with Jspiders.")
}
// endsWith(searchString,searchIndex):boolean
if(concatenatedInstituteName.endsWith("Pyspiders")){
    console.log("The given string ends with Jspiders.")
}

//replace(searchValue,replaceValue):replacedString
let movieReview = "He is a legendary actor,He proves in his movies Gravity is not exists..";
console.log(movieReview.replace("He","Balayya"));
//replaceAll(searchValue,replaceValue):replacedString
console.log(movieReview.replaceAll("He","Balayya"));

//trim():trimmedString
let fruitName =" a p p l e ";
console.log(fruitName.trim()); // a p p l e
console.log(fruitName.trim().replaceAll(" ","")); // apple
//trimStrat():trimmedString
//trimEnd():trimmedString
let course = " J A V A ";
console.log(course.trimStart());
console.log(course.trimEnd());


//includes(SearchString,searchIndex):boolean
let employeeID= "TYP1701";
if(employeeID.includes("TYP"))
{
    console.log(`${employeeID} contains employee code.`);
}

//padStart(maxLength,fillString):paddedString
let subjectName1="Java";
console.log(subjectName1.padStart(8,"Core"));
//padStart(maxLength,fillString):paddedString
let subjectName2="Java";
console.log(subjectName2.padEnd(10,"Script"));

//toLowerCase():lowerCasedString
let weather = "SUNNY";
console.log(weather.toLowerCase());
//toLowerCase():lowerCasedString
let webTechnology = "html";
console.log(webTechnology.toUpperCase());

//split(splitter):arrayObject
let sentence = "I Like JavaScript";
console.log(sentence.split(" ").length)