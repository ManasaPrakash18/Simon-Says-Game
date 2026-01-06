let gameSeq=[];
let userSeq=[];

let started=false;
let level=0;
let highestScore=0;
let btns=["pink", "green","orange","blue"];

let head=document.getElementById("head");

document.addEventListener("keypress", function() {
    if (started==false) {
        console.log("Game started");
        started=true;
        levelUp();
    }
})

function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250)
}
function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250)
}
function levelUp() {
    userSeq=[];
    level++;
    head.innerText="Level " +level;
    let rndIndx=Math.floor(Math.random()*3);
    let rndClr=btns[rndIndx];
    let rndBtn=document.querySelector(`.${rndClr}`);
    console.log(rndClr);
    gameSeq.push(rndClr);
    console.log(gameSeq);
    btnFlash(rndBtn);
}

function reset(){
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
}
function HighestScore(){
    if (highestScore>level){
        head.innerHTML=`GAME OVER!!!<br><br><b>HIGHEST SCORE : ${highestScore}<br>Your Score : ${level}</b><br><br>Press any key to start`
    }
    else if(highestScore<=level){
        highestScore=level;
        head.innerHTML=`GAME OVER!!!<br><b>CONGRATULATIONS! <br>HIGHEST SCORE : ${highestScore}</b><br><br>Press any key to start again`
    }
}

function checkAns(idx){
    if(userSeq[idx]===gameSeq[idx]){
        if(userSeq.length==gameSeq.length){
            setTimeout(levelUp,1000);
        }
    }else{
        HighestScore();
        reset();
        body=document.querySelector("body");
        body.classList.add("wrong");
        setTimeout(function(){
            body.classList.remove("wrong");
        },200);
    }
}

function btnPress(){
    let btn=this;
    userFlash(btn);
    userClr=btn.getAttribute("id");
    userSeq.push(userClr);
    console.log(userSeq);
    checkAns(userSeq.length-1);

}

let allBtns=document.querySelectorAll(".btn");

for(btn of allBtns){
    btn.addEventListener("click", btnPress);
}
