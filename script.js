const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const regalo = document.getElementById("regalo");
const mensaje = document.getElementById("mensaje");
const musica = document.getElementById("musica");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
let confetti = [];

class Particle {

    constructor() {

        this.x = canvas.width / 2;
        this.y = canvas.height / 2;

        this.size = Math.random() * 6 + 2;

        this.speedX = (Math.random() - 0.5) * 12;
        this.speedY = (Math.random() - 0.5) * 12;

        this.color =
            `hsl(${Math.random() * 360},100%,60%)`;

        this.life = 120;
    }

    update() {

        this.x += this.speedX;
        this.y += this.speedY;

        this.life--;
    }

    draw() {

        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = this.color;

        ctx.fill();
    }
}
class Confetti {

    constructor() {

        this.x = Math.random() * canvas.width;
        this.y = -20;

        this.size = Math.random() * 8 + 4;

        this.speedY = Math.random() * 3 + 2;

        this.speedX = (Math.random() - 0.5) * 2;

        this.color = `hsl(${Math.random()*360},100%,60%)`;
    }

    update() {

        this.y += this.speedY;
        this.x += this.speedX;

        if(this.y > canvas.height){

            this.y = -20;
            this.x = Math.random() * canvas.width;

        }
    }

    draw() {

        ctx.fillStyle = this.color;

        ctx.fillRect(
            this.x,
            this.y,
            this.size,
            this.size
        );
    }
}
function explosion() {

    for(let i = 0; i < 400; i++){

        particles.push(
            new Particle()
        );

    }
}

function animate() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    particles.forEach((p,index)=>{

        p.update();
        p.draw();

        if(p.life <= 0){

            particles.splice(index,1);

        }

    });

    confetti.forEach(c => {

        c.update();
        c.draw();

    });

    requestAnimationFrame(
        animate
    );
}
animate();

regalo.addEventListener(
    "click",
    ()=>{

        regalo.style.display = "none";

        mensaje.style.display = "flex";
        setTimeout(() => {

    pastel.style.display = "block";

}, 2000);

        musica.play();

        explosion();

        for(let i = 0; i < 200; i++){

            confetti.push(
                new Confetti()
            );

        }

    }
);

window.addEventListener(
    "resize",
    ()=>{

        canvas.width =
        window.innerWidth;

        canvas.height =
        window.innerHeight;

    }
);
vela.addEventListener("click", () => {

    vela.innerHTML = "💨";

    setTimeout(() => {

    mensaje.style.display = "none";

    pastel.style.display = "block";

}, 15000);
});