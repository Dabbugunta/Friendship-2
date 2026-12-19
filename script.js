// Loading Screen

window.onload = function(){

    setTimeout(function(){

        document.getElementById("loader").style.display="none";

    },3000);

};




// Typing Animation

const message = 
`2026 gave me many beautiful memories.

Meeting you was one of the special moments 
I will always remember.

As 2027 begins, I hope our friendship 
continues with trust, happiness and 
wonderful memories. ❤️`;



let index = 0;


function typeEffect(){

    if(index < message.length){

        document.getElementById("typing").textContent += message.charAt(index);

        index++;

        setTimeout(typeEffect,40);

    }

}


setTimeout(typeEffect,3200);

// Friendship Button

document.getElementById("renewBtn").onclick = function(){

    document.getElementById("result").style.display="block";


    this.style.display="none";


    document.getElementById("result")
    .scrollIntoView({
        behavior:"smooth"
    });


};

// Animated Stars Background


const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars=[];
for(let i=0;i<180;i++){
    stars.push({

        x:Math.random()*canvas.width,
        y:Math.random()*canvas.height,
        radius:Math.random()*2,
        speed:Math.random()*0.5+0.2

    });

}



function animateStars(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle="white";
    stars.forEach(star=>{
        ctx.beginPath();
        ctx.arc(
            star.x,
            star.y,
            star.radius,
            0,
            Math.PI*2
        );

        ctx.fill();
        star.y += star.speed;

        if(star.y > canvas.height){

            star.y=0;

            star.x=Math.random()*canvas.width;

        }
    });

    requestAnimationFrame(animateStars);
}

animateStars();

// Resize Canvas

window.onresize=function(){

    canvas.width=window.innerWidth;
    canvas.height=window.innerHeight;

};