const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const startBtn = document.getElementById('startBtn');
const revealBtn = document.getElementById('revealBtn');
const bgMusic = document.getElementById('bgMusic');

let state = 0; // 0=start, 1=piano, 2=message, 3=fireworks

// Load photo background
const bgImage = new Image();
bgImage.src = 'tobi.jpg';

// Particles
let hearts = [];
let petals = [];
for(let i=0;i<50;i++){
    hearts.push({x: Math.random()*canvas.width, y: Math.random()*canvas.height, size: 12, speed: 1+Math.random()*2});
    petals.push({x: Math.random()*canvas.width, y: Math.random()*canvas.height, size:6, speed:1+Math.random()*2});
}

// Piano tile
let tile = {x: canvas.width/2 - 100, y: -120, width: 200, height:120};
let score = 0;

// Typing message
const fullMessage = `Tobi, I know I hurt your feelings.

I take full responsibility for everything.
I am really sorry 
i promise to do better
i kniw this doesnt mean much
but i do want you to know 
i mean every word
I do love you so much.
I will keep fighting until you don't want me to anymore.

LOVE PRECIOUS ❤️`;

let shownText = '';
let charIndex = 0;

// Fireworks
let fireworks = [];

function drawHeart(x,y,size){
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x, y-size/2, x-size, y-size/2, x-size, y);
    ctx.bezierCurveTo(x-size, y+size/2, x, y+size*0.8, x, y+size*1.2);
    ctx.bezierCurveTo(x, y+size*0.8, x+size, y+size/2, x+size, y);
    ctx.bezierCurveTo(x+size, y-size/2, x, y-size/2, x, y);
    ctx.fillStyle = 'rgba(255,50,90,0.8)';
    ctx.fill();
}

function drawFirework(f){
    ctx.fillStyle = 'white';
    f.particles.forEach(p=>{
        ctx.fillRect(p.x,p.y,4,4);
    });
}

function update(){
    ctx.clearRect(0,0,canvas.width,canvas.height);

    // draw background
    if(bgImage.complete){
        ctx.drawImage(bgImage,0,0,canvas.width,canvas.height);
        ctx.fillStyle = 'rgba(0,0,0,0.4)';
        ctx.fillRect(0,0,canvas.width,canvas.height);
    }

    // draw hearts
    hearts.forEach(h=>{
        drawHeart(h.x,h.y,h.size);
        h.y += h.speed;
        if(h.y>canvas.height) h.y = -20;
    });

    petals.forEach(p=>{
        ctx.fillStyle = 'rgba(255,180,200,0.8)';
        ctx.beginPath();
        ctx.ellipse(p.x,p.y,p.size, p.size*1.5, 0,0,2*Math.PI);
        ctx.fill();
        p.y += p.speed;
        if(p.y>canvas.height) p.y=-20;
    });

    // state logic
    if(state===0){
        ctx.fillStyle='white';
        ctx.font='48px serif';
        ctx.fillText("For Oluwatobiloba Maria Adeoti ❤️", canvas.width/2 - 400, canvas.height/2 - 50);
        ctx.font='28px Arial';
        ctx.fillText("Click anywhere to begin...", canvas.width/2 - 150, canvas.height/2 + 50);
    }
    else if(state===1){
        ctx.fillStyle='black';
        ctx.fillRect(tile.x,tile.y,tile.width,tile.height);
        ctx.fillStyle='white';
        ctx.font='28px Arial';
        ctx.fillText("Tap the tile to unlock my heart ❤️", canvas.width/2 - 200, 80);
        ctx.fillText("Score: "+score, canvas.width/2 - 30, 120);

        tile.y += 6;
        if(tile.y>canvas.height){
            tile.y=-120;
            tile.x = Math.random()*(canvas.width-200);
        }
    }
    else if(state===2){
        ctx.fillStyle='white';
        ctx.font='26px serif';
        let lines = shownText.split('\n');
        lines.forEach((line,i)=>{
            ctx.fillText(line,150,180+i*32);
        });
        if(charIndex<fullMessage.length){
            shownText += fullMessage[charIndex++];
        } else{
            revealBtn.style.display='block';
        }
    }
    else if(state===3){
        fireworks.forEach(f=>drawFirework(f));
        if(Math.random()<0.1){
            fireworks.push({x:Math.random()*canvas.width, y:Math.random()*canvas.height, particles:Array.from({length:20},()=>({x:Math.random()*60-30+tile.x, y:Math.random()*60-30+tile.y}))});
        }
        ctx.fillStyle='white';
        ctx.font='48px serif';
        ctx.fillText("I LOVE YOU ❤️", canvas.width/2-150, 200);
    }

    requestAnimationFrame(update);
}

// Click events
canvas.addEventListener('click', e=>{
    if(state===0) {
        state=1;
        // Play music after user clicks
        bgMusic.play().catch(()=>{console.log("User interaction required to play music");});
    }
    else if(state===1){
        if(e.clientX>tile.x && e.clientX<tile.x+tile.width &&
           e.clientY>tile.y && e.clientY<tile.y+tile.height){
            score++;
            tile.y=-120;
            tile.x = Math.random()*(canvas.width-200);
            if(score>=5) state=2;
        }
    }
    else if(state===2 && charIndex>=fullMessage.length){
        state=3;
    }
});

revealBtn.addEventListener('click',()=>{
    state=3;
    revealBtn.style.display='none';
});

startBtn.addEventListener('click', ()=>{
    state=1;
    startBtn.style.display='none';
    bgMusic.play().catch(()=>{console.log("User interaction required to play music");});
});

update();
