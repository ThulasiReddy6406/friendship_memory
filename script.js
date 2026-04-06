/* ============================================
   I'M SORRY — Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initIntro();
    initScrollAnimations();
    initTypingAnimation();
    initModal();
    initMusicToggle();
    initParticles();
});

/* ============================================
   INTRO OVERLAY — click to enter & start music
   ============================================ */
function initIntro() {
    const overlay = document.getElementById('intro-overlay');
    const btn = document.getElementById('intro-btn');
    const audio = document.getElementById('bg-music');

    const START_TIME = 75;

    const enterSite = () => {
        // Start music from "Pal pal se"
        audio.currentTime = START_TIME;
        audio.volume = 0.35;
        audio.play().catch(() => {});

        // Fade out overlay
        overlay.classList.add('hidden');

        // Remove overlay from DOM after animation
        setTimeout(() => {
            overlay.remove();
        }, 1200);
    };

    btn.addEventListener('click', enterSite);
    overlay.addEventListener('click', enterSite);
}

/* ============================================
   SCROLL-BASED FADE-IN ANIMATIONS
   ============================================ */
function initScrollAnimations() {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        },
        {
            threshold: 0.15,
            rootMargin: '0px 0px -40px 0px',
        }
    );

    document.querySelectorAll('.fade-in').forEach((el) => {
        observer.observe(el);
    });
}

/* ============================================
   TYPING ANIMATION
   ============================================ */
function initTypingAnimation() {
    const el = document.getElementById('typing-text');
    const text = "Duccar, I'm really sorry… please forgive me.";
    let hasTyped = false;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting && !hasTyped) {
                    hasTyped = true;
                    typeText(el, text, 0);
                }
            });
        },
        { threshold: 0.5 }
    );

    observer.observe(el.parentElement);
}

function typeText(el, text, index) {
    if (index <= text.length) {
        el.textContent = text.substring(0, index);
        const delay = text[index - 1] === '…' ? 400 : text[index - 1] === ',' ? 200 : 65;
        setTimeout(() => typeText(el, text, index + 1), delay);
    }
}

/* ============================================
   MODAL (CTA Button)
   ============================================ */
function initModal() {
    const btn = document.getElementById('cta-button');
    const overlay = document.getElementById('modal-overlay');
    const closeBtn = document.getElementById('modal-close');

    btn.addEventListener('click', () => {
        overlay.classList.add('active');
    });

    closeBtn.addEventListener('click', () => {
        overlay.classList.remove('active');
    });

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.classList.remove('active');
        }
    });
}

/* ============================================
   MUSIC TOGGLE
   ============================================ */
function initMusicToggle() {
    const audio = document.getElementById('bg-music');
    const btn = document.getElementById('music-toggle');
    const iconOn = document.getElementById('music-icon-on');
    const iconOff = document.getElementById('music-icon-off');

    const START_TIME = 75;

    // When song loops, restart from the same point
    audio.addEventListener('timeupdate', () => {
        if (audio.currentTime < START_TIME && !audio.paused) {
            audio.currentTime = START_TIME;
        }
    });

    btn.addEventListener('click', () => {
        if (!audio.paused) {
            audio.pause();
            iconOn.classList.add('hidden');
            iconOff.classList.remove('hidden');
        } else {
            audio.currentTime = audio.currentTime < START_TIME ? START_TIME : audio.currentTime;
            audio.play().catch(() => {});
            iconOn.classList.remove('hidden');
            iconOff.classList.add('hidden');
        }
    });
}

/* ============================================
   HEART & SPARKLE PARTICLES
   ============================================ */
function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resize();
    window.addEventListener('resize', resize);

    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = canvas.height + 20;
            this.size = Math.random() * 8 + 4;
            this.speedY = -(Math.random() * 0.5 + 0.15);
            this.speedX = (Math.random() - 0.5) * 0.3;
            this.opacity = Math.random() * 0.3 + 0.05;
            this.maxOpacity = this.opacity;
            this.fadeSpeed = Math.random() * 0.001 + 0.0005;
            this.type = Math.random() > 0.5 ? 'heart' : 'sparkle';
            this.rotation = Math.random() * Math.PI * 2;
            this.rotationSpeed = (Math.random() - 0.5) * 0.01;
            // Pastel colors
            const colors = [
                'rgba(244, 114, 160,',   // pink
                'rgba(203, 166, 247,',   // purple
                'rgba(249, 168, 190,',   // light pink
                'rgba(255, 200, 180,',   // peach
            ];
            this.color = colors[Math.floor(Math.random() * colors.length)];
        }

        update() {
            this.y += this.speedY;
            this.x += this.speedX + Math.sin(this.y * 0.01) * 0.2;
            this.rotation += this.rotationSpeed;
            this.opacity -= this.fadeSpeed;

            if (this.opacity <= 0 || this.y < -20) {
                this.reset();
            }
        }

        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation);
            ctx.globalAlpha = Math.max(0, this.opacity);

            if (this.type === 'heart') {
                this.drawHeart();
            } else {
                this.drawSparkle();
            }

            ctx.restore();
        }

        drawHeart() {
            const s = this.size;
            ctx.fillStyle = this.color + this.opacity + ')';
            ctx.beginPath();
            ctx.moveTo(0, s * 0.3);
            ctx.bezierCurveTo(-s * 0.5, -s * 0.3, -s, s * 0.1, 0, s);
            ctx.bezierCurveTo(s, s * 0.1, s * 0.5, -s * 0.3, 0, s * 0.3);
            ctx.fill();
        }

        drawSparkle() {
            const s = this.size * 0.5;
            ctx.fillStyle = this.color + this.opacity + ')';
            ctx.beginPath();
            for (let i = 0; i < 4; i++) {
                const angle = (i * Math.PI) / 2;
                ctx.lineTo(
                    Math.cos(angle) * s,
                    Math.sin(angle) * s
                );
                ctx.lineTo(
                    Math.cos(angle + Math.PI / 4) * s * 0.3,
                    Math.sin(angle + Math.PI / 4) * s * 0.3
                );
            }
            ctx.closePath();
            ctx.fill();
        }
    }

    // Create particles - keep them subtle
    const numParticles = Math.min(25, Math.floor(window.innerWidth / 50));
    for (let i = 0; i < numParticles; i++) {
        const p = new Particle();
        p.y = Math.random() * canvas.height; // Spread initial positions
        particles.push(p);
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach((p) => {
            p.update();
            p.draw();
        });
        animationId = requestAnimationFrame(animate);
    }

    animate();
}
