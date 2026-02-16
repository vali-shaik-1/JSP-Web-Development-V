// finding gray area
const piValue = 3.14;
let areaOfSquare =side=>{return side*side};
let areaOfRightAngledTriangle = (base,height)=>{return 0.5*base*height};
let areaOfCircle = radius=>{return piValue*radius*radius};

//function composition
let areaOfGrayArea =()=>{return areaOfSquare(350)-(areaOfCircle(50)+areaOfRightAngledTriangle(300,350))};

//dom (document object model ) manipulation
document.getElementById("gray_area_value").innerText=areaOfGrayArea();