document.addEventListener('DOMContentLoaded', () => {
    
    // --- HUD Animation Loop ---
    // This runs continuously until the user enters the dashboard
    
    // Ring 1: Pulse and Rotate
    anime({
        targets: '.ring-1',
        rotate: '1turn',
        duration: 10000,
        easing: 'linear',
        loop: true
    });

    // Ring 2: Counter-Rotate
    anime({
        targets: '.ring-2',
        rotate: '-1turn',
        duration: 15000,
        easing: 'linear',
        loop: true
    });

    // Ring 3: Scale Pulse
    anime({
        targets: '.ring-3',
        scale: [0.9, 1.1],
        opacity: [0.3, 0.6],
        duration: 2000,
        direction: 'alternate',
        easing: 'easeInOutSine',
        loop: true
    });

    // Core: Glow Pulse
    anime({
        targets: '.core',
        scale: [0.8, 1.2],
        boxShadow: [
            '0 0 20px var(--primary-color)',
            '0 0 50px var(--primary-color)'
        ],
        duration: 1500,
        direction: 'alternate',
        easing: 'easeInOutQuad',
        loop: true
    });

    // Logo Text: Fade In
    anime({
        targets: '.logo-text',
        opacity: [0, 1],
        translateY: [20, 0],
        duration: 2000,
        easing: 'easeOutExpo'
    });

    // Enter Button: Slide In
    anime({
        targets: '.enter-btn-container',
        translateX: [100, 0],
        opacity: [0, 1],
        delay: 1000,
        duration: 1000,
        easing: 'easeOutExpo'
    });

    // --- Interaction Logic ---

    const enterBtn = document.getElementById('enter-dashboard');
    const introContainer = document.querySelector('.intro-container');
    const dashboard = document.querySelector('.dashboard');

    if(enterBtn) {
        enterBtn.addEventListener('click', () => {
            // 1. Animate out the intro
            anime({
                targets: '.intro-container',
                opacity: 0,
                scale: 1.5, // Zoom out effect
                duration: 800,
                easing: 'easeInExpo',
                complete: () => {
                    introContainer.style.display = 'none';
                    
                    // 2. Activate Dashboard
                    dashboard.classList.add('active');
                    document.body.style.overflow = 'auto';

                    // 3. Animate Dashboard Elements In
                    anime({
                        targets: '.nav-bar',
                        translateY: [-20, 0],
                        opacity: [0, 1],
                        duration: 800,
                        easing: 'easeOutExpo'
                    });

                    anime({
                        targets: '.feature-card',
                        translateY: [50, 0],
                        opacity: [0, 1],
                        delay: anime.stagger(100),
                        easing: 'easeOutExpo'
                    });
                }
            });
        });
    }

    // Card Interactions
    document.querySelectorAll('.feature-card').forEach(card => {
        card.addEventListener('click', () => {
            const link = card.getAttribute('data-link');
            if(link) {
                window.location.href = link;
            }
        });
    });

    // --- Background Particle Network Animation ---
    const canvas = document.getElementById('bg-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width, height;
        let particles = [];

        // Resize handling
        function resize() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        }
        window.addEventListener('resize', resize);
        resize();

        // Particle Class
        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 0.5;
                this.vy = (Math.random() - 0.5) * 0.5;
                this.size = Math.random() * 2 + 1;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                // Bounce off edges
                if (this.x < 0 || this.x > width) this.vx *= -1;
                if (this.y < 0 || this.y > height) this.vy *= -1;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = '#9d00ff'; // Primary color
                ctx.fill();
            }
        }

        // Initialize Particles
        for (let i = 0; i < 50; i++) {
            particles.push(new Particle());
        }

        // Animation Loop
        function animate() {
            ctx.clearRect(0, 0, width, height);
            
            particles.forEach((p, index) => {
                p.update();
                p.draw();

                // Draw connections
                for (let j = index + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dx = p.x - p2.x;
                    const dy = p.y - p2.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 150) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(157, 0, 255, ${1 - distance / 150})`;
                        ctx.lineWidth = 0.5;
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.stroke();
                    }
                }
            });

            requestAnimationFrame(animate);
        }
        animate();
    }

});
