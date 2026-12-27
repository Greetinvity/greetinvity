/* ==========================================================================
   FLORAL ENGINE - ANIMATED BOTANICAL BACKGROUND & PARTICLE FOUNTAIN
   Colors: Pastel Blue (#9EC5DE), Misty Rose (#FFE4E1), Rose Petal (#F3D3D9)
   Features:
   - 45+ Continuous Ambient Floating Flower Petals
   - Full-Screen Cascading Flower Shower on Slide Transitions
   - Interactive Click/Tap Fountain of Roses, Petals, Hearts, and Sparkles
   ========================================================================== */

class BlueRoseFloralEngine {
    constructor() {
        this.ambientContainer = null;
        this.showerContainer = null;
        this.fountainContainer = null;
        this.petals = [];
        this.maxAmbientPetals = 42;

        // Custom flower SVGs (Pastel Blue, Misty Rose, Soft Blush, White Peach)
        this.flowerShapes = [
            // 1. Misty Rose Blossom
            `<svg viewBox="0 0 100 100" class="svg-flower">
                <circle cx="50" cy="50" r="14" fill="#FFE4E1" />
                <path d="M50 12 C38 25 38 45 50 50 C62 45 62 25 50 12 Z" fill="#F3D3D9" opacity="0.9"/>
                <path d="M50 88 C38 75 38 55 50 50 C62 55 62 75 50 88 Z" fill="#F3D3D9" opacity="0.9"/>
                <path d="M12 50 C25 38 45 38 50 50 C45 62 25 62 12 50 Z" fill="#F3D3D9" opacity="0.9"/>
                <path d="M88 50 C75 38 55 38 50 50 C55 62 75 62 88 50 Z" fill="#F3D3D9" opacity="0.9"/>
                <circle cx="50" cy="50" r="8" fill="#FCE7D0" />
            </svg>`,

            // 2. Baby Blue Hydrangea
            `<svg viewBox="0 0 100 100" class="svg-flower">
                <ellipse cx="50" cy="28" rx="16" ry="18" fill="#9EC5DE" opacity="0.95"/>
                <ellipse cx="50" cy="72" rx="16" ry="18" fill="#9EC5DE" opacity="0.95"/>
                <ellipse cx="28" cy="50" rx="18" ry="16" fill="#8BBAD6" opacity="0.95"/>
                <ellipse cx="72" cy="50" rx="18" ry="16" fill="#8BBAD6" opacity="0.95"/>
                <circle cx="50" cy="50" r="6" fill="#FFF7ED"/>
            </svg>`,

            // 3. Delicate Rose Petal (Misty Rose)
            `<svg viewBox="0 0 60 80" class="svg-petal">
                <path d="M30 5 C5 25 5 65 30 75 C55 65 55 25 30 5 Z" fill="#F8DFE3"/>
            </svg>`,

            // 4. Soft Blue Breeze Petal
            `<svg viewBox="0 0 60 80" class="svg-petal">
                <path d="M30 5 C10 28 8 60 30 75 C52 60 50 28 30 5 Z" fill="#C0DCED"/>
            </svg>`,

            // 5. Golden Stardust Sparkle
            `<svg viewBox="0 0 50 50" class="svg-sparkle">
                <path d="M25 0 L28 20 L48 25 L28 30 L25 50 L22 30 L2 25 L22 20 Z" fill="#F3E5AB"/>
            </svg>`
        ];

        this.init();
    }

    init() {
        // Create containers
        this.ambientContainer = document.getElementById('floral-ambient-layer');
        this.showerContainer = document.getElementById('floral-shower-layer');
        this.fountainContainer = document.getElementById('floral-fountain-layer');

        if (!this.ambientContainer) {
            this.ambientContainer = document.createElement('div');
            this.ambientContainer.id = 'floral-ambient-layer';
            this.ambientContainer.className = 'floral-ambient-layer';
            document.body.prepend(this.ambientContainer);
        }

        if (!this.showerContainer) {
            this.showerContainer = document.createElement('div');
            this.showerContainer.id = 'floral-shower-layer';
            this.showerContainer.className = 'floral-shower-layer';
            document.body.appendChild(this.showerContainer);
        }

        if (!this.fountainContainer) {
            this.fountainContainer = document.createElement('div');
            this.fountainContainer.id = 'floral-fountain-layer';
            this.fountainContainer.className = 'floral-fountain-layer';
            document.body.appendChild(this.fountainContainer);
        }

        this.spawnAmbientPetals();
        this.setupPointerFountain();
    }

    spawnAmbientPetals() {
        for (let i = 0; i < this.maxAmbientPetals; i++) {
            this.createAmbientPetal(true);
        }
    }

    createAmbientPetal(initialRandomY = false) {
        if (!this.ambientContainer) return;

        const el = document.createElement('div');
        el.className = 'ambient-petal';

        // Pick random shape
        const shapeIdx = Math.floor(Math.random() * this.flowerShapes.length);
        el.innerHTML = this.flowerShapes[shapeIdx];

        // Random sizing: 16px to 38px
        const size = Math.random() * 22 + 16;
        el.style.width = `${size}px`;
        el.style.height = `${size}px`;

        // Random horizontal start (0% to 100vw)
        const left = Math.random() * 100;
        el.style.left = `${left}vw`;

        // If initial, randomize Y; else start above screen
        const startY = initialRandomY ? (Math.random() * 100) : -10;
        el.style.top = `${startY}vh`;

        // Random fall duration: 8s to 18s
        const duration = Math.random() * 10 + 9;
        // Random drift wobble
        const drift = (Math.random() - 0.5) * 120;
        const rotate = Math.random() * 360;

        el.style.animation = `ambientFall ${duration}s linear infinite`;
        el.style.setProperty('--drift-x', `${drift}px`);
        el.style.setProperty('--init-rot', `${rotate}deg`);
        el.style.opacity = (Math.random() * 0.45 + 0.4).toFixed(2);

        this.ambientContainer.appendChild(el);
    }

    // Trigger full screen flower shower for slide transitions
    triggerPageShower(durationSeconds = 3.0, count = 55) {
        if (!this.showerContainer) return;

        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                const el = document.createElement('div');
                el.className = 'shower-flower-particle';

                const shapeIdx = Math.floor(Math.random() * this.flowerShapes.length);
                el.innerHTML = this.flowerShapes[shapeIdx];

                const size = Math.random() * 28 + 20;
                el.style.width = `${size}px`;
                el.style.height = `${size}px`;

                el.style.left = `${Math.random() * 100}vw`;
                el.style.top = `-40px`;

                const fallTime = Math.random() * 1.5 + 2.0;
                const swayX = (Math.random() - 0.5) * 180;
                const spin = (Math.random() - 0.5) * 720;

                el.style.transition = `transform ${fallTime}s cubic-bezier(0.25, 1, 0.5, 1), opacity ${fallTime}s ease`;
                el.style.opacity = '1';

                this.showerContainer.appendChild(el);

                requestAnimationFrame(() => {
                    el.style.transform = `translate3d(${swayX}px, calc(105vh + 50px), 0) rotate(${spin}deg)`;
                    setTimeout(() => {
                        el.style.opacity = '0';
                    }, (fallTime - 0.6) * 1000);
                });

                setTimeout(() => {
                    if (el.parentNode) el.parentNode.removeChild(el);
                }, fallTime * 1000 + 100);

            }, i * (durationSeconds * 1000 / count));
        }
    }

    // Interactive Click/Tap Fountain
    setupPointerFountain() {
        const handlePointer = (e) => {
            const x = e.clientX || (e.touches && e.touches[0] ? e.touches[0].clientX : window.innerWidth / 2);
            const y = e.clientY || (e.touches && e.touches[0] ? e.touches[0].clientY : window.innerHeight / 2);
            this.burstClickFountain(x, y);
        };

        window.addEventListener('pointerdown', handlePointer, { passive: true });
    }

    burstClickFountain(x, y) {
        if (!this.fountainContainer) return;

        const particleCount = 8;
        const emojis = ['🌸', '💠', '💖', '✨', '🌷', '🕊️'];

        for (let i = 0; i < particleCount; i++) {
            const el = document.createElement('div');
            el.className = 'fountain-particle';

            // Pick emoji or tiny svg
            el.textContent = emojis[Math.floor(Math.random() * emojis.length)];

            el.style.left = `${x}px`;
            el.style.top = `${y}px`;

            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * 80 + 40;
            const destX = Math.cos(angle) * velocity;
            const destY = Math.sin(angle) * velocity - 30; // slightly upward
            const scale = Math.random() * 0.6 + 0.8;
            const rot = (Math.random() - 0.5) * 360;

            this.fountainContainer.appendChild(el);

            requestAnimationFrame(() => {
                el.style.transform = `translate(${destX}px, ${destY}px) scale(${scale}) rotate(${rot}deg)`;
                el.style.opacity = '0';
            });

            setTimeout(() => {
                if (el.parentNode) el.parentNode.removeChild(el);
            }, 850);
        }
    }
}

// Global instance
window.floralEngine = new BlueRoseFloralEngine();
