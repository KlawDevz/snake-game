class GameAudio {
    constructor() {
        this.audioContext = null;
        this.sounds = new Map();
        this.muted = localStorage.getItem('snakeMuted') === 'true';
        
        this.init();
    }
    
    init() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            this.createSounds();
        } catch (error) {
            console.warn('Audio not supported:', error);
        }
    }
    
    createSounds() {
        // Eat sound - short beep
        this.sounds.set('eat', this.createBeep(440, 0.1, 0.3));
        
        // Game over sound - lower beep
        this.sounds.set('gameOver', this.createBeep(220, 0.5, 0.5));
        
        // Move sound - very short click
        this.sounds.set('move', this.createBeep(330, 0.05, 0.2));
        
        // Level up sound - ascending tone
        this.sounds.set('levelUp', this.createSweep(440, 880, 0.3, 0.4));
    }
    
    createBeep(frequency, duration, volume = 0.5) {
        return () => {
            if (this.muted || !this.audioContext) return;
            
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            oscillator.frequency.value = frequency;
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(volume, this.audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + duration);
            
            oscillator.start(this.audioContext.currentTime);
            oscillator.stop(this.audioContext.currentTime + duration);
        };
    }
    
    createSweep(startFreq, endFreq, duration, volume = 0.5) {
        return () => {
            if (this.muted || !this.audioContext) return;
            
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            oscillator.frequency.setValueAtTime(startFreq, this.audioContext.currentTime);
            oscillator.frequency.linearRampToValueAtTime(endFreq, this.audioContext.currentTime + duration);
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(volume, this.audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + duration);
            
            oscillator.start(this.audioContext.currentTime);
            oscillator.stop(this.audioContext.currentTime + duration);
        };
    }
    
    play(soundName) {
        if (this.sounds.has(soundName)) {
            this.sounds.get(soundName)();
        }
    }
    
    toggleMute() {
        this.muted = !this.muted;
        localStorage.setItem('snakeMuted', this.muted);
        return this.muted;
    }
    
    isMuted() {
        return this.muted;
    }
}

// Export singleton instance
window.gameAudio = new GameAudio();