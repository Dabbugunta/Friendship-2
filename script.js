// ======================================
// Friendship Subscription 2027
// ======================================

// Request Button

const acceptBtn = document.getElementById("acceptBtn");
const requestBox = document.getElementById("requestBox");
const result = document.getElementById("result");

// When user clicks Accept

acceptBtn.addEventListener("click", function () {

    requestBox.style.display = "none";

    result.style.display = "block";

    result.scrollIntoView({

        behavior: "smooth"

    });

    setTimeout(typeMessage, 400);

});

// ======================================
// Animated Star Background
// ======================================

const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = [];

for (let i = 0; i < 180; i++) {

    stars.push({

        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2.5,
        speed: Math.random() * 0.8 + 0.2

    });

}

function drawStars() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "white";

    stars.forEach(function (star) {

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fill();

        star.y += star.speed;

        if (star.y > canvas.height) {

            star.y = 0;
            star.x = Math.random() * canvas.width;

        }

    });

    requestAnimationFrame(drawStars);

}

drawStars();

// ======================================
// Resize Canvas
// ======================================

window.addEventListener("resize", function () {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

});

// ======================================
// Typing Effect
// ======================================

function typeMessage() {

    const box = document.querySelector(".renew-box h3");

    if (!box) return;

    const text = box.innerText;

    box.innerText = "";

    let i = 0;

    const timer = setInterval(function () {

        box.innerHTML += text.charAt(i);

        i++;

        if (i >= text.length) {

            clearInterval(timer);

        }

    }, 40);

}

// ======================================
// Floating Hearts
// ======================================

function createHeart() {

    const heart = document.createElement("div");

    heart.innerHTML = "❤️";

    heart.style.position = "fixed";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.bottom = "-30px";
    heart.style.fontSize = (18 + Math.random() * 18) + "px";
    heart.style.opacity = "0.8";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "999";

    document.body.appendChild(heart);

    let position = -30;

    const move = setInterval(function () {

        position += 2;

        heart.style.bottom = position + "px";

        heart.style.transform =
            "translateX(" + Math.sin(position / 30) * 25 + "px)";

        if (position > window.innerHeight + 100) {

            clearInterval(move);

            heart.remove();

        }

    }, 20);

}

setInterval(createHeart, 1800);

// ======================================
// Console Message
// ======================================

console.log("Friendship Subscription 2027 Loaded Successfully ❤️");