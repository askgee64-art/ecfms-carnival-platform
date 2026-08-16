"use client";
/**
 * Web Audio API Synthesizer for Authentic Igbo Cultural Sounds
 * - Ogene Metallic Gong Sound
 * - Ekwe Slit Wood Drum
 * - Atmospheric Flute Note (Oja)
 * - Ambient Rhythm Loop
 */

class IgboAudioEngine {
  private ctx: AudioContext | null = null;
  private isPlayingLoop = false;
  private loopTimer: number | null = null;

  private initCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Plays a metallic Ogene Bell sound
  public playOgene(freq = 780, duration = 1.2) {
    this.initCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    
    // Fundamental oscillator (metallic bell tone)
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, now);
    osc1.frequency.exponentialRampToValueAtTime(freq * 0.95, now + duration);

    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 1.51, now); // Inharmonic partial for bell sound

    gain.gain.setValueAtTime(0.6, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(this.ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration);
    osc2.stop(now + duration);
  }

  // Plays an Ekwe Wood Slit Drum sound
  public playEkwe(freq = 220) {
    this.initCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.5, now + 0.15);

    gain.gain.setValueAtTime(0.8, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.2);
  }

  // Plays an Oja High Pitch Flute Praise Call
  public playOjaCall() {
    this.initCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const notes = [1046.5, 1174.66, 1318.51, 1567.98, 1318.51, 1567.98]; // C6, D6, E6, G6...
    
    notes.forEach((freq, idx) => {
      const startTime = now + idx * 0.12;
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);
      
      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.25, startTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.14);

      osc.connect(gain);
      gain.connect(this.ctx!.destination);

      osc.start(startTime);
      osc.stop(startTime + 0.15);
    });
  }

  // Toggles continuous ambient Ogene & Ekwe rhythm beat
  public toggleAmbientBeat(onStateChanged?: (playing: boolean) => void) {
    if (this.isPlayingLoop) {
      this.stopAmbientBeat();
      if (onStateChanged) onStateChanged(false);
      return false;
    } else {
      this.initCtx();
      this.isPlayingLoop = true;
      let step = 0;
      
      const rhythmPattern = [
        { type: 'ogene', pitch: 780 },
        { type: 'ekwe', pitch: 240 },
        { type: 'ogene', pitch: 880 },
        { type: 'ekwe', pitch: 200 },
        { type: 'ogene', pitch: 780 },
        { type: 'ekwe', pitch: 300 },
        { type: 'oja', pitch: 0 },
        { type: 'ogene', pitch: 920 },
      ];

      const tick = () => {
        if (!this.isPlayingLoop) return;
        const note = rhythmPattern[step % rhythmPattern.length];
        if (note.type === 'ogene') this.playOgene(note.pitch, 0.4);
        if (note.type === 'ekwe') this.playEkwe(note.pitch);
        if (note.type === 'oja' && step % 16 === 6) this.playOjaCall();

        step++;
        this.loopTimer = window.setTimeout(tick, 350); // ~170 BPM traditional pace
      };

      tick();
      if (onStateChanged) onStateChanged(true);
      return true;
    }
  }

  public stopAmbientBeat() {
    this.isPlayingLoop = false;
    if (this.loopTimer) {
      clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
  }

  public isAmbientPlaying() {
    return this.isPlayingLoop;
  }
}

export const igboAudio = new IgboAudioEngine();
