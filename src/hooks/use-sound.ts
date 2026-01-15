import { useCallback } from 'react';

export function useSound(soundPath: string) {
  const play = useCallback(() => {
    const audio = new Audio(soundPath);
    audio.play().catch(() => {
      // Ignore errors if audio can't play (e.g., no user interaction)
    });
  }, [soundPath]);

  return play;
}