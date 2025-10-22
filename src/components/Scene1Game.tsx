import { useEffect, useRef, useState, useCallback } from 'react';

interface InteractiveElement {
  x: number;
  y: number;
  width: number;
  height: number;
  type: string;
  action: () => void;
}

interface Animation {
  type: string;
  x: number;
  y: number;
  size?: number;
  text?: string;
  life: number;
  maxLife: number;
}

export default function Scene1Game() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [points, setPoints] = useState(0);
  const [dialogueVisible, setDialogueVisible] = useState(false);
  const [dialogueText, setDialogueText] = useState('');
  const [speakerName, setSpeakerName] = useState('');
  const [showChoices, setShowChoices] = useState(false);
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const [bgmEnabled, setBgmEnabled] = useState(true);
  
  const bgmRef = useRef<HTMLAudioElement>(null);
  const clickSoundRef = useRef<HTMLAudioElement>(null);
  const radioSoundRef = useRef<HTMLAudioElement>(null);
  const successSoundRef = useRef<HTMLAudioElement>(null);
  const dialogueSoundRef = useRef<HTMLAudioElement>(null);
  
  const interactiveElementsRef = useRef<InteractiveElement[]>([]);
  const animationsRef = useRef<Animation[]>([]);
  const frameCountRef = useRef(0);
  const isRadioActiveRef = useRef(false);

  const playSound = useCallback((soundRef: React.RefObject<HTMLAudioElement>) => {
    try {
      if (sfxEnabled && soundRef.current) {
        soundRef.current.currentTime = 0;
        soundRef.current.play().catch(() => {});
      }
    } catch {
      // Silent error handling
    }
  }, [sfxEnabled]);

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

  const showFloatingText = useCallback((text: string, x: number, y: number) => {
    animationsRef.current.push({
      type: 'text',
      x: x,
      y: y,
      text: text,
      life: 90,
      maxLife: 90
    });
  }, []);

  const startRadioDialogue = useCallback(() => {
    playSound(dialogueSoundRef);
    setSpeakerName('📻 RADIO');
    setDialogueText('"...memberitakan akan ada <strong>gerhana matahari total</strong> pada 8 April 2024. Masyarakat dihimbau untuk melaksanakan <strong>salat kusuf</strong>..."');
    setDialogueVisible(true);
    setShowChoices(false);
    setTimeout(() => startAyahDialogue(), 3500);
  }, [playSound]);

  const startAyahDialogue = useCallback(() => {
    playSound(dialogueSoundRef);
    setSpeakerName('👨 AYAH');
    setDialogueText('Nak, dengar ini! Radio memberitakan akan ada <strong>gerhana matahari total</strong> hari ini. Ayo kita ke masjid untuk <strong>salat kusuf</strong>.');
    setDialogueVisible(true);
    setShowChoices(true);
  }, [playSound]);

  const toggleSFX = useCallback(() => {
    setSfxEnabled(prev => !prev);
  }, []);

  const toggleBGM = useCallback(() => {
    setBgmEnabled(prev => {
      const newState = !prev;
      try {
        if (bgmRef.current) {
          if (newState) {
            bgmRef.current.play().catch(() => {});
          } else {
            bgmRef.current.pause();
          }
        }
      } catch {
        // Silent error handling
      }
      return newState;
    });
  }, []);

  const activateRadio = useCallback(() => {
    isRadioActiveRef.current = true;
    playSound(radioSoundRef);
    
    for (let i = 0; i < 8; i++) {
      animationsRef.current.push({
        type: 'sparkle',
        x: 540 + Math.cos(i * 0.78) * 30,
        y: 325 + Math.sin(i * 0.78) * 30,
        size: 3,
        life: 60,
        maxLife: 60
      });
    }
    
    setTimeout(() => startRadioDialogue(), 1000);
  }, [startRadioDialogue, playSound]);

  const chooseOption = useCallback((option: number) => {
    playSound(successSoundRef);
    
    if (option === 1) {
      setPoints(prev => prev + 15);
      showFloatingText("+15 Poin Pengetahuan", 400, 300);
      addSparkles(400, 300, 10);
    } else {
      setPoints(prev => prev + 10);
      showFloatingText("+10 Poin Semangat", 400, 300);
      addSparkles(400, 300, 8);
    }
    
    setDialogueVisible(false);
    setTimeout(() => {
      // Scene completion notification
      const message = "Scene 1 Selesai! Lanjut ke Scene 2: Belajar Salat Kusuf";
      alert(`🎉 ${message}`);
    }, 2000);
  }, [showFloatingText, addSparkles, playSound]);

  const drawScene = useCallback((ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
    try {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Room
      const wallGradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      wallGradient.addColorStop(0, '#F8F0E3');
      wallGradient.addColorStop(1, '#E8D8C8');
      ctx.fillStyle = wallGradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Floor
      ctx.fillStyle = '#8B4513';
      ctx.fillRect(0, 350, canvas.width, 150);
      
      const timeOffset = frameCountRef.current * 0.5;
      for (let i = 0; i < canvas.width; i += 40) {
        const brightness = 0.8 + Math.sin(timeOffset + i * 0.1) * 0.2;
        ctx.fillStyle = `rgb(${139 * brightness}, ${69 * brightness}, ${19 * brightness})`;
        ctx.fillRect(i, 350, 20, 150);
      }

      // Sofa
      const sofaX = 100, sofaY = 280;
      ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
      ctx.fillRect(sofaX + 10, sofaY + 10, 200, 80);
      
      const sofaGradient = ctx.createLinearGradient(sofaX, sofaY, sofaX, sofaY + 80);
      sofaGradient.addColorStop(0, '#2E8B57');
      sofaGradient.addColorStop(1, '#1E6B47');
      ctx.fillStyle = sofaGradient;
      ctx.fillRect(sofaX, sofaY, 200, 80);
      ctx.fillRect(sofaX - 20, sofaY - 50, 240, 50);
      
      const cushionBounce = Math.sin(frameCountRef.current * 0.1) * 2;
      ctx.fillStyle = '#228B22';
      ctx.fillRect(sofaX + 20, sofaY + 10 - cushionBounce, 50, 30);
      ctx.fillRect(sofaX + 90, sofaY + 10 + cushionBounce, 50, 30);
      ctx.fillRect(sofaX + 160, sofaY + 10 - cushionBounce, 50, 30);

      // Radio
      const radioX = 500, radioY = 300;
      const radioTime = frameCountRef.current * 0.1;
      
      if (isRadioActiveRef.current) {
        const glowSize = Math.sin(radioTime * 3) * 5;
        ctx.shadowColor = '#FFD700';
        ctx.shadowBlur = 15 + glowSize;
      }
      
      const radioGradient = ctx.createLinearGradient(radioX, radioY, radioX, radioY + 50);
      radioGradient.addColorStop(0, '#654321');
      radioGradient.addColorStop(1, '#543210');
      ctx.fillStyle = radioGradient;
      ctx.fillRect(radioX, radioY, 80, 50);
      ctx.shadowBlur = 0;
      
      ctx.fillStyle = '#222';
      ctx.fillRect(radioX + 15, radioY + 10, 50, 20);
      
      ctx.fillStyle = '#00FF00';
      for (let i = 0; i < 6; i++) {
        const height = 8 + Math.sin(radioTime * 4 + i * 0.8) * 6;
        ctx.fillRect(radioX + 20 + i * 8, radioY + 35 - height, 5, height);
      }
      
      // Radio knobs
      ctx.fillStyle = '#D4AF37';
      ctx.save();
      ctx.translate(radioX + 20, radioY + 40);
      ctx.rotate(Math.sin(radioTime) * 0.1);
      ctx.beginPath();
      ctx.arc(0, 0, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      
      ctx.save();
      ctx.translate(radioX + 60, radioY + 40);
      ctx.rotate(Math.cos(radioTime) * 0.1);
      ctx.beginPath();
      ctx.arc(0, 0, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      
      if (isRadioActiveRef.current) {
        // Sound waves
        ctx.lineWidth = 2;
        for (let i = 0; i < 3; i++) {
          const radius = 30 + i * 15 + Math.sin(radioTime * 2 + i) * 5;
          const alpha = 0.6 - i * 0.2;
          ctx.strokeStyle = `rgba(255, 215, 0, ${alpha})`;
          ctx.beginPath();
          ctx.arc(radioX + 40, radioY, radius, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // Window
      const windowX = 600, windowY = 100;
      const skyTime = frameCountRef.current * 0.02;
      const skyBlue = 135 + Math.sin(skyTime) * 20;
      ctx.fillStyle = `rgb(135, ${skyBlue}, 235)`;
      ctx.fillRect(windowX, windowY, 150, 120);
      
      ctx.fillStyle = '#8B4513';
      ctx.fillRect(windowX, windowY, 150, 10);
      ctx.fillRect(windowX, windowY, 10, 120);
      ctx.fillRect(windowX + 140, windowY, 10, 120);
      ctx.fillRect(windowX, windowY + 110, 150, 10);
      ctx.fillRect(windowX + 70, windowY, 5, 120);
      ctx.fillRect(windowX, windowY + 55, 150, 5);
      
      // Sun
      const sunTime = frameCountRef.current * 0.05;
      const sunX = windowX + 75, sunY = windowY + 60;
      
      ctx.strokeStyle = 'rgba(255, 215, 0, 0.4)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2 + sunTime;
        const rayLength = 15 + Math.sin(sunTime * 3 + i) * 5;
        ctx.beginPath();
        ctx.moveTo(sunX, sunY);
        ctx.lineTo(
          sunX + Math.cos(angle) * (20 + rayLength),
          sunY + Math.sin(angle) * (20 + rayLength)
        );
        ctx.stroke();
      }
      
      const sunGradient = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, 20);
      sunGradient.addColorStop(0, '#FFFF00');
      sunGradient.addColorStop(1, '#FFA500');
      ctx.fillStyle = sunGradient;
      ctx.beginPath();
      ctx.arc(sunX, sunY, 20, 0, Math.PI * 2);
      ctx.fill();

      // Bookshelf
      ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
      ctx.fillRect(55, 105, 100, 200);
      ctx.fillStyle = '#A0522D';
      ctx.fillRect(50, 100, 100, 200);
      
      for (let i = 0; i < 4; i++) {
        ctx.fillRect(50, 100 + i * 50, 100, 5);
      }
      
      const bookTime = frameCountRef.current * 0.03;
      const bookColors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD'];
      
      for (let i = 0; i < 5; i++) {
        for (let j = 0; j < 3; j++) {
          const bookOffset = Math.sin(bookTime + i + j) * 2;
          ctx.fillStyle = bookColors[(i + j + Math.floor(bookTime)) % bookColors.length];
          ctx.fillRect(60 + j * 30, 105 + i * 50 - bookOffset, 20, 35);
          
          ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
          ctx.fillRect(60 + j * 30, 105 + i * 50 - bookOffset, 20, 5);
        }
      }

      // Characters
      const ayahX = 180, ayahY = 250;
      const breath = Math.sin(frameCountRef.current * 0.1) * 1;
      
      ctx.fillStyle = '#FFDBAC';
      ctx.beginPath();
      ctx.arc(ayahX, ayahY + breath, 20, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.fillStyle = '#1E3A8A';
      ctx.fillRect(ayahX - 15, ayahY + 15 + breath, 30, 40);
      
      ctx.fillStyle = '#000';
      ctx.fillRect(ayahX - 12, ayahY - 25 + breath, 24, 10);
      
      const armMove = Math.sin(frameCountRef.current * 0.05) * 2;
      ctx.fillStyle = '#1E3A8A';
      ctx.fillRect(ayahX - 25, ayahY + 20 + breath + armMove, 10, 25);
      ctx.fillRect(ayahX + 15, ayahY + 20 + breath - armMove, 10, 25);
      
      ctx.fillStyle = '#000';
      ctx.fillRect(ayahX - 5, ayahY - 5 + breath, 3, 2);
      ctx.fillRect(ayahX + 2, ayahY - 5 + breath, 3, 2);
      ctx.fillRect(ayahX - 3, ayahY + 3 + breath, 6, 2);

      const playerX = 400, playerY = 300;
      const playerTime = frameCountRef.current * 0.08;
      const headBob = Math.sin(playerTime) * 3;
      
      ctx.fillStyle = '#FFDBAC';
      ctx.beginPath();
      ctx.arc(playerX, playerY + headBob, 20, 0, Math.PI * 2);
      ctx.fill();
      
      const bodySway = Math.sin(playerTime + 1) * 2;
      ctx.fillStyle = '#1E3A8A';
      ctx.fillRect(playerX - 15 + bodySway, playerY + 15 + headBob, 30, 60);
      
      const legMove = Math.sin(playerTime * 2) * 5;
      ctx.fillRect(playerX - 10 + bodySway, playerY + 75 + headBob, 10, 30 + legMove);
      ctx.fillRect(playerX + bodySway, playerY + 75 + headBob, 10, 30 - legMove);
      
      const leftArm = Math.sin(playerTime * 2) * 8;
      const rightArm = Math.sin(playerTime * 2 + Math.PI) * 8;
      ctx.fillRect(playerX - 25 + bodySway, playerY + 25 + headBob + leftArm, 10, 25);
      ctx.fillRect(playerX + 15 + bodySway, playerY + 25 + headBob + rightArm, 10, 25);
      
      if (Math.sin(playerTime * 0.5) > 0) {
        ctx.fillStyle = '#000';
        ctx.fillRect(playerX - 5, playerY - 5 + headBob, 3, 2);
        ctx.fillRect(playerX + 2, playerY - 5 + headBob, 3, 2);
      }
      ctx.fillStyle = '#000';
      ctx.fillRect(playerX - 3, playerY + 3 + headBob, 6, 2);

      // Interactive highlights
      const pulseTime = frameCountRef.current * 0.1;
      const pulse = Math.sin(pulseTime) * 2 + 3;
      
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      
      interactiveElementsRef.current.forEach(element => {
        ctx.strokeStyle = `rgba(255, 215, 0, ${0.5 + Math.sin(pulseTime) * 0.3})`;
        ctx.strokeRect(
          element.x - pulse, 
          element.y - pulse, 
          element.width + pulse * 2, 
          element.height + pulse * 2
        );
      });
      
      ctx.setLineDash([]);

      // Animations
      animationsRef.current.forEach((anim, index) => {
        if (anim.life > 0) {
          ctx.globalAlpha = anim.life / anim.maxLife;
          
          if (anim.type === 'sparkle' && anim.size) {
            const sparkleTime = frameCountRef.current * 0.2;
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
    } catch (error) {
      // Error handling for drawing operations
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    interactiveElementsRef.current = [
      { x: 100, y: 280, width: 200, height: 80, type: 'sofa', action: startAyahDialogue },
      { x: 500, y: 300, width: 80, height: 50, type: 'radio', action: activateRadio }
    ];

    const handleClick = (e: MouseEvent) => {
      try {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        playSound(clickSoundRef);
        
        interactiveElementsRef.current.forEach(el => {
          if (x >= el.x && x <= el.x + el.width && y >= el.y && y <= el.y + el.height) {
            el.action();
          }
        });
      } catch (error) {
        // Error handling for click events
        console.error('Click handler error:', error);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      try {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        let isOverInteractive = false;
        for (const element of interactiveElementsRef.current) {
          if (x >= element.x && x <= element.x + element.width &&
              y >= element.y && y <= element.y + element.height) {
            isOverInteractive = true;
            break;
          }
        }
        
        canvas.style.cursor = isOverInteractive ? 'pointer' : 'default';
      } catch (error) {
        // Error handling for mouse move events
        console.error('Mouse move handler error:', error);
      }
    };

    let animationId: number;
    const animate = () => {
      try {
        frameCountRef.current++;
        drawScene(ctx, canvas);
        animationId = requestAnimationFrame(animate);
      } catch (error) {
        // Error handling for animation
      }
    };
    animationId = requestAnimationFrame(animate);

    canvas.addEventListener('click', handleClick);
    canvas.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      try {
        cancelAnimationFrame(animationId);
        canvas.removeEventListener('click', handleClick);
        canvas.removeEventListener('mousemove', handleMouseMove);
      } catch (error) {
        // Error handling for cleanup
      }
    };
  }, [startRadioDialogue, startAyahDialogue, activateRadio, playSound, drawScene]);

  useEffect(() => {
    try {
      if (bgmEnabled && bgmRef.current) {
        bgmRef.current.volume = 0.3;
        bgmRef.current.play().catch(() => {});
      }
    } catch {
      // Silent error handling
    }
  }, [bgmEnabled]);

  return (
    <div className="relative inline-block border-4 border-[#2E8B57] rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(46,139,87,0.6)] bg-black">
      <canvas ref={canvasRef} width={800} height={500} className="block transition-all duration-300" />
      
      <div className="absolute top-4 right-4 bg-black/80 text-[#FFD700] px-4 py-2 rounded-full text-base font-bold border-2 border-[#FFD700]">
        🌟 Poin: {points}
      </div>
      
      <div className="absolute top-4 left-4 flex gap-2">
        <button 
          onClick={toggleSFX}
          className="bg-black/70 text-white border border-[#2E8B57] px-3 py-1 rounded cursor-pointer hover:bg-black/90 transition-all"
        >
          {sfxEnabled ? '🔊 SFX' : '🔇 SFX'}
        </button>
        <button 
          onClick={toggleBGM}
          className="bg-black/70 text-white border border-[#2E8B57] px-3 py-1 rounded cursor-pointer hover:bg-black/90 transition-all"
        >
          {bgmEnabled ? '🎵 BGM' : '🔇 BGM'}
        </button>
      </div>

      {dialogueVisible && (
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/95 to-black/85 text-white p-5 border-t-4 border-[#2E8B57] animate-in fade-in duration-500 backdrop-blur-sm">
          <div className="mb-3 font-bold text-[#FFD700] text-lg">{speakerName}</div>
          <div className="mb-4 text-base leading-relaxed" dangerouslySetInnerHTML={{ __html: dialogueText }} />
          {showChoices && (
            <div className="flex gap-3 flex-wrap">
              <button 
                onClick={() => chooseOption(1)} 
                className="bg-gradient-to-br from-[#2E8B57] to-[#3da56d] hover:from-[#3da56d] hover:to-[#4ec97c] text-white px-5 py-3 rounded-lg text-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FFD700] border-2 border-transparent hover:shadow-[0_5px_15px_rgba(255,215,0,0.3)] animate-pulse"
              >
                "Ayah, apa itu salat kusuf? Aku ingin belajar!"<br />
                <small className="text-[#FFD700]">+15 Poin Pengetahuan</small>
              </button>
              <button 
                onClick={() => chooseOption(2)} 
                className="bg-gradient-to-br from-[#2E8B57] to-[#3da56d] hover:from-[#3da56d] hover:to-[#4ec97c] text-white px-5 py-3 rounded-lg text-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FFD700] border-2 border-transparent hover:shadow-[0_5px_15px_rgba(255,215,0,0.3)] animate-pulse"
              >
                "Wah menarik! Ayo langsung siapkan perlengkapan!"<br />
                <small className="text-[#FFD700]">+10 Poin Semangat</small>
              </button>
            </div>
          )}
        </div>
      )}
      
      <audio ref={bgmRef} loop>
        <source src="https://assets.mixkit.co/music/preview/mixkit-driving-ambition-32.mp3" type="audio/mpeg" />
      </audio>
      <audio ref={clickSoundRef}>
        <source src="https://assets.mixkit.co/sfx/preview/mixkit-select-click-1109.mp3" type="audio/mpeg" />
      </audio>
      <audio ref={radioSoundRef}>
        <source src="https://assets.mixkit.co/sfx/preview/mixkit-old-radio-tuning-485.mp3" type="audio/mpeg" />
      </audio>
      <audio ref={successSoundRef}>
        <source src="https://assets.mixkit.co/sfx/preview/mixkit-winning-chimes-2015.mp3" type="audio/mpeg" />
      </audio>
      <audio ref={dialogueSoundRef}>
        <source src="https://assets.mixkit.co/sfx/preview/mixkit-typewriter-soft-click-1125.mp3" type="audio/mpeg" />
      </audio>
    </div>
  );
}