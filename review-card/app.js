const rev=[
         {
         name:"Gareth Bale",
         text:"Gareth Frank Bale (born 16 July 1989) is a Welsh former professional footballer who played as a right winger, most notably for Tottenham Hotspur, Real Madrid, and the Wales national team. " ,
         img:"bale.jpg"
   
         },
          {
         name:"Mesut Ozil",
         text:"He played as an attacking midfielder, renowned for his vision, passing, and creativity, and is considered one of the greatest playmakers of his generation." ,
         img:"ozil.jpg"
   
         }, 
         {
         name:"Toni Kroos",
         text:"Toni Kroos (born 4 January 1990) is a German former professional footballer who played as a midfielder. Regarded as one of the greatest midfielders of his generation." ,
         img:"tony.jpg"
   
         }
         
]


let username=document.getElementById("username")
let userimage=document.getElementById("userimage")
let userdetail=document.getElementById("userdetail")
// let next=document.getElementsByClassName(".nxt")
// let previous=document.getElementsByClassName(".pre")
let index=0

function showData() {
username.innerText = rev[index].name;
  userimage.src = rev[index].img;
  userdetail.innerText = rev[index].text;
}
showData();

function nextHandler() {
  if (index == rev.length) {
    index = 0;
  }
  
  showData();
  index++;
}

function previousHandler() {
      if (index == 0) {
    index =rev.length - 1;
  } else {
    --index;
  }
  showData();
}


