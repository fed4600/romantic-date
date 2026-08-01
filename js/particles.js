const canvas = document.getElementById("petals");
const ctx = canvas.getContext("2d");

let petals = [];

let celebrationMode = false;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

class Petal {

    constructor() {

        this.reset();

        this.y = Math.random() * canvas.height;

    }

    reset() {

        this.x = Math.random() * canvas.width;
        this.y = -20;

        this.size = Math.random() * 12 + 8;

        this.speed = celebrationMode
		? Math.random() * 3 + 1
		: Math.random() * 1.5 + 0.5;

        this.swing = Math.random() * 2;

        this.angle = Math.random() * Math.PI * 2;

        this.rotation = Math.random() * 0.03 - 0.015;

    }

    update() {

        this.y += this.speed;

        this.angle += this.rotation;

        this.x += Math.sin(this.angle) * this.swing;

        if (this.y > canvas.height + 30) {

            this.reset();

        }

    }

    draw() {

        ctx.save();

        ctx.translate(this.x, this.y);

        ctx.rotate(this.angle);

        ctx.fillStyle = "#ffd8ea";

        ctx.beginPath();

        ctx.ellipse(
            0,
            0,
            this.size * 0.55,
            this.size,
            0,
            0,
            Math.PI * 2
        );

        ctx.fill();

        ctx.restore();

    }

}

for (let i = 0; i < 80; i++) {

    petals.push(new Petal());

}

function animate() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    petals.forEach(petal => {

        petal.update();

        petal.draw();

    });

    requestAnimationFrame(animate);

}

animate();

function startCelebration(){

    celebrationMode = true;

}