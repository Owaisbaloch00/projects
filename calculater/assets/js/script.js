let inputval=document.getElementById("input")


let button=document.querySelectorAll("button")


let result=""

let buttonArr=Array.from(button)

buttonArr.forEach(button =>{
  button.addEventListener('click',(e)=>{
   if(e.target.innerHTML== "="){
        result=eval(result)
        inputval.value=result
   }else if (e.target.innerHTML=="Ac"){
    result=""
        inputval.value=result
   }else if (e.target.innerHTML=="Del"){
    result=result.substring(0,result.length-1)
       inputval.value=result
   }
   
   else{
    result+=e.target.innerHTML
     inputval.value=result
   }
  })
})

