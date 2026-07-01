const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let t = 0;

function heart(t){
    return {
        x:16*Math.pow(Math.sin(t),3),
        y:13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t)
    };
}

function draw(){

    ctx.fillStyle="rgba(0,0,0,0.08)";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    let p=heart(t);

    let x=canvas.width/2+p.x*20;
    let y=canvas.height/2-p.y*20;

    ctx.beginPath();
    ctx.arc(x,y,3,0,Math.PI*2);
    ctx.fillStyle="red";
    ctx.fill();

    t+=0.02;

    if(t<Math.PI*2){
        requestAnimationFrame(draw);
    }
}

function draw(){

    ctx.fillStyle = "rgba(0,0,0,0.05)";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    let p = heart(t);

    let x = canvas.width/2 + p.x * 20;
    let y = canvas.height/2 - p.y * 20;

    ctx.beginPath();
    ctx.arc(x, y, 3, 0, Math.PI * 2);
    ctx.fillStyle = "red";
    ctx.fill();

    t += 0.02;

    // Cuando termina el corazón vuelve a comenzar
    if(t >= Math.PI * 2){
        t = 0;
        ctx.clearRect(0,0,canvas.width,canvas.height);
    }

    requestAnimationFrame(draw);
}

draw();