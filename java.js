const dino = document.getElementById("dino");
const cactus = document.getElementById("cactus");
const scoreEl = document.getElementById("score");

let score = 0;
let isJumping = false;


document.addEventListener("keydown", (e) => {
    if (e.code === "Space" && !isJumping) {
        isJumping = true;
        dino.style.transform = "translateY(-100px)";
        setTimeout(() => {
            dino.style.transform = "translateY(0)";
            isJumping = false;
        }, 300);
    }
});


setInterval(() => {
    score++;
    scoreEl.textContent = score;
}, 3000); 
setInterval(() => {
    const dinoRect = dino.getBoundingClientRect();
    const cactusRect = cactus.getBoundingClientRect();

    if (
        dinoRect.right > cactusRect.left &&
        dinoRect.left < cactusRect.right &&
        dinoRect.bottom > cactusRect.top && 
        dinoRect.top < cactusRect.bottom
    ) {
        alert("Game Over !");
        score = 0;
        scoreEl.textContent = score;
    }
}, 50);
