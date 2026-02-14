let card=document.querySelector("#box");
let like=document.querySelector("i");
card.addEventListener("dblclick",function(){
    like.style.transform="translate(-50%,-50%) scale(3)";
    like.style.opacity="0.8";
    setTimeout(function(){
        like.style.opacity=0;

    },1000);
     setTimeout(function(){
        like.style.transform="translate(-50%,-50%) scale(0)";

    },1000);


});