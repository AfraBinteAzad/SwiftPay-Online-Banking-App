document.getElementById("loginbutton").
addEventListener("click",function(e){
    e.preventDefault()
    const mobileValue= document.getElementById("mobile").value
    const pinValue=document.getElementById("pin").value
    if(!isNaN(mobileValue) && mobileValue.length===11 && !isNaN(pinValue) && pinValue.length===4){
        window.location.href="./main.html"
    }
    else{
        console.log("Invalid")
    }
})