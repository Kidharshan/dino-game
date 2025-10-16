
const dino = document.getElementById("dino");
const obstacle = document.getElementById("obstacle");
const gameOverDisplay = document.getElementById("game-over");
const scoreDisplay = document.getElementById("score");
const finalScoreDisplay = document.getElementById("final-score"); 
const gameContainer = document.getElementById("game-container");

let isJumping = false;
let isGameOver = true; 
let dinoPosition = 0;    
let dinoX = 20;          
let obstaclePosition = 600; 
let score = 0;
let speed = 4;           
let gameLoopInterval; 


let dinoFrame = 0; 
const dinoRunFrames = 2; 
let dinoAnimationInterval; 


const gravity = 0.9;
let jumpVelocity = 0;



function jump() {
    if (isJumping || isGameOver) return; 
    
    isJumping = true;
    jumpVelocity = 15; 
    
    
    clearInterval(dinoAnimationInterval);
    dino.style.backgroundImage = "url('dino_sprites.svg')"; 
    dino.style.backgroundPosition = '-88px 0px'; 

    let upInterval = setInterval(() => {
        dinoPosition += jumpVelocity; 
        jumpVelocity -= gravity;             
        
        if (dinoPosition <= 0) {
            clearInterval(upInterval);
            dinoPosition = 0; 
            isJumping = false;
            jumpVelocity = 0;
           
            startDinoAnimation(); 
        }
        dino.style.bottom = dinoPosition + 'px';
    }, 20); 
}


function startDinoAnimation() {
    
    if (!isJumping && !isGameOver) {
       
        clearInterval(dinoAnimationInterval); 
        dinoAnimationInterval = setInterval(() => {
            dinoFrame = (dinoFrame + 1) % dinoRunFrames; 
           
            let backgroundX = dinoFrame * -44; 
            dino.style.backgroundPosition = `${backgroundX}px 0px`;
        }, 150); 
    }
}



function startGame() {
    if (!isGameOver) return;
    
    // Reset state
    isGameOver = false;
    score = 0;
    speed = 4;
    dinoX = 20;
    dinoPosition = 0; 
    obstaclePosition = 600; 
    
   
    gameOverDisplay.style.display = 'none';
    obstacle.style.display = 'block'; 
    scoreDisplay.textContent = 'Score: 0';
    dino.style.opacity = '1'; 
    dino.style.backgroundImage = "url('dino_sprites.svg')"; 

    dino.style.left = dinoX + 'px'; 
    obstacle.style.left = obstaclePosition + 'px';

    
    startDinoAnimation();

    gameLoopInterval = setInterval(() => {
        obstaclePosition -= speed;
        
        if (obstaclePosition < -25) { 
            obstaclePosition = 600; 
            score++;
            scoreDisplay.textContent = 'Score: ' + score;
            if (score % 5 === 0) {
                speed += 0.5; 
            }
        }
        
        obstacle.style.left = obstaclePosition + 'px';
        
        if (isCollision()) {
            endGame();
        }
        
    }, 15); 
}

function isCollision() {
    const currentDinoLeft = dinoX; 
    const dinoWidth = 44; 
    const dinoHeight = 47;
    const obstacleLeft = obstaclePosition;
    const obstacleWidth = 25; 
    const obstacleHeight = 45; 
    
    const isHorizontalOverlap = (currentDinoLeft + dinoWidth > obstacleLeft) && (currentDinoLeft < obstacleLeft + obstacleWidth);
    
    const isVerticalOverlap = dinoPosition < obstacleHeight;

    return isHorizontalOverlap && isVerticalOverlap;
}


function endGame() {
    isGameOver = true;
    clearInterval(gameLoopInterval); 
    clearInterval(dinoAnimationInterval); /
    gameOverDisplay.style.display = 'flex';
    obstacle.style.display = 'none'; 
    
    
    finalScoreDisplay.textContent = score;

   
    dino.style.opacity = '0'; 
    


document.addEventListener('keydown', (e) => {
    if (e.key === ' ') {
        if (isGameOver) {
            startGame();
        } else {
            jump();
        }
    }
});


obstacle.style.left = obstaclePosition + 'px'; 
dino.style.left = dinoX + 'px';
gameOverDisplay.style.display = 'flex';