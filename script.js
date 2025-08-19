const celsius=document.getElementById("celsius")
const buttonF=document.getElementById("cToF")
const resultatCtoF=document.getElementById("resultatCtoF")

const fahrenheit=document.getElementById("fahrenheit")
const buttonC=document.getElementById("fToC")
const resultatFtoC=document.getElementById("resultatFtoC")

buttonF.addEventListener("click",function(){
    let tempC=parseFloat(celsius.value);
    let tempF=(tempC*9/5)+32;
    resultatCtoF.textContent=`${tempC}°C = ${tempF.toFixed(2)}°F`;
    celsius.value="";
})

buttonC.addEventListener("click",function(){
    let tempF=parseFloat(fahrenheit.value);
    let tempC=(tempF-32)*5/9;
    fahrenheit.value="";
    resultatFtoC.textContent=`${tempF}°F = ${tempC.toFixed(2)}°C`;
})