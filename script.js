var score=0
getNewHit();
function increaseScore(){
    score+=10;
    document.querySelector('#updateScore').textContent=score;
}


function makeBubble(){
    var clutter='';
for(var i=0;i<119;i++){
    var rn=Math.floor(Math.random()*10)
    clutter+=`<div class="bubble">${rn}</div>`;
}
document.getElementById('panelbottom').innerHTML = clutter;
}
makeBubble();
var timer=30;
function runTimer(){
   var timerInterval= setInterval(() => {
        
        timer--;
        document.getElementById('timerValue').textContent=timer;
    
        if(timer<=0){
        clearInterval(timerInterval);
        document.querySelector('#panelbottom').innerHTML="";
    }
    
    }, 1000);
}
runTimer();
function getNewHit(){
    var rn=Math.floor(Math.random()*10);
    document.querySelector("#hitval").textContent=rn;
}

document.querySelector("#panelbottom").addEventListener("click",function(c){
    if(Number(c.target.textContent) ==  Number(document.querySelector("#hitval").textContent)){
        increaseScore();
        getNewHit();
    }
    if(document.querySelector("#panelbottom").innerHTML === ""){
        location.reload();
    }
    makeBubble();
})
