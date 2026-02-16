// mathematical operations

let numbers =[3,5,6,2,4];

//higher order function
function toIterateNumbers(numbers,operationalLogic){
    let operatedArray=[];
    for(let numbersIndex=0;numbersIndex<=numbers.length-1;numbersIndex++)
    {
        operatedArray.push(operationalLogic(numbers[numbersIndex]));
    }
    return operatedArray;
}
document.getElementById("given_numbers_heading").innerText=`Given Numbers : ${numbers}`;
//
document.getElementById("doubled_numbers_heading").innerText=`Doubled Numbers : ${toIterateNumbers(numbers,number=>{return number*2})}`;
//
document.getElementById("squared_numbers_heading").innerText=`Squared Numbers : ${toIterateNumbers(numbers,number=>{return number**2})}`;
//
document.getElementById("cubed_numbers_heading").innerText=`Cubed Numbers : ${toIterateNumbers(numbers,number=>{return number**3})}`;