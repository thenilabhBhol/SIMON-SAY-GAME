let showLevel=document.querySelector("h2");
let heighestScore=0;
let flag=false;
let level=0;
let btn=["yellow","red","green","blue"];
let comSq=[];
let userSq=[];

document.addEventListener('keydown', function(){
    if(flag==false){
        flag=true;

        levelup();
    }
})

function levelup(){
    userSq=[];
    
    level++;
    showLevel.innerText=`level ${level}`;
    
    let random=Math.floor(Math.random()*(3-0+1)+0);
    let btnVal=btn[random];
    let randbtn=document.querySelector(`.${btnVal}`)
    comSq.push(btnVal);
    console.log(btnVal);
    btnflash(randbtn);
}

 function userFlash(btnflash){
    btnflash.classList.add("purple");
    setTimeout(function(){
        btnflash.classList.remove("purple")
    },200);
 }






 function btnflash(btnFlash){
   btnFlash.classList.add("white");

   setTimeout(function(){
     btnFlash.classList.remove("white")
   },400);

 }
 let button=document.querySelectorAll(".box");
 for(btns of button){
    btns.addEventListener('click', userPresh);
 }
 
 function userPresh(){
    let userColor=this.getAttribute('id');
    userSq.push(userColor);
   
    userFlash(this);
    let index=userSq.length-1;
    checkSeq(index);
 }
function checkSeq(index){
   if(userSq[index]==comSq[index]){
    if(userSq.length==comSq.length){
       setTimeout(levelup,1000);
                                  }
   }
   else{
       if(level>=heighestScore){
         heighestScore=level;
       }
       document.querySelector("body").style.backgroundColor="red";
       setTimeout(function(){
         document.querySelector("body").style.backgroundColor="white";
       },200);
       showLevel.innerHTML=`Game over<b> YOUR SCORE ${level}</b><br> Press any key to start again <br> <b>HeighestScore</b> ${heighestScore}`
       reset();
   }
}
function reset(){
    flag=false;
    level=0;
    comSq=[];
    userSq=[]
}