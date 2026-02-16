// on click
let quantityValueButton = document.getElementById("quantity_value_button");
let quantityValue = quantityValueButton.textContent;
function toIncrementKurkureeQuantity(){
    if(quantityValue<10){
        quantityValueButton.textContent=++quantityValue;
    }
}
function toDecrementKurkurkureeQuantity(){
    if(quantityValue>1){
        quantityValueButton.textContent=--quantityValue;
    }
}