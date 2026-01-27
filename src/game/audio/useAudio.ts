import { useCallback, useEffect, useRef, useState } from "react";
import { audioManager, SoundOptions } from "./AudioManager";

interface UseAudioReturn {
  isReady: boolean;
  play: (url: string, options?: SoundOptions) => Promise<string | null>;
  stop: (id: string) => void;
  stopAll: () => void;
  setVolume: (id: string, volume: number) => void;
  fadeVolume: (id: string, targetVolume: number, duration: number) => void;
  setPitch: (id: string, pitch: number) => void;
  fadePitch: (id: string, targetPitch: number, duration: number) => void;
  setMasterVolume: (volume: number) => void;
  isPlaying: (id: string) => boolean;
  preload: (url: string) => Promise<void>;
}

export function useAudio(): UseAudioReturn {
  const [isReady, setIsReady] = useState(audioManager.isReady());
  const initAttempted = useRef(false);

  useEffect(() => {
    if (initAttempted.current) return;
    initAttempted.current = true;

    audioManager.init().then(() => {
      setIsReady(true);
    });

    return () => {
      // Don't dispose on unmount - singleton should persist
    };
  }, []);

  const play = useCallback(
    async (url: string, options?: SoundOptions): Promise<string | null> => {
      return audioManager.play(url, options);
    },
    []
  );

  const stop = useCallback((id: string): void => {
    audioManager.stop(id);
  }, []);

  const stopAll = useCallback((): void => {
    audioManager.stopAll();
  }, []);

  const setVolume = useCallback((id: string, volume: number): void => {
    audioManager.setVolume(id, volume);
  }, []);

  const fadeVolume = useCallback(
    (id: string, targetVolume: number, duration: number): void => {
      audioManager.fadeVolume(id, targetVolume, duration);
    },
    []
  );

  const setPitch = useCallback((id: string, pitch: number): void => {
    audioManager.setPitch(id, pitch);
  }, []);

  const fadePitch = useCallback(
    (id: string, targetPitch: number, duration: number): void => {
      audioManager.fadePitch(id, targetPitch, duration);
    },
    []
  );

  const setMasterVolume = useCallback((volume: number): void => {
    audioManager.setMasterVolume(volume);
  }, []);

  const isPlaying = useCallback((id: string): boolean => {
    return audioManager.isPlaying(id);
  }, []);

  const preload = useCallback(async (url: string): Promise<void> => {
    await audioManager.loadSound(url);
  }, []);

  return {
    isReady,
    play,
    stop,
    stopAll,
    setVolume,
    fadeVolume,
    setPitch,
    fadePitch,
    setMasterVolume,
    isPlaying,
    preload,
  };
}

export { audioManager } from "./AudioManager";
export type { SoundOptions, ActiveSound } from "./AudioManager";
