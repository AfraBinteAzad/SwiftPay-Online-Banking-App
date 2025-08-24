const buttons = [
  "add-button",
  "cash-button",
  "transfer-button",
  "bonus-button",
  "bill-button",
  "transaction-button"
];


function resetButtonStyles() {
  buttons.forEach(id => {
    const btn = document.getElementById(id);
    btn.style.border = "none";
    btn.style.backgroundColor = "transparent";
    btn.style.borderRadius = "0";
  });
}






document.getElementById("add-button")
.addEventListener("click", function() {
    document.getElementById("add-money").style.display='block'
    document.getElementById("cashout").style.display='none'
    document.getElementById("transfer").style.display='none'
    document.getElementById("bonus").style.display='none'
    document.getElementById("pay-bill").style.display='none'
    document.getElementById("history").style.display='none'

    resetButtonStyles()
    const btn = document.getElementById("add-button");
    btn.style.border = "2px solid #3b82f6";     
    btn.style.backgroundColor = "#dbeafe";      
    btn.style.borderRadius = "8px";
    document.getElementById("addmoney").
addEventListener("click", function(e){
 e.preventDefault()
const bank=document.getElementById("bank").value.trim(); 
const acc=document.getElementById("acc").value.trim(); 
const amount=parseInt(document.getElementById('amount').value);
const pin=document.getElementById("pin").value.trim(); 
const balance=parseInt(document.getElementById("balance").innerText);
const total=balance+amount;

    if (bank!=="" && !isNaN(amount) && !isNaN(balance) &&
        !isNaN(acc) && acc.length === 11 &&
        !isNaN(pin) && pin.length === 4) {

        document.getElementById("balance").innerText = total;
    } else {
        if(acc.length !== 11){
            alert("Invalid account number")
        }
        if(pin.length !== 4){
            alert("Invalid pin number")
        }
        else{
            alert("Invalid input. Please check your fields.");
        }
        
    }
});
});

document.getElementById("cash-button").addEventListener("click",function(){
    document.getElementById("cashout").style.display='block'
    document.getElementById("add-money").style.display='none'
    document.getElementById("transfer").style.display='none'
    document.getElementById("bonus").style.display='none'
    document.getElementById("pay-bill").style.display='none'
    document.getElementById("history").style.display='none'
    resetButtonStyles()
    const btn = document.getElementById("cash-button");
    btn.style.border = "2px solid #3b82f6";     
    btn.style.backgroundColor = "#dbeafe";      
    btn.style.borderRadius = "8px";

    document.getElementById("withdraw").addEventListener("click", function(e){
    e.preventDefault();

    const agent = document.getElementById("agent").value.trim(); 
    const amount = parseInt(document.getElementById('camount').value);
    const pin = document.getElementById("cpin").value.trim(); 
    const balance = parseInt(document.getElementById("balance").innerText);
    const total = balance - amount;

    if (!isNaN(amount) && !isNaN(balance) &&
        !isNaN(parseInt(agent)) && agent.length === 11 &&
        !isNaN(parseInt(pin)) && pin.length === 4) {

        if(amount > 0 && amount <= balance){
            document.getElementById("balance").innerText = total;
        } else {
            alert("Invalid amount or insufficient balance");
        }

    } else {
        if(agent.length !== 11){
            alert("Invalid agent number");
        }
        if(pin.length !== 4){
            alert("Invalid pin number");
        }
        else{
            alert("Invalid input. Please check your fields.");
        }
    }
});

})

document.getElementById("transfer-button").addEventListener("click",function(){
    document.getElementById("transfer").style.display='block'
    document.getElementById("add-money").style.display='none'
    document.getElementById("cashout").style.display='none'
    document.getElementById("bonus").style.display='none'
    document.getElementById("pay-bill").style.display='none'
    document.getElementById("history").style.display='none'
    resetButtonStyles()
    const btn = document.getElementById("transfer-button");
    btn.style.border = "2px solid #3b82f6";     
    btn.style.backgroundColor = "#dbeafe";      
    btn.style.borderRadius = "8px";
    document.getElementById("send").addEventListener("click", function(e){
    e.preventDefault();

    const user = document.getElementById("user").value.trim(); 
    const amount = parseInt(document.getElementById('tamount').value);
    const pin = document.getElementById("tpin").value.trim(); 
    const balance = parseInt(document.getElementById("balance").innerText);
    const total = balance - amount;

    if (!isNaN(amount) && !isNaN(balance) &&
        !isNaN(parseInt(agent)) && agent.length === 11 &&
        !isNaN(parseInt(pin)) && pin.length === 4) {

        if(amount > 0 && amount <= balance){
            document.getElementById("balance").innerText = total;
        } else {
            alert("Invalid amount or insufficient balance");
        }

    } else {
        if(agent.length !== 11){
            alert("Invalid agent number");
        }
        if(pin.length !== 4){
            alert("Invalid pin number");
        }
        else{
            alert("Invalid input. Please check your fields.");
        }
    }
});
    
})


document.getElementById("bonus-button").addEventListener("click",function(){
    document.getElementById("bonus").style.display='block'
    document.getElementById("add-money").style.display='none'
    document.getElementById("cashout").style.display='none'
    document.getElementById("transfer").style.display='none'
    document.getElementById("pay-bill").style.display='none'
    document.getElementById("history").style.display='none'
    resetButtonStyles()
    const btn = document.getElementById("bonus-button");
    btn.style.border = "2px solid #3b82f6";     
    btn.style.backgroundColor = "#dbeafe";      
    btn.style.borderRadius = "8px";
    document.getElementById("get-bonus").addEventListener("click",function(e){
        e.preventDefault()
        const coupon=document.getElementById("coupon").value.trim()
        const balance = parseInt(document.getElementById("balance").innerText);
        if (coupon!=="" && coupon.length===5){
            const new_balance=balance+balance*0.05
            document.getElementById("balance").innerText=new_balance
        }
        else{
            alert("Invalid")
        }
    })
})


document.getElementById("bill-button").addEventListener("click",function(){
    document.getElementById("pay-bill").style.display='block'
    document.getElementById("add-money").style.display='none'
    document.getElementById("cashout").style.display='none'
    document.getElementById("transfer").style.display='none'
    document.getElementById("bonus").style.display='none'
    document.getElementById("history").style.display='none'
    resetButtonStyles()
    const btn = document.getElementById("bill-button");
    btn.style.border = "2px solid #3b82f6";     
    btn.style.backgroundColor = "#dbeafe";      
    btn.style.borderRadius = "8px";
    document.getElementById("pay-now").addEventListener("click", function(e){
    e.preventDefault();

    const bacc = document.getElementById("bacc").value.trim(); 
    const amount = parseInt(document.getElementById('bamount').value);
    const pin = document.getElementById("bpin").value.trim(); 
    const balance = parseInt(document.getElementById("balance").innerText);
    const total = balance - amount;

    if (!isNaN(amount) && !isNaN(balance) &&
        !isNaN(parseInt(bacc)) && bacc.length === 11 &&
        !isNaN(parseInt(pin)) && pin.length === 4) {

        if(amount > 0 && amount <= balance){
            document.getElementById("balance").innerText = total;
        } else {
            alert("Invalid amount or insufficient balance");
        }

    } else {
        if(bacc.length !== 11){
            alert("Invalid agent number");
        }
        if(pin.length !== 4){
            alert("Invalid pin number");
        }
        else{
            alert("Invalid input. Please check your fields.");
        }
    }
});
    
})


document.getElementById("transaction-button").addEventListener("click",function(){
  
    document.getElementById("history").style.display='block'
    document.getElementById("add-money").style.display='none'
    document.getElementById("cashout").style.display='none'
    document.getElementById("transfer").style.display='none'
    document.getElementById("bonus").style.display='none'
    document.getElementById("pay-bill").style.display='none'
    resetButtonStyles()
    const btn = document.getElementById("transaction-button");
    btn.style.border = "2px solid #3b82f6";     
    btn.style.backgroundColor = "#dbeafe";      
    btn.style.borderRadius = "8px";

})

document.getElementById("logout").addEventListener("click", function(e){
    e.preventDefault();
    window.location.href="./index.html";
});