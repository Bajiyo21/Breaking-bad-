class AntiGravityLab {
    constructor(options = {}) {
        this.particleCount = options.particleCount || 50;
        this.particleColor = options.particleColor || 'rgba(57, 255, 14, 0.3)';
        this.backgroundColor = options.backgroundColor || '#030303';
        this.interactionRadius = options.interactionRadius || 150;
        
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.mouse = { x: -1000, y: -1000 };
        this.animationFrameId = null;
        
        this.init();
    }
    
    init() {
        // Setup Canvas Styling
        this.canvas.style.position = 'fixed';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.width = '100%';
        this.canvas.style.height = '100%';
        this.canvas.style.zIndex = '0';
        this.canvas.style.pointerEvents = 'none'; // allow clicks to pass through
        
        document.body.appendChild(this.canvas);
        
        this.resize();
        this.createParticles();
        this.bindEvents();
        this.animate();
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    createParticles() {
        this.particles = [];
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push(new Particle(this.canvas.width, this.canvas.height, this.particleColor));
        }
    }
    
    bindEvents() {
        this.handleResize = () => this.resize();
        this.handleMouseMove = (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        };
        this.handleTouchMove = (e) => {
            if (e.touches.length > 0) {
                this.mouse.x = e.touches[0].clientX;
                this.mouse.y = e.touches[0].clientY;
            }
        };
        this.handleMouseOut = () => {
            this.mouse.x = -1000;
            this.mouse.y = -1000;
        };
        
        window.addEventListener('resize', this.handleResize);
        window.addEventListener('mousemove', this.handleMouseMove);
        window.addEventListener('touchmove', this.handleTouchMove);
        window.addEventListener('mouseout', this.handleMouseOut);
        window.addEventListener('touchend', this.handleMouseOut);
    }
    
    destroy() {
        // Cleanup if the module needs to be removed
        window.removeEventListener('resize', this.handleResize);
        window.removeEventListener('mousemove', this.handleMouseMove);
        window.removeEventListener('touchmove', this.handleTouchMove);
        window.removeEventListener('mouseout', this.handleMouseOut);
        window.removeEventListener('touchend', this.handleMouseOut);
        
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
        }
        
        if (this.canvas && this.canvas.parentNode) {
            this.canvas.parentNode.removeChild(this.canvas);
        }
    }
    
    animate() {
        this.ctx.fillStyle = this.backgroundColor;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        for (let i = 0; i < this.particles.length; i++) {
            this.particles[i].update(this.mouse, this.interactionRadius, this.canvas.width, this.canvas.height);
            this.particles[i].draw(this.ctx);
        }
        
        this.animationFrameId = requestAnimationFrame(() => this.animate());
    }
}

class Particle {
    constructor(canvasWidth, canvasHeight, color) {
        this.color = color;
        // Randomize radius between 2px and 5px
        this.radius = Math.random() * 3 + 2; 
        
        this.x = Math.random() * canvasWidth;
        this.y = Math.random() * canvasHeight;
        
        // Base velocity: upward drift
        this.baseVy = -(Math.random() * 0.6 + 0.2); 
        
        // Sway parameters
        this.swayAngle = Math.random() * Math.PI * 2;
        this.swaySpeed = Math.random() * 0.02 + 0.01;
        this.swayAmplitude = Math.random() * 0.4 + 0.1;
        
        // Current velocities
        this.vx = 0;
        this.vy = this.baseVy;
    }
    
    update(mouse, interactionRadius, canvasWidth, canvasHeight) {
        // 1. Natural Sway
        this.swayAngle += this.swaySpeed;
        const targetVx = Math.sin(this.swayAngle) * this.swayAmplitude;
        const targetVy = this.baseVy;
        
        // 2. Interaction (Magnetic/Gravitational Repulsion)
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        let forceX = 0;
        let forceY = 0;
        
        if (distance < interactionRadius) {
            // Stronger push the closer the cursor is
            const force = (interactionRadius - distance) / interactionRadius;
            const angle = Math.atan2(dy, dx);
            
            // The maximum explosion velocity
            const maxRepulsion = 4;
            // Smoothly ease the force (quadratic looks more natural)
            const easedForce = force * force;
            
            forceX = Math.cos(angle) * easedForce * maxRepulsion;
            forceY = Math.sin(angle) * easedForce * maxRepulsion;
        }
        
        // 3. Apply Damping (Return to Equilibrium)
        // High damping means it returns to normal drift slowly and smoothly
        const damping = 0.04;
        this.vx += ((targetVx + forceX) - this.vx) * damping;
        this.vy += ((targetVy + forceY) - this.vy) * damping;
        
        // 4. Update Position
        this.x += this.vx;
        this.y += this.vy;
        
        // 5. Infinite Loop (Wrap around edges)
        if (this.y < -this.radius * 2) {
            this.y = canvasHeight + this.radius * 2;
            this.x = Math.random() * canvasWidth;
            this.swayAngle = Math.random() * Math.PI * 2;
        }
        
        if (this.x < -this.radius * 2) this.x = canvasWidth + this.radius * 2;
        if (this.x > canvasWidth + this.radius * 2) this.x = -this.radius * 2;
    }
    
    draw(ctx) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        
        // Glow effect
        ctx.shadowBlur = 12;
        ctx.shadowColor = this.color;
        ctx.fillStyle = this.color;
        
        ctx.fill();
        ctx.closePath();
        
        // Reset shadow for next operations
        ctx.shadowBlur = 0;
    }
}

// Export as a global for easy usage
window.AntiGravityLab = AntiGravityLab;
