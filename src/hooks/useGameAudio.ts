import { useRef, useCallback, useState } from 'react';

export interface GameAudio {
  bgm: HTMLAudioElement | null;
  clickSound: HTMLAudioElement | null;
  radioSound: HTMLAudioElement | null;
  successSound: HTMLAudioElement | null;
  dialogueSound: HTMLAudioElement | null;
}

export function useGameAudio() {
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const [bgmEnabled, setBgmEnabled] = useState(true);
  
  const audioRefs = useRef<GameAudio>({
    bgm: null,
    clickSound: null,
    radioSound: null,
    successSound: null,
    dialogueSound: null
  });

  const initAudio = useCallback(() => {
    audioRefs.current = {
      bgm: new Audio('https://assets.mixkit.co/music/preview/mixkit-driving-ambition-32.mp3'),
      clickSound: new Audio('https://assets.mixkit.co/sfx/preview/mixkit-select-click-1109.mp3'),
      radioSound: new Audio('https://assets.mixkit.co/sfx/preview/mixkit-old-radio-tuning-485.mp3'),
      successSound: new Audio('https://assets.mixkit.co/sfx/preview/mixkit-winning-chimes-2015.mp3'),
      dialogueSound: new Audio('https://assets.mixkit.co/sfx/preview/mixkit-typewriter-soft-click-1125.mp3')
    };

    if (audioRefs.current.bgm) {
      audioRefs.current.bgm.loop = true;
      audioRefs.current.bgm.volume = 0.3;
    }
  }, []);

  const playSound = useCallback((soundType: keyof GameAudio) => {
    if (!sfxEnabled || soundType === 'bgm') return;
    
    const audio = audioRefs.current[soundType];
    if (audio) {
      audio.currentTime = 0;
      audio.play().catch(e => console.log('Sound play error:', e));
    }
  }, [sfxEnabled]);

  const playBGM = useCallback(() => {
    if (bgmEnabled && audioRefs.current.bgm) {
      audioRefs.current.bgm.play().catch(e => console.log('BGM play error:', e));
    }
  }, [bgmEnabled]);

  const pauseBGM = useCallback(() => {
    if (audioRefs.current.bgm) {
      audioRefs.current.bgm.pause();
    }
  }, []);

  const toggleSFX = useCallback(() => {
    setSfxEnabled(prev => !prev);
  }, []);

  const toggleBGM = useCallback(() => {
    setBgmEnabled(prev => {
      const newValue = !prev;
      if (newValue) {
        playBGM();
      } else {
        pauseBGM();
      }
      return newValue;
    });
  }, [playBGM, pauseBGM]);

  return {
    sfxEnabled,
    bgmEnabled,
    initAudio,
    playSound,
    playBGM,
    pauseBGM,
    toggleSFX,
    toggleBGM
  };
}