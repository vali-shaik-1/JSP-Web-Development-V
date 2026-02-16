//Array objects

//length:number
let colors =["Red","Blue","Green1","Yellow","Orange","Green"];
console.log(colors);
console.log(colors.length);

//indexOf(searchElement,fromIndex): indexOfElement
console.log(colors.indexOf("Green",4));

//lastIndexOf(searchElement,fromIndex): last index Of Element
console.log(colors.lastIndexOf("Orange",6));

//reverse(): reversedString
console.log(colors.reverse());

//slice(startIndex,endIndex):slicedString
console.log(colors);
console.log(colors.slice(3,6));
console.log(colors.slice(0,3));
console.log(colors);

//toString():string
console.log(colors.toString(),typeof colors.toString());
console.log(colors.toString().replaceAll(","," | "));

// join(seperator):string
console.log(colors.join("--"));


//splice():spliced Array
console.log(colors.splice(0,3));
console.log(colors.splice(0,3));
console.log(colors);



//push(elements):totalLength
let studentNames=["SAI","KUMAR"];
console.log(studentNames);
console.log(studentNames.push("RAVI","AYUSH","Abhi"));
//pop():removedLastElement
console.log(studentNames.pop());
console.log(studentNames.pop());
console.log(studentNames)

//unshift(elements):totalLength
let subjectNames=["Python","CorePython","AdvancePython"];
console.log(subjectNames);
console.log(subjectNames.unshift())
//shift():removedFirstElement
console.log(subjectNames.shift());
console.log(subjectNames.shift());
console.log(subjectNames)


//fill(element,startIndex,endIndex):filledArray
let greetings =new Array(10);
console.log(greetings.fill("Hai",0,4));
console.log(greetings.fill("Hello",4,7));
console.log(greetings.fill("Bye",7,10));

// flat(depthness):flattenedArray
let nestedArray=[["a","b",[1,2,["I","II",["i","ii"]]]],["c","d",[3,4,["III","IV",["iii","iv"]]]],["e","f",[5,6,["V","VI",["v","vi"]]]],"g","h"];
console.log(nestedArray);

//includes(searchElement,fromIndex):boolean
if(greetings.includes("Hello",0)){
    console.log("Hai is present....")
}
//concat():concatenatedArray
let laptopNames=["HP","Dell","Lenovo"];
console.log(laptopNames.concat("ASUS","MSI"))

//sort():sortedArray
//sort(callBackFunction):sortedArray
let rollNumbers = [10,3,53,99,66,54,21,18];
console.log(rollNumbers.sort((elementOne,elementTwo)=>{return elementOne-elementTwo }));

let courseNames =["Java","JavaCore","JavaProgramming","JavaDSA","JavaLibrary","JavaAdvance","JavaScript"];
console.log(courseNames);
console.log(courseNames.sort((elementOne,elementTwo)=>{return elementOne.length-elementTwo.length}));


//map(callBackFunction):mappedArray
let numbers = [1,3,4,6,9];
console.log(numbers)
console.log(numbers.map((number)=>{return number*2}));
console.log(numbers.map((number)=>{return number**2}));
console.log(numbers.map((number)=>{return number**3}));


let songDetails = [
    {songName : "ValluKallu",composerName:"DSP",singerName:"Karthik"},
    {songName : "Monica",composerName:"Anirudh",singerName:"Anirudh"},
    {songName : "ChuttaMalli",composerName:"Anirudh",singerName:"Anirudh"},
    {songName : "OkaMaaru",composerName:"HarrisJayaraj",singerName:"Karthik"},
    {songName : "Nilluvadhamu",composerName:"DSP",singerName:"Karthik"},
    {songName : "FireStrom",composerName:"SSThaman",singerName:"Pavan"},
    {songName : "Nijanga",composerName:"MickyJMeyer",singerName:"Karthik"},
    {songName : "ArereAree",composerName:"MickyJMeyer",singerName:"Karthik"},
    {songName : "Cheliya",composerName:"HarrisJayaraj",singerName:"Karthik"},
    {songName : "YedhutaNilli",composerName:"Kamalakar",singerName:"AlluArjun"},
];

console.log(songDetails);
songDetails.filter((songDetail)=>{
    if(songDetail.singerName=="Karthik"){
        return document.getElementById("song_details_table_body").innerHTML+=
        `
        <tr>
            <td style:"padding:0.5vw";>${songDetail.songName}</td>
            <td style:"padding:0.5vw";>${songDetail.composerName}</td>
            <td style:"padding:0.5vw";>${songDetail.singerName}</td>
        </tr>
        `;
    }
});