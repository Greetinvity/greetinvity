/* ==========================================================================
   APP.JS - CUTE, SOFT, BOUNCY MASTER CONTROLLER (8 SLIDES, NO MUSIC)
   ========================================================================== */

let currentSlide = 1;
const TOTAL_SLIDES = 8;
let selectedFlowers = [];
let isCandleBlown = false;
let currentWishIndex = 0;

function initCuteApp() {
    hydrateConfig();
    setupHeaderStepper();
    setupSlide1GiftBox();
    setupSlide3StickyNotes();
    setupSlide4CakeBlow();
    setupSlide5Polaroids();
    setupSlide6WishMachine();
    setupSlide7Bouquet();
    setupSlide8WhatsApp();
    updateSlideView(1, false);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCuteApp);
} else {
    initCuteApp();
}

function hydrateConfig() {
    const cfg = window.BESTIE_CONFIG;
    if (!cfg) return;

    // Recipient elements
    document.querySelectorAll('.js-name').forEach(el => el.textContent = cfg.recipient.name);
    document.querySelectorAll('.js-nickname').forEach(el => el.textContent = cfg.recipient.nickname);
    document.querySelectorAll('.js-age').forEach(el => el.textContent = cfg.recipient.age);

    // Sender elements
    document.querySelectorAll('.js-sender').forEach(el => el.textContent = cfg.sender.name);
    document.querySelectorAll('.js-sender-nick').forEach(el => el.textContent = cfg.sender.nickname);
    document.querySelectorAll('.js-duration').forEach(el => el.textContent = cfg.sender.friendshipDuration);
}

function setupHeaderStepper() {
    document.querySelectorAll('.step-indicator-pill').forEach(dot => {
        dot.addEventListener('click', () => {
            const step = parseInt(dot.getAttribute('data-step'), 10);
            if (step) goToSlide(step);
        });
    });
}

function goToSlide(slideNum) {
    if (slideNum < 1 || slideNum > TOTAL_SLIDES) return;
    currentSlide = slideNum;
    updateSlideView(currentSlide, true);
}

function updateSlideView(slideNum, triggerShower = true) {
    document.querySelectorAll('.cute-slide-stage').forEach((stage, idx) => {
        if (idx + 1 === slideNum) {
            stage.classList.add('active');
        } else {
            stage.classList.remove('active');
        }
    });

    document.querySelectorAll('.step-indicator-pill').forEach((dot, idx) => {
        if (idx + 1 === slideNum) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });

    const counterBadge = document.getElementById('step-counter-badge');
    if (counterBadge) {
        counterBadge.textContent = `${slideNum} / ${TOTAL_SLIDES}`;
    }

    if (triggerShower && window.floralEngine) {
        window.floralEngine.triggerPageShower(2.5, 45);
    }
}

// ==========================================================================
// SLIDE 1: BOUNCY GIFT BOX
// ==========================================================================
function setupSlide1GiftBox() {
    const giftBox = document.getElementById('cute-gift-box-stage');
    if (!giftBox) return;

    giftBox.addEventListener('click', () => {
        if (window.soundEngine) window.soundEngine.playPop();

        if (window.floralEngine) {
            window.floralEngine.triggerPageShower(3.0, 60);
        }

        if (window.confetti) {
            window.confetti({
                particleCount: 65,
                spread: 75,
                origin: { y: 0.55 },
                colors: ['#FFE4E1', '#F4CAD3', '#9EC5DE', '#FFFDF9', '#F6D06F']
            });
        }

        giftBox.style.transform = 'scale(1.22) rotate(12deg)';
        giftBox.style.opacity = '0.6';

        setTimeout(() => {
            goToSlide(2);
            giftBox.style.transform = '';
            giftBox.style.opacity = '1';
        }, 550);
    });
}

// ==========================================================================
// SLIDE 3: STICKY NOTES ACCORDION
// ==========================================================================
function setupSlide3StickyNotes() {
    const items = document.querySelectorAll('.sticky-note-item');
    items.forEach(item => {
        item.addEventListener('click', () => {
            const isOpen = item.classList.contains('open');
            items.forEach(it => it.classList.remove('open'));
            if (!isOpen) {
                item.classList.add('open');
                if (window.soundEngine) window.soundEngine.playPop();
            }
        });
    });
}

// ==========================================================================
// SLIDE 4: CAKE BLOW
// ==========================================================================
function setupSlide4CakeBlow() {
    const flame = document.getElementById('cute-candle-flame');
    const btnBlow = document.getElementById('btn-blow-cake');
    const toast = document.getElementById('wish-reveal-toast');

    const handleBlow = () => {
        if (isCandleBlown) return;
        isCandleBlown = true;

        if (flame) flame.classList.add('blown');
        if (btnBlow) {
            btnBlow.textContent = "✨ Lilin Padam & Doa Meluncur! ✨";
            btnBlow.disabled = true;
        }
        if (toast) toast.classList.add('active');

        if (window.soundEngine) window.soundEngine.playPop();
        if (window.floralEngine) window.floralEngine.triggerPageShower(3.0, 65);

        if (window.confetti) {
            window.confetti({
                particleCount: 95,
                spread: 90,
                origin: { y: 0.6 },
                colors: ['#F6D06F', '#9EC5DE', '#F4CAD3', '#ffffff']
            });
        }
    };

    if (flame) flame.addEventListener('click', handleBlow);
    if (btnBlow) btnBlow.addEventListener('click', handleBlow);
}

// ==========================================================================
// SLIDE 5: POLAROID LIGHTBOX
// ==========================================================================
function setupSlide5Polaroids() {
    const modal = document.getElementById('cute-polaroid-modal');
    const modalImg = document.getElementById('modal-full-img');
    const modalTitle = document.getElementById('modal-polaroid-caption');
    const modalDate = document.getElementById('modal-polaroid-date');
    const modalStory = document.getElementById('modal-polaroid-story');
    const btnClose = document.getElementById('btn-close-lightbox');

    const polaroids = window.BESTIE_CONFIG.slide5.polaroids;

    document.querySelectorAll('.polaroid-tile').forEach(item => {
        item.addEventListener('click', () => {
            const id = parseInt(item.getAttribute('data-id'), 10);
            const p = polaroids.find(x => x.id === id);
            if (!p || !modal) return;

            if (modalImg) {
                modalImg.onerror = function() {
                    this.onerror = null;
                    if (p.fallback) this.src = p.fallback;
                };
                modalImg.src = p.img;
            }
            if (modalTitle) modalTitle.textContent = p.caption;
            if (modalDate) modalDate.textContent = p.date;
            if (modalStory) modalStory.textContent = p.story;

            modal.classList.add('active');
            if (window.soundEngine) window.soundEngine.playPop();
        });
    });

    if (btnClose && modal) {
        btnClose.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    }

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.classList.remove('active');
        });
    }
}

// ==========================================================================
// SLIDE 6: WISH CAPSULE MACHINE
// ==========================================================================
function setupSlide6WishMachine() {
    const btnPull = document.getElementById('btn-pull-capsule');
    const wishCard = document.getElementById('popped-wish-card');
    const wishTag = document.getElementById('popped-wish-tag');
    const wishTitle = document.getElementById('popped-wish-title');
    const wishDesc = document.getElementById('popped-wish-desc');
    const lever = document.querySelector('.gacha-lever-arm');
    const poppedCapsule = document.getElementById('gacha-popped');
    const capsules = ['💖','🌸','⭐','💝','✨','🎀','💕','🌟'];
    const wishes = window.BESTIE_CONFIG.slide6.wishes;

    if (!btnPull) return;

    let isAnimating = false;

    btnPull.addEventListener('click', () => {
        if (isAnimating) return;
        isAnimating = true;

        // Reset wish card
        if (wishCard) {
            wishCard.classList.remove('active');
            wishCard.style.display = 'none';
        }

        // Animasi tuas turun
        if (lever) {
            lever.style.transition = 'transform 0.18s ease-in';
            lever.style.transform = 'rotate(28deg)';
            setTimeout(() => {
                lever.style.transition = 'transform 0.35s cubic-bezier(0.34,1.56,0.64,1)';
                lever.style.transform = 'rotate(-8deg)';
                setTimeout(() => {
                    lever.style.transition = '';
                    lever.style.transform = '';
                }, 400);
            }, 200);
        }

        // Kapsul pop keluar
        if (poppedCapsule) {
            const emoji = capsules[Math.floor(Math.random() * capsules.length)];
            poppedCapsule.textContent = emoji;
            poppedCapsule.classList.remove('pop');
            void poppedCapsule.offsetWidth;
            poppedCapsule.classList.add('pop');
        }

        // Mesin goyang
        const machine = document.querySelector('.gacha-machine');
        if (machine) {
            machine.style.animation = 'none';
            machine.style.transform = 'rotate(-6deg) scale(1.08)';
            setTimeout(() => {
                machine.style.transform = 'rotate(6deg) scale(1.05)';
                setTimeout(() => {
                    machine.style.transform = '';
                    machine.style.animation = '';
                }, 150);
            }, 150);
        }

        if (window.soundEngine) window.soundEngine.playPop();

        // Tampilkan kartu doa setelah delay
        setTimeout(() => {
            const data = wishes[currentWishIndex % wishes.length];
            currentWishIndex++;

            if (wishTag) wishTag.textContent = data.tag;
            if (wishTitle) wishTitle.textContent = data.title;
            if (wishDesc) wishDesc.textContent = data.desc;

            if (wishCard) {
                wishCard.style.display = 'block';
                void wishCard.offsetWidth;
                wishCard.classList.add('active');
            }

            isAnimating = false;

            if (window.floralEngine) window.floralEngine.triggerPageShower(2.0, 35);
            if (window.confetti) {
                window.confetti({
                    particleCount: 65,
                    spread: 80,
                    origin: { y: 0.6 },
                    colors: ['#9EC5DE','#F4CAD3','#F6D06F','#FFE4E1']
                });
            }
        }, 650);
    });
}

// ==========================================================================
// SLIDE 7: BOUQUET WORKSHOP
// ==========================================================================
function setupSlide7Bouquet() {
    const stemPills = document.querySelectorAll('.flower-stem-pill');
    const previewContainer = document.getElementById('bouquet-stems-row');
    const btnWrap = document.getElementById('btn-wrap-bouquet');
    const wrapMsg = document.getElementById('bouquet-wrap-result');

    stemPills.forEach(pill => {
        pill.addEventListener('click', () => {
            const flowerId = pill.getAttribute('data-flower-id');

            if (selectedFlowers.includes(flowerId)) {
                selectedFlowers = selectedFlowers.filter(id => id !== flowerId);
                pill.classList.remove('selected');
            } else {
                if (selectedFlowers.length >= 3) {
                    const removed = selectedFlowers.shift();
                    const prevPill = document.querySelector(`.flower-stem-pill[data-flower-id="${removed}"]`);
                    if (prevPill) prevPill.classList.remove('selected');
                }
                selectedFlowers.push(flowerId);
                pill.classList.add('selected');
            }

            if (previewContainer) {
                if (selectedFlowers.length === 0) {
                    previewContainer.innerHTML = "<span style='font-size: 0.92rem; color: var(--text-muted);'>Ketuk 3 bunga di atas untuk mulai meracik ✨</span>";
                } else {
                    const iconsHtml = selectedFlowers.map(id => {
                        const f = window.BESTIE_CONFIG.slide7.flowers.find(x => x.id === id);
                        return f ? `<span>${f.emoji}</span>` : '';
                    }).join(' + ');
                    previewContainer.innerHTML = iconsHtml;
                }
            }

            if (window.soundEngine) window.soundEngine.playPop();
        });
    });

    if (btnWrap) {
        btnWrap.addEventListener('click', () => {
            if (selectedFlowers.length === 0) {
                alert("Pilih minimal 1 bunga dulu yaa cantik! 🌸");
                return;
            }

            if (wrapMsg) {
                wrapMsg.textContent = window.BESTIE_CONFIG.slide7.wrappedMessage;
                wrapMsg.style.display = 'block';
            }

            if (window.soundEngine) window.soundEngine.playPop();
            if (window.floralEngine) window.floralEngine.triggerPageShower(3.0, 65);

            if (window.confetti) {
                window.confetti({
                    particleCount: 90,
                    spread: 85,
                    origin: { y: 0.65 },
                    colors: ['#F6D06F', '#FFE4E1', '#9EC5DE', '#F4CAD3']
                });
            }
        });
    }
}

// ==========================================================================
// SLIDE 8: WHATSAPP GENERATION
// ==========================================================================
function setupSlide8WhatsApp() {
    const btnWA = document.getElementById('btn-send-whatsapp');
    if (!btnWA) return;

    const cfg = window.BESTIE_CONFIG;
    const phone = cfg.sender.whatsapp || "6281234567890";
    const text = encodeURIComponent(cfg.slide8.whatsappMessage);
    btnWA.href = `https://wa.me/${phone}?text=${text}`;

    btnWA.addEventListener('click', () => {
        if (window.floralEngine) window.floralEngine.triggerPageShower(2.0, 30);
    });
}
