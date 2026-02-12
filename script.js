/* Selecting Elements */
const envelopePage = document.getElementById('envelope-page');
const envelope = document.getElementById('envelope');
const introSection = document.getElementById('intro');
const messageSection = document.getElementById('message-page');
const proposalSection = document.getElementById('proposal');
const celebrationSection = document.getElementById('celebration');

const startBtn = document.getElementById('start-btn');
const messageNextBtn = document.getElementById('message-next-btn');
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');

/* 1. OPEN ENVELOPE -> ANIMATE -> START MUSIC & SHOW INTRO */
envelope.addEventListener('click', () => {
    // Start Flap Animation
    envelope.classList.add('open');

    // Start Music
    const music = document.getElementById('bg-music');
    if (music) {
        music.volume = 0.5;
        music.play().catch(e => console.log("Music play blocked:", e));
    }

    // Wait for flap to finish opening (0.8s), then fade out
    setTimeout(() => {
        envelopePage.classList.add('hidden');
        setTimeout(() => {
            envelopePage.style.display = 'none';
            introSection.classList.remove('hidden');
            introSection.style.display = 'block';
        }, 500);
    }, 800);
});

/* 2. Intro -> Message Page */
startBtn.addEventListener('click', () => {
    introSection.classList.add('hidden');
    setTimeout(() => {
        introSection.style.display = 'none';
        messageSection.classList.remove('hidden');
        messageSection.style.display = 'flex';
    }, 500);
});

/* 3. Message Page -> Proposal */
messageNextBtn.addEventListener('click', () => {
    messageSection.classList.add('hidden');
    setTimeout(() => {
        messageSection.style.display = 'none';
        proposalSection.classList.remove('hidden');
        proposalSection.style.display = 'block';
    }, 500);
});

/* 4. Slippery No Button */
noBtn.addEventListener('mouseover', moveButton);
noBtn.addEventListener('click', moveButton);

function moveButton() {
    const container = document.querySelector('.container');
    const containerRect = container.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();

    const maxLeft = containerRect.width - btnRect.width - 20;
    const maxTop = containerRect.height - btnRect.height - 20;

    const newLeft = Math.random() * maxLeft;
    const newTop = Math.random() * maxTop;

    noBtn.style.position = 'absolute';
    noBtn.style.left = newLeft + 'px';
    noBtn.style.top = newTop + 'px';
}

/* 5. YES Button Logic */
yesBtn.addEventListener('click', () => {
    proposalSection.classList.add('hidden');
    setTimeout(() => {
        proposalSection.style.display = 'none';
        celebrationSection.classList.remove('hidden');
        celebrationSection.style.display = 'block';
        startFireworks();
    }, 500);
});

/* 6. Fireworks Engine */
const canvas = document.getElementById('fireworks');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
const particles = [];

function createParticle(x, y) {
    const particle = {
        x: x, y: y,
        color: `hsl(${Math.random() * 360}, 100%, 70%)`, 
        velocity: { x: Math.random() * 6 - 3, y: Math.random() * 6 - 3 },
        alpha: 1
    };
    particles.push(particle);
}

function animate() {
    requestAnimationFrame(animate);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((particle, index) => {
        if (particle.alpha > 0) {
            particle.velocity.y += 0.05;
            particle.x += particle.velocity.x;
            particle.y += particle.velocity.y;
            particle.alpha -= 0.01;
            ctx.save();
            ctx.globalAlpha = particle.alpha;
            ctx.fillStyle = particle.color;
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, 4, 0, Math.PI * 2); 
            ctx.fill();
            ctx.restore();
        } else { particles.splice(index, 1); }
    });
}

function startFireworks() {
    animate();
    setInterval(() => {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height / 2;
        for (let i = 0; i < 40; i++) { createParticle(x, y); }
    }, 800);
}

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});