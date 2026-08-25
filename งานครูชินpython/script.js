//intro Canvas
/*const canvas = document.getElementById('board');
const context = board.getContext('2d');

console.log(context);

const myImage = new Image();
myImage.src = "main.jpg";
myImage.onload = function () {
    context.drawImage(myImage,10,10,120,120);
}
*/
 let board;
 let boardWidth = 800;
 let boardHeight = 300;
 let context;
 window.onload = function() {
    board = document.getElementById('board');
    board.height = boardHeight;
    board.width = boardWidth;
    context = board.getContext("2d");

    playerImg = new Image();
    playerImg.src = "main.png";
    playerImg.onload = function () {
        context.drawImage(playerImg,player.x,player.y,player.width,player.height);

    }

    bgmSound = new Audio("bgm.mp3");
    bgmSound.loop = true;
    bgmSound.volume = 0.3;
    bgmSound.play().catch(e => console.log("รอการกดปุ่มเพื่อเล่นเพลงตามนโยบายบราวเซอร์"));
    
    jumpSound = new Audio("jump.mp3");
    hitSound = new Audio("hit.mp3");

    timerInterval = setInterval(function() {
        if(!gameOver) {
            gameTime--;
            if(gameTime <= 0) {
                gameOver = true;
                bgmSound.pause();
                clearInterval(timerInterval);
                
                // สรุปคะแนนแจ้งผู้เล่นเมื่อครบ 60 วินาที
                context.clearRect(0,0,board.width , board.height);
                context.font = "normal bold 40px Arial";
                context.textAlign = "center";
                context.fillText("Time's Up!", boardWidth/2 , boardHeight/2 - 20);
                context.font = "normal bold 25px Arial";
                context.fillText("Total Score: " + score, boardWidth/2 , boardHeight/2 + 30);
            }
        }
    }, 1000);

    requestAnimationFrame(update);

    document.addEventListener("keydown" , movePlayer);
    
    boxImg1 = new Image();
    boxImg1.src = "a2.png";
    
    boxImg2 = new Image();
    boxImg2.src = "a3.png";
    
    boxImg3 = new Image();
    boxImg3.src = "a4.png";
    
    spawnRandomBox();
}

let playerWidth = 85;
let playerHeight = 85;
let playerX = 50;
let playerY = 215;
let playerImg
let player = {
    x:playerX,
    y:playerY,
    width:playerWidth,
    height:playerHeight
}
let gameOver = false;
let score = 0;
let time = 0; 

let boxImg1, boxImg2, boxImg3; 
let boxWidth = 40;
let boxHeight = 80;
let boxX = 700;
let boxY = 220; 

let boxesArray = [];
let boxSpeed = -3;

let velocityY = 0;
let g = 0.25;

let gameTime = 60; 
let timerInterval;
let currentLives = 3; 
let bgmSound, jumpSound, hitSound; 

console.log(player)

function update() {
    if(gameOver) {
        return;
    }

    requestAnimationFrame(update); 

    context.clearRect(0,0,board.width , board.height);
    velocityY += g;
    
    player.y = Math.min(player.y + velocityY, playerY);
    context.drawImage(playerImg,player.x,player.y,player.width,player.height);

    for(let i = 0 ; i < boxesArray.length ; i++) {
        let box = boxesArray[i];
        box.x += boxSpeed;
        context.drawImage(box.img , box.x , box.y , box.width , box.height)

        if(ocCollision(player,box)) {
            hitSound.play(); 
            currentLives--; 
            boxesArray = []; 

            if(currentLives <= 0) { 
                gameOver = true;
                bgmSound.pause();
                clearInterval(timerInterval);

                context.font = "normal bold 40px Arial";
                context.textAlign = "center";
                context.fillText("Game Over!",boardWidth/2 , boardHeight/2 - 20);
                context.font = "normal bold 18px Arial";
                context.fillText("คุณใช้ชีวิตครบ 3 ครั้งแล้ว กรุณาเปิดไฟล์ใหม่เพื่อเล่นอีกครั้ง", boardWidth/2 , boardHeight/2 + 20);
            }
            break;
        }
    }
    score++;
    context.font = "normal bold 20px Arial";
    context.textAlign = "left";
    context.fillText("Score :" + score , 10 , 30);
    
    context.fillText("Time: " + gameTime + "s", 650, 30);
    context.fillText("Lives: " + "❤️".repeat(currentLives), 650, 60);
}

function movePlayer(e) {
    if(gameOver) {
        return;
    }

    if(e.code == "Space" && player.y == playerY) {
        velocityY = -10;
        jumpSound.currentTime = 0;
        jumpSound.play(); 
    }
}


function createBox() {
    if(gameOver) {
        return;
    }
    
    let boxImages = [boxImg1, boxImg2, boxImg3];
    
    let randomIndex = Math.floor(Math.random() * boxImages.length);
    let selectedImg = boxImages[randomIndex];

    let box ={
        img: selectedImg,
        x:boxX,
        y:boxY,
        width:boxWidth,
        height:boxHeight
    }
    boxesArray.push(box);

    if(boxesArray.length > 5) {
        boxesArray.shift(); 
    }
}

function spawnRandomBox() {
    if(gameOver) {
        return;
    }
    createBox();
    let randomDelay = Math.random() * (3000 - 1000) + 1000; 
    setTimeout(spawnRandomBox, randomDelay);
}

function ocCollision(obj1 , obj2) {
    return obj1.x < (obj2.x +obj2.width) &&
            (obj1.x + obj1.width) > obj2.x
            &&
            obj1.y < (obj2.y +obj2.height) &&
            (obj1.y + obj1.height) > obj2.y
}