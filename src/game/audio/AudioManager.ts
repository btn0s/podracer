/**
 * AudioManager - Web Audio API based audio system for podracer
 *
 * Handles:
 * - Audio context initialization on user interaction (autoplay policy)
 * - Playing/stopping sounds with per-sound volume/pitch control
 * - Multiple simultaneous sounds
 * - Designed for engine audio crossfading (tasks 9-10)
 */

export interface SoundOptions {
  volume?: number; // 0-1, default 1
  pitch?: number; // playback rate, 1 = normal, 2 = octave up, 0.5 = octave down
  loop?: boolean; // default false
}

export interface ActiveSound {
  id: string;
  source: AudioBufferSourceNode;
  gainNode: GainNode;
  buffer: AudioBuffer;
  isPlaying: boolean;
  loop: boolean;
}

type AudioManagerState = "suspended" | "running" | "closed";

class AudioManager {
  private context: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private sounds: Map<string, ActiveSound> = new Map();
  private bufferCache: Map<string, AudioBuffer> = new Map();
  private state: AudioManagerState = "suspended";
  private initPromise: Promise<void> | null = null;
  private userInteractionBound = false;

  /**
   * Get current audio context state
   */
  getState(): AudioManagerState {
    return this.state;
  }

  /**
   * Check if audio is ready to play
   */
  isReady(): boolean {
    return this.state === "running" && this.context !== null;
  }

  /**
   * Initialize audio context on user interaction
   * Call this early - it will wait for user interaction if needed
   */
  async init(): Promise<void> {
    if (this.initPromise) return this.initPromise;

    this.initPromise = this._doInit();
    return this.initPromise;
  }

  private async _doInit(): Promise<void> {
    // Create context if not exists
    if (!this.context) {
      this.context = new AudioContext();
      this.masterGain = this.context.createGain();
      this.masterGain.connect(this.context.destination);
    }

    // If context is suspended, we need user interaction
    if (this.context.state === "suspended") {
      await this._waitForUserInteraction();
    }

    this.state = "running";
  }

  private _waitForUserInteraction(): Promise<void> {
    return new Promise((resolve) => {
      if (this.context?.state === "running") {
        resolve();
        return;
      }

      const resumeAudio = async () => {
        if (this.context && this.context.state === "suspended") {
          try {
            await this.context.resume();
            this.state = "running";
          } catch (e) {
            console.warn("Failed to resume audio context:", e);
          }
        }

        // Clean up listeners
        document.removeEventListener("click", resumeAudio);
        document.removeEventListener("keydown", resumeAudio);
        document.removeEventListener("touchstart", resumeAudio);
        this.userInteractionBound = false;

        resolve();
      };

      if (!this.userInteractionBound) {
        document.addEventListener("click", resumeAudio, { once: true });
        document.addEventListener("keydown", resumeAudio, { once: true });
        document.addEventListener("touchstart", resumeAudio, { once: true });
        this.userInteractionBound = true;
      }
    });
  }

  /**
   * Load an audio file and cache the buffer
   */
  async loadSound(url: string): Promise<AudioBuffer> {
    // Check cache first
    const cached = this.bufferCache.get(url);
    if (cached) return cached;

    // Ensure context exists
    if (!this.context) {
      await this.init();
    }

    const response = await fetch(url);
    const arrayBuffer = await response.arrayBuffer();
    const audioBuffer = await this.context!.decodeAudioData(arrayBuffer);

    this.bufferCache.set(url, audioBuffer);
    return audioBuffer;
  }

  /**
   * Play a sound with options
   * Returns a unique ID for controlling this sound instance
   */
  async play(
    url: string,
    options: SoundOptions = {}
  ): Promise<string | null> {
    if (!this.isReady()) {
      await this.init();
    }

    if (!this.context || !this.masterGain) {
      console.warn("AudioManager: Context not ready");
      return null;
    }

    const { volume = 1, pitch = 1, loop = false } = options;

    // Load or get cached buffer
    let buffer: AudioBuffer;
    try {
      buffer = await this.loadSound(url);
    } catch (e) {
      console.error(`AudioManager: Failed to load sound ${url}:`, e);
      return null;
    }

    // Create nodes
    const source = this.context.createBufferSource();
    const gainNode = this.context.createGain();

    source.buffer = buffer;
    source.loop = loop;
    source.playbackRate.value = pitch;
    gainNode.gain.value = volume;

    // Connect: source -> gain -> master -> destination
    source.connect(gainNode);
    gainNode.connect(this.masterGain);

    // Generate unique ID
    const id = `${url}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

    const activeSound: ActiveSound = {
      id,
      source,
      gainNode,
      buffer,
      isPlaying: true,
      loop,
    };

    this.sounds.set(id, activeSound);

    // Clean up when sound ends (for non-looping sounds)
    source.onended = () => {
      activeSound.isPlaying = false;
      if (!loop) {
        this.sounds.delete(id);
      }
    };

    source.start();

    return id;
  }

  /**
   * Stop a specific sound by ID
   */
  stop(id: string): void {
    const sound = this.sounds.get(id);
    if (sound && sound.isPlaying) {
      try {
        sound.source.stop();
      } catch {
        // Already stopped
      }
      sound.isPlaying = false;
      this.sounds.delete(id);
    }
  }

  /**
   * Stop all sounds
   */
  stopAll(): void {
    for (const [id] of this.sounds) {
      this.stop(id);
    }
  }

  /**
   * Set volume for a specific sound (0-1)
   */
  setVolume(id: string, volume: number): void {
    const sound = this.sounds.get(id);
    if (sound && sound.isPlaying) {
      sound.gainNode.gain.setValueAtTime(
        Math.max(0, Math.min(1, volume)),
        this.context!.currentTime
      );
    }
  }

  /**
   * Smoothly transition volume over time
   */
  fadeVolume(id: string, targetVolume: number, duration: number): void {
    const sound = this.sounds.get(id);
    if (sound && sound.isPlaying && this.context) {
      sound.gainNode.gain.linearRampToValueAtTime(
        Math.max(0, Math.min(1, targetVolume)),
        this.context.currentTime + duration
      );
    }
  }

  /**
   * Set pitch/playback rate for a specific sound
   */
  setPitch(id: string, pitch: number): void {
    const sound = this.sounds.get(id);
    if (sound && sound.isPlaying) {
      sound.source.playbackRate.setValueAtTime(
        Math.max(0.1, pitch),
        this.context!.currentTime
      );
    }
  }

  /**
   * Smoothly transition pitch over time
   */
  fadePitch(id: string, targetPitch: number, duration: number): void {
    const sound = this.sounds.get(id);
    if (sound && sound.isPlaying && this.context) {
      sound.source.playbackRate.linearRampToValueAtTime(
        Math.max(0.1, targetPitch),
        this.context.currentTime + duration
      );
    }
  }

  /**
   * Set master volume (0-1)
   */
  setMasterVolume(volume: number): void {
    if (this.masterGain && this.context) {
      this.masterGain.gain.setValueAtTime(
        Math.max(0, Math.min(1, volume)),
        this.context.currentTime
      );
    }
  }

  /**
   * Get the raw AudioContext for advanced usage
   */
  getContext(): AudioContext | null {
    return this.context;
  }

  /**
   * Get master gain node for advanced routing
   */
  getMasterGain(): GainNode | null {
    return this.masterGain;
  }

  /**
   * Check if a sound is currently playing
   */
  isPlaying(id: string): boolean {
    const sound = this.sounds.get(id);
    return sound?.isPlaying ?? false;
  }

  /**
   * Get all active sound IDs
   */
  getActiveSounds(): string[] {
    return Array.from(this.sounds.keys());
  }

  /**
   * Cleanup - call when unmounting
   */
  async dispose(): Promise<void> {
    this.stopAll();
    this.bufferCache.clear();

    if (this.context) {
      await this.context.close();
      this.context = null;
      this.masterGain = null;
    }

    this.state = "closed";
    this.initPromise = null;
  }
}

// Singleton instance
export const audioManager = new AudioManager();

export default AudioManager;
