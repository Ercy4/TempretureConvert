const textBox= document.getElementById("textBox");
const toFahrenheit =document.getElementById("toFahrenheit");
const toCelsius = document.getElementById("toCelsius");
const result = document.getElementById("result");

let temp;

function convert(){
  if(toFahrenheit.checked){
     temp = Number(textbox.value);
     temp = temp*9/5+32
     result.textContent= temp +"\u00B0f";
   }  
  else if(toCelsius.checked){
     temp = Number(textbox.value);
     temp =(temp-32)* (5/9);
     result.textContent= temp.toFixed(1) +"\u00B0c";
   }
  else{
    result.textContent="Select a unit"
   }
}
