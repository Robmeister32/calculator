const all_buttons = document.querySelectorAll("button");
const resultField = document.getElementById("result");


function clearResult(){
    resultField.value = "";
}

function calculateResult(){
    resultField.value = eval(resultField.value);
}

function appendValue(value){
    resultField.value += value;
}

console.log(all_buttons);

for (let i=0; i < all_buttons.length; i++){
    all_buttons[i].addEventListener("click", ()=>{
        const btnVal = all_buttons[i];
        if(btnVal.className == "clear"){
            clearResult();
        } else if (btnVal.className == "equals"){
            calculateResult();
        } else {
            console.log(resultField.value);
            console.log(resultField.value.includes("/"));
            console.log(resultField.value.includes("*"));
            console.log(resultField.value.includes("-"));
            console.log(resultField.value.includes("+"));
    
            if ((btnVal.className == "operator") && 
                (resultField.value.includes("/") ||
                resultField.value.includes("*") ||
                resultField.value.includes("-") ||
                resultField.value.includes("+")
                ))  
            { 
                calculateResult();            
            }
            
            appendValue(btnVal.textContent)
        }
    })

}