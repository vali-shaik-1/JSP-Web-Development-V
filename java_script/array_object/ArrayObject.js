//array object

// array literals : object [elements]
let colors = ["red","blue","red"];
console.log(colors,typeof colors);

let studentInformations =["Gokul",26,"8.6CGPA","B.Tech","Mechanical",true,null,undefined,878787878798979689696n,Symbol("student")];
console.log(studentInformations,typeof studentInformations);

// empty array literals : object[]
let laptopNames = [];
laptopNames[0]="HP";
laptopNames[1]="DELL";
laptopNames[4]="LENOVA";

console.log(laptopNames,typeof laptopNames);

// Array(elements) : object
// Array(length): object
let clothingBrands = Array("UPSA","Jockey","VanHeusan");
console.log(clothingBrands);

let speakerBrands = Array(5);
speakerBrands[0]="AHUJA";
speakerBrands[1]="JBL"
console.log(speakerBrands,typeof speakerBrands);



// new Array(elements):object
// new Array(length):object
let studentNames = new Array("Vamsi","Rahul","Ajay");
console.log(studentNames,typeof studentNames);

let flowers = new Array(5);
flowers[0]="Rose";
flowers[1]="Lily";
flowers[4]="Jasmin";
console.log(flowers,typeof flowers);
