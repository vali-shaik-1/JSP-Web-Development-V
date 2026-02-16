//on MouseOver On MouseOut

let imageChange = document.getElementById("image_container");
let count =1;

function toChangeImage(){
    
    if(count==1){
        imageChange.style.backgroundImage="url(../../assets/images/Beach_Image.jpg)";
        document.body.style.backgroundColor="cyan";
        count++;
    }
    else if(count==2){
        imageChange.style.backgroundImage="url(../../assets/images/evngsky.jpg)";
        count++;
    }
    else if(count==3){
        imageChange.style.backgroundImage="url(../../assets/images/Fire_Work_Image1.jpg)";
        count++;
    }
    else if(count==4){
        imageChange.style.backgroundImage="url(../../assets/images/forest_river_image.jpg)";
        count++;
    }
    else if(count==5){
        imageChange.style.backgroundImage="url(../../assets/images/Skull_Image.jpg)";
        count=1;
        document.body.style.backgroundColor="transparent";
    }

}