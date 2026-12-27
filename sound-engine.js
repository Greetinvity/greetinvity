/* ==========================================================================
   SOUND ENGINE - MUTED / NO BACKGROUND MUSIC
   Sesuai permintaan: Musik yang diputar ditiadakan sepenuhnya.
   ========================================================================== */

class BlueRoseSoundEngine {
    constructor() {
        this.isPlayingBGM = false;
    }

    startBGM() {
        // Disabled completely: No background music plays
        this.isPlayingBGM = false;
    }

    stopBGM() {
        this.isPlayingBGM = false;
    }

    // Optional tiny soft tactile pop for buttons (if Web Audio available), never loop
    playPop() {
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return;
            const ctx = new AudioCtx();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(480, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(120, ctx.currentTime + 0.08);
            gain.gain.setValueAtTime(0.08, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.08);
        } catch (e) {
            // Silently ignore
        }
    }
}

window.soundEngine = new BlueRoseSoundEngine();
