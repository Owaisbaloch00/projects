let userinput=document.getElementById("input")
let useritem=document.getElementById("item")
let userlist=document.getElementsByTagName("ul")[0]
 let todoarr=userlist.children

function add(){
    if(userinput.value.trim()==""){
      alert("Please enter a value")
      return
    }
   userlist.innerHTML+=`  <li>${userinput.value}
            <button onclick="delet()" class="delete">Delete</button></li> `
          
            userinput.value=""
}
function delet(){
 event.target.parentElement.remove()
}
function deleteall(){
   if(userlist.children.length==0){
       alert("You must write some task !")
   }
   for(let i=0;userlist.children.length;i++){
     todoarr[i].remove()
     --i
   }
}
