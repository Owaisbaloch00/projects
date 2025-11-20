const add =document.getElementById("add");
const list=document.getElementById("list");
function addtask(){
    if(add.value === ''){
        alert("You must write some task !")
    }
    else{
        let li = document.createElement("li");
        li.innerHTML = add.value;
        list.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        span.className = "delete"; 

    li.appendChild(span);
    list.appendChild(li);
       
    }
    add.value = "";
}
list.addEventListener("click", function (e) {
  if (e.target.tagName === "SPAN") {
    e.target.parentElement.remove();
  }
}, false);