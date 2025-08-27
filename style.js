let randomBtn=document.querySelector(".randomBtn")
let applyBtn=document.querySelector(".applyBtn")
let currentColorValue=document.querySelector(".currentColorValue")
let colorInput=document.querySelector("#colorInput")
let container=document.querySelector(".container")

const colorArray=["red","yellow","tomato","green","blue","orange","orangered","aqua","lightblue","darkorange","mediumvioletred"," cornflowerblue","lavender","gray","black"]

const colorGenrater=()=>{
 const randomNumber=Math.floor(Math.random()*colorArray.length)
 return colorArray[randomNumber]

}





const changeColor=(color)=>{
   container.style.backgroundColor=color;
   currentColorValue.innerHTML=color
    console.log(color)

}



const handleRandomBtn=()=>{
   const color=colorGenrater();
  changeColor(color)

   
}

const handleApplybtn=()=>{
     const color=colorInput.value
     changeColor(color);
}
randomBtn.addEventListener('click',handleRandomBtn)
applyBtn.addEventListener('click',handleApplybtn)





