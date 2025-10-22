import { useRef, useCallback } from 'react';

export interface Animation {
  type: 'sparkle' | 'text';
  x: number;
  y: number;
  size?: number;
  text?: string;
  life: number;
  maxLife: number;
}

export function useCanvasAnimation() {
  const frameCountRef = useRef(0);
  const animationsRef = useRef<Animation[]>([]);
  const animationFrameRef = useRef<number>();

  const addSparkles = useCallback((x: number, y: number, count: number) => {
    for (let i = 0; i < count; i++) {
      animationsRef.current.push({
        type: 'sparkle',
        x: x + (Math.random() - 0.5) * 100,
        y: y + (Math.random() - 0.5) * 100,
        size: 2 + Math.random() * 3,
        life: 30 + Math.random() * 30,
        maxLife: 60
      });
    }
  }, []);

  const addFloatingText = useCallback((text: string, x: number, y: number) => {
    animationsRef.current.push({
      type: 'text',
      x,
      y,
      text,
      life: 90,
      maxLife: 90
    });
  }, []);

  const drawAnimations = useCallback((ctx: CanvasRenderingContext2D) => {
    const frameCount = frameCountRef.current;
    
    animationsRef.current.forEach((anim, index) => {
      if (anim.life > 0) {
        ctx.globalAlpha = anim.life / anim.maxLife;
        
        if (anim.type === 'sparkle' && anim.size) {
          const sparkleTime = frameCount * 0.2;
          ctx.fillStyle = '#FFD700';
          
          for (let i = 0; i < 4; i++) {
            const angle = (i / 4) * Math.PI * 2 + sparkleTime;
            const length = anim.size + Math.sin(sparkleTime * 3 + i) * anim.size * 0.5;
            ctx.fillRect(
              anim.x + Math.cos(angle) * length - 1,
              anim.y + Math.sin(angle) * length - 1,
              2, 2
            );
          }
        } else if (anim.type === 'text' && anim.text) {
          ctx.fillStyle = '#FFD700';
          ctx.font = 'bold 16px Arial';
          ctx.textAlign = 'center';
          ctx.fillText(anim.text, anim.x, anim.y);
        }
        
        anim.life--;
        ctx.globalAlpha = 1;
      } else {
        animationsRef.current.splice(index, 1);
      }
    });
  }, []);

  const incrementFrame = useCallback(() => {
    frameCountRef.current++;
  }, []);

  const startAnimationLoop = useCallback((callback: (frameCount: number) => void) => {
    const loop = () => {
      incrementFrame();
      callback(frameCountRef.current);
      animationFrameRef.current = requestAnimationFrame(loop);
    };
    loop();
  }, [incrementFrame]);

  const stopAnimationLoop = useCallback(() => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
  }, []);

  return {
    frameCount: frameCountRef.current,
    addSparkles,
    addFloatingText,
    drawAnimations,
    startAnimationLoop,
    stopAnimationLoop,
    incrementFrame
  };
}