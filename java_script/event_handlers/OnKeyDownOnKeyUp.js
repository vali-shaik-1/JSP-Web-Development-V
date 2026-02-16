//OnKeyDownOnKeyUp 

let supermarioImage = document.getElementById("super_mario_marquee");

function toMakeSuperMarioGoUp(){
    supermarioImage.style.transform="translateY(-150px)";
}
function toMakeSuperGoBack(){
    supermarioImage.style.transform="translateY(0px)";
}