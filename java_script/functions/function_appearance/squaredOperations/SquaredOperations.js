//square operations

let sides = [3,5,7,9,14];

let squareOperationalObject={
    //callback functions
    getArea: side=>{return  side * side},
    getPerimeter:side=>{return 4 * side}
}

//higher order Function
function toIterateSides(sides,operationalLogic){
    let operatedArray=[];
    for(let sidesIndex=0;sidesIndex<=sides.length-1;sidesIndex++)
    {
        operatedArray.push(operationalLogic(sides[sidesIndex]));
    }
    return operatedArray;
}
document.getElementById("given_sides_heading").innerText=`Given sides : ${sides}`;
document.getElementById("perimeter_of_sides_heading").innerText=`Area of Square : ${toIterateSides(sides,squareOperationalObject.getPerimeter)}`;
document.getElementById("area_of_sides_heading").innerText=`Perimeter of Square : ${toIterateSides(sides,squareOperationalObject.getArea)}`;