const Base_URL ="https://latest.currency-api.pages.dev/v1/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");

const btn = document.querySelector("form button")
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".To select");
const msg = document.querySelector(".msg");




for(let select of dropdowns){
for( let currCode in countryList){
    // console.log(currCode,countryList[currCode]);
    let newOption = document.createElement("option");
    newOption.innerText=currCode;
    newOption.value= currCode;
    if(select.name==="from" && currCode==="USD"){
        newOption.selected = "selected";
    }
    else if(select.name==="To" && currCode==="INR"){
        newOption.selected = "selected";
    }
    
    select.append(newOption);

}
select.addEventListener("change",(evt)=>{
    updateFlag(evt.target);
    
});
}



const updateExchangeRate = async()=>{

    let amount = document.querySelector(".amount input");
let amoValue = amount.value;
if(amoValue===""|| amoValue<1){
    amoValue=1;
    amount.value="1";
}
// console.log(fromCurr.value,ToCurr.value);
const URL = `${Base_URL}/${fromCurr.value.toLowerCase()}.json`;
let response = await fetch(URL);
let data = await response.json();
let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];

let finalAmount = amoValue*rate;
msg.innerText=`${amoValue} ${fromCurr.value}=${finalAmount} ${toCurr.value}`
}



const updateFlag = (element)=>{
   let currCode =element.value;
 let countryCode = countryList[currCode];
 let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
 let img = element.parentElement.querySelector("img");
 img.src = newSrc;

}

btn.addEventListener("click",(evt)=>{
evt.preventDefault();
updateExchangeRate();

});

window.addEventListener("load",()=>
{
    updateExchangeRate();
});