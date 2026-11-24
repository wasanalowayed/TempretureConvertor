const textBox = document.getElementById('textBox');
const toFahrenheit = document.getElementById('toFahrenheit');
const toCelsius = document.getElementById('toCelsius');
const result = document.getElementById('result');
const btnConvert = document.getElementById('btnConvert');
let temp;
function convert(){
    if(toFahrenheit.checked){
        temp = Number(textBox.value);
        temp = (temp - 32) * (9/5);
        result.textContent = "The temperature is "+ temp.toFixed(1) + "°C";
    }

    else if(toCelsius.checked){
        temp = Number(textBox.value);
        temp = (temp - 32) * (9/5);
        result.textContent = "The temperature is "+ temp.toFixed(1) + "°C";
    }

else{
    result.textContent = "Select an option please";
}

}