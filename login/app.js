let emailregex=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
let passwordregex = /^([a-z])([1-10])/;

let emails = document.getElementById("email")
let pass = document.getElementById("password")

function formvalid(){
   
    if(emailregex.test(emails.value)){
     alert("Form Submit")
    }else{
        alert(title,"email are required")
    }
    if(passwordregex.test(pass.value)){
     alert("Form Submit")
    }else{
        alert("password are required")
    }
}