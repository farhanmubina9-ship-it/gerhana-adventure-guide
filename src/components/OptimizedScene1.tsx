import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { useGameAudio } from '@/hooks/useGameAudio';
import { useCanvasAnimation } from '@/hooks/useCanvasAnimation';

interface InteractiveElement {
  x: number;
  y: number;
  width: number;
  height: number;
  type: string;
  action: () => void;
}

interface OptimizedScene1Props {
  onSceneComplete?: (points: number) => void;
}

export default function OptimizedScene1({ onSceneComplete }: OptimizedScene1Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const interactiveElementsRef = useRef<InteractiveElement[]>([]);
  
  const [points, setPoints] = useState(0);
  const [dialogueVisible, setDialogueVisible] = useState(false);
  const [speakerName, setSpeakerName] = useState('');
  const [dialogueText, setDialogueText] = useState('');
  const [showChoices, setShowChoices] = useState(false);
  const [isRadioActive, setIsRadioActive] = useState(false);
  const [currentStoryStep, setCurrentStoryStep] = useState(-1);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [storyCompleted, setStoryCompleted] = useState(false);
  const [hoveredElement, setHoveredElement] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showStartButton, setShowStartButton] = useState(true);
  const [showSceneTitle, setShowSceneTitle] = useState(false);

  // Custom hooks
  const { sfxEnabled, bgmEnabled, initAudio, playSound, playBGM, toggleSFX, toggleBGM } = useGameAudio();
  const { addSparkles, addFloatingText, drawAnimations, startAnimationLoop, stopAnimationLoop } = useCanvasAnimation();

  const drawScene = useCallback((ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, frameCount: number) => {
    // Detect current eclipse theme from document root
    const isLunar = document.documentElement.classList.contains('theme-lunar');
    // Camera parallax parameters (simulate over-the-shoulder feel)
    const cameraSwayX = Math.sin(frameCount * 0.02) * 6; // subtle left-right sway
    const cameraSwayY = Math.cos(frameCount * 0.015) * 4; // subtle up-down sway
    ctx.save();
    ctx.translate(cameraSwayX, cameraSwayY);
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw room background (walls + vignette)
    const wallGradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    if (isLunar) {
      wallGradient.addColorStop(0, '#1e2230');
      wallGradient.addColorStop(1, '#151927');
    } else {
      wallGradient.addColorStop(0, '#F3E9D8');
      wallGradient.addColorStop(1, '#E3D1BB');
    }
    ctx.fillStyle = wallGradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Wallpaper Pattern - Subtle decorative pattern
    const wallpaperTime = frameCount * 0.01;
    ctx.globalAlpha = isLunar ? 0.08 : 0.12;
    for (let y = 0; y < canvas.height - 150; y += 40) {
      for (let x = 0; x < canvas.width; x += 40) {
        const offsetY = Math.sin(wallpaperTime + x * 0.1) * 2;
        
        // Diamond pattern
        ctx.strokeStyle = isLunar ? '#4a5568' : '#D4C4B0';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x + 20, y + offsetY);
        ctx.lineTo(x + 30, y + 10 + offsetY);
        ctx.lineTo(x + 20, y + 20 + offsetY);
        ctx.lineTo(x + 10, y + 10 + offsetY);
        ctx.closePath();
        ctx.stroke();
        
        // Small dot in center
        ctx.fillStyle = isLunar ? '#6b7280' : '#C4B4A0';
        ctx.beginPath();
        ctx.arc(x + 20, y + 10 + offsetY, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;

    // Wall Decorations - Picture Frames
    const drawPictureFrame = (x: number, y: number, width: number, height: number, content: string) => {
      // Frame shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
      ctx.fillRect(x + 3, y + 3, width, height);
      
      // Frame border (wood)
      ctx.fillStyle = '#8B4513';
      ctx.fillRect(x, y, width, height);
      
      // Inner frame
      ctx.fillStyle = isLunar ? '#2d3748' : '#FFF8E7';
      ctx.fillRect(x + 8, y + 8, width - 16, height - 16);
      
      // Frame highlight
      ctx.strokeStyle = '#A0826D';
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 2, y + 2, width - 4, height - 4);
      
      // Content
      ctx.fillStyle = isLunar ? '#4a5568' : '#D4C4B0';
      ctx.font = 'bold 14px Arial';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(content, x + width / 2, y + height / 2);
    };

    // Wall Clock with animated hands (moved to left side, above sofa area)
    const clockX = 200;
    const clockY = 100;
    const clockRadius = 35;
    
    // Clock shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
    ctx.beginPath();
    ctx.arc(clockX + 2, clockY + 2, clockRadius, 0, Math.PI * 2);
    ctx.fill();
    
    // Clock outer frame (wood border)
    ctx.fillStyle = '#8B4513';
    ctx.beginPath();
    ctx.arc(clockX, clockY, clockRadius + 4, 0, Math.PI * 2);
    ctx.fill();
    
    // Clock face (white/cream background)
    ctx.fillStyle = isLunar ? '#e5e7eb' : '#FFFEF7';
    ctx.beginPath();
    ctx.arc(clockX, clockY, clockRadius, 0, Math.PI * 2);
    ctx.fill();
    
    // Clock border ring
    ctx.strokeStyle = '#A0826D';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(clockX, clockY, clockRadius - 2, 0, Math.PI * 2);
    ctx.stroke();
    
    // Clock numbers/markers
    ctx.fillStyle = '#333';
    ctx.font = 'bold 10px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    for (let i = 1; i <= 12; i++) {
      const angle = (i * 30 - 90) * Math.PI / 180;
      const numberRadius = clockRadius - 12;
      const numX = clockX + Math.cos(angle) * numberRadius;
      const numY = clockY + Math.sin(angle) * numberRadius;
      
      // Draw main numbers (12, 3, 6, 9)
      if (i % 3 === 0) {
        ctx.fillText(i.toString(), numX, numY);
      } else {
        // Draw small dots for other hours
        ctx.beginPath();
        ctx.arc(numX, numY, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    
    // Center dot
    ctx.fillStyle = '#333';
    ctx.beginPath();
    ctx.arc(clockX, clockY, 3, 0, Math.PI * 2);
    ctx.fill();
    
    // Calculate time based on eclipse theme
    // Solar eclipse: around noon (12:00)
    // Lunar eclipse: around night (20:00 / 8 PM)
    const baseHour = isLunar ? 20 : 12; // 8 PM for lunar, 12 PM for solar
    const baseMinute = isLunar ? 0 : 0;
    
    // Add slow animation to show time is passing
    const timeAnimation = frameCount / 600; // very slow movement
    const seconds = (timeAnimation % 60);
    const minutes = (baseMinute + (timeAnimation / 60)) % 60;
    const hours = (baseHour + (timeAnimation / 3600)) % 12;
    
    // Second hand (thin red)
    const secondAngle = (seconds * 6 - 90) * Math.PI / 180;
    ctx.strokeStyle = '#E53E3E';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(clockX, clockY);
    ctx.lineTo(
      clockX + Math.cos(secondAngle) * (clockRadius - 8),
      clockY + Math.sin(secondAngle) * (clockRadius - 8)
    );
    ctx.stroke();
    
    // Minute hand (medium black)
    const minuteAngle = (minutes * 6 - 90) * Math.PI / 180;
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(clockX, clockY);
    ctx.lineTo(
      clockX + Math.cos(minuteAngle) * (clockRadius - 10),
      clockY + Math.sin(minuteAngle) * (clockRadius - 10)
    );
    ctx.stroke();
    
    // Hour hand (short thick black)
    const hourAngle = (hours * 30 + minutes * 0.5 - 90) * Math.PI / 180;
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(clockX, clockY);
    ctx.lineTo(
      clockX + Math.cos(hourAngle) * (clockRadius - 18),
      clockY + Math.sin(hourAngle) * (clockRadius - 18)
    );
    ctx.stroke();
    
    // Center screw overlay
    ctx.fillStyle = '#8B7355';
    ctx.beginPath();
    ctx.arc(clockX, clockY, 4, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = '#5C4933';
    ctx.beginPath();
    ctx.arc(clockX, clockY, 2, 0, Math.PI * 2);
    ctx.fill();

    // Picture frames (positioned in center-upper area, between TV and window)
    // Picture frame 1 - Islamic calligraphy (larger, centered)
    drawPictureFrame(380, 70, 100, 80, '☪️');
    
    // Picture frame 2 - Family photo (smaller, to the right)
    drawPictureFrame(510, 80, 80, 65, '👨‍👩‍👧‍👦');

    // Global lighting system based on window position (light source from right)
    // Window is at x:660, so light comes from right side
    const lightSourceX = 735; // center of window
    const lightSourceY = 160;
    
    // Ambient occlusion in corners for depth
    const cornerDarkness = ctx.createRadialGradient(0, 0, 50, 0, 0, 200);
    cornerDarkness.addColorStop(0, 'rgba(0,0,0,0.15)');
    cornerDarkness.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = cornerDarkness;
    ctx.fillRect(0, 0, 250, 250);
    
    // Vignette for cinematic feel
    const vignette = ctx.createRadialGradient(
      canvas.width * 0.5,
      canvas.height * 0.6,
      Math.min(canvas.width, canvas.height) * 0.2,
      canvas.width * 0.5,
      canvas.height * 0.6,
      Math.max(canvas.width, canvas.height) * 0.7
    );
    vignette.addColorStop(0, 'rgba(0,0,0,0)');
    vignette.addColorStop(1, isLunar ? 'rgba(0,0,0,0.45)' : 'rgba(0,0,0,0.25)');
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Soft light rays from window (more visible in lunar mode)
    if (isLunar) {
      // Moonlight rays
      ctx.globalAlpha = 0.08;
      const moonlightGradient = ctx.createLinearGradient(lightSourceX, lightSourceY, 300, 400);
      moonlightGradient.addColorStop(0, 'rgba(200, 220, 255, 0.3)');
      moonlightGradient.addColorStop(1, 'rgba(200, 220, 255, 0)');
      ctx.fillStyle = moonlightGradient;
      ctx.beginPath();
      ctx.moveTo(lightSourceX, lightSourceY);
      ctx.lineTo(lightSourceX - 100, 500);
      ctx.lineTo(lightSourceX + 100, 500);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;
    } else {
      // Sunlight rays
      ctx.globalAlpha = 0.06;
      const sunlightGradient = ctx.createLinearGradient(lightSourceX, lightSourceY, 200, 400);
      sunlightGradient.addColorStop(0, 'rgba(255, 245, 200, 0.4)');
      sunlightGradient.addColorStop(1, 'rgba(255, 245, 200, 0)');
      ctx.fillStyle = sunlightGradient;
      ctx.beginPath();
      ctx.moveTo(lightSourceX, lightSourceY);
      ctx.lineTo(lightSourceX - 150, 500);
      ctx.lineTo(lightSourceX + 50, 500);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;
    }
    
    // Floor with realistic wood planks
    const floorY = 350;
    const floorHeight = 150;
    
    // Base floor color
    ctx.fillStyle = isLunar ? '#3d2817' : '#5C3317';
    ctx.fillRect(0, floorY, canvas.width, floorHeight);
    
    // Realistic wood planks
    const timeOffset = frameCount * 0.5;
    const plankWidth = 45;
    const numPlanks = Math.ceil(canvas.width / plankWidth);
    
    for (let i = 0; i < numPlanks; i++) {
      const x = i * plankWidth;
      
      // Each plank has slight color variation
      const colorVariation = (Math.sin(i * 2.5) * 0.5 + 0.5) * 0.15;
      const brightness = 0.85 + Math.sin(timeOffset + i * 0.08) * 0.15;
      
      // Main plank color
      const baseR = isLunar ? 80 : 110;
      const baseG = isLunar ? 50 : 65;
      const baseB = isLunar ? 25 : 30;
      
      const r = (baseR + 30 * colorVariation) * brightness;
      const g = (baseG + 20 * colorVariation) * brightness;
      const b = (baseB + 10 * colorVariation) * brightness;
      
      ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
      ctx.fillRect(x, floorY, plankWidth - 2, floorHeight);
      
      // Wood grain texture - horizontal lines
      ctx.globalAlpha = 0.3;
      for (let j = 0; j < 8; j++) {
        const grainY = floorY + 20 + j * 18;
        const grainOffset = Math.sin(i + j) * 3;
        
        ctx.strokeStyle = j % 2 === 0 ? 'rgba(0,0,0,0.2)' : 'rgba(139,69,19,0.25)';
        ctx.lineWidth = 1 + Math.random() * 0.5;
        ctx.beginPath();
        ctx.moveTo(x + grainOffset, grainY);
        ctx.lineTo(x + plankWidth - 2 + grainOffset, grainY + Math.sin(j) * 2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      
      // Plank gaps/borders - vertical lines between planks
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.4)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + plankWidth - 1, floorY);
      ctx.lineTo(x + plankWidth - 1, floorY + floorHeight);
      ctx.stroke();
      
      // Highlight edge for depth
      ctx.strokeStyle = 'rgba(139, 90, 43, 0.3)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x + 1, floorY);
      ctx.lineTo(x + 1, floorY + floorHeight);
      ctx.stroke();
      
      // Wood knots (occasional)
      if (i % 3 === 0) {
        const knotX = x + plankWidth / 2 + Math.sin(i) * 10;
        const knotY = floorY + 40 + Math.sin(i * 1.5) * 40;
        
        ctx.fillStyle = 'rgba(40, 20, 10, 0.4)';
        ctx.beginPath();
        ctx.ellipse(knotX, knotY, 4, 3, Math.PI / 4, 0, Math.PI * 2);
        ctx.fill();
        
        // Inner knot
        ctx.fillStyle = 'rgba(60, 35, 15, 0.3)';
        ctx.beginPath();
        ctx.ellipse(knotX, knotY, 2, 1.5, Math.PI / 4, 0, Math.PI * 2);
        ctx.fill();
      }
      
      // Subtle perspective lines for depth
      if (i % 2 === 0) {
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, floorY);
        ctx.lineTo(x + plankWidth / 2, floorY + floorHeight);
        ctx.stroke();
      }
    }
    
    // Floor shine/reflection effect
    const shineGradient = ctx.createLinearGradient(0, floorY, 0, floorY + 60);
    shineGradient.addColorStop(0, 'rgba(255, 255, 255, 0.03)');
    shineGradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = shineGradient;
    ctx.fillRect(0, floorY, canvas.width, 60);

    // Draw sofa (left side, adjusted for better spacing)
    const sofaX = 120, sofaY = 285;
    
    // Sofa shadow (longer to the left since light comes from right)
    ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
    // Shadow on floor
    ctx.beginPath();
    ctx.ellipse(sofaX + 100, sofaY + 85, 110, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Wall shadow behind sofa
    ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
    ctx.fillRect(sofaX - 15, sofaY - 40, 230, 90);
    
    // Sofa base
    const sofaGradient = ctx.createLinearGradient(sofaX, sofaY, sofaX, sofaY + 80);
    sofaGradient.addColorStop(0, '#2E8B57');
    sofaGradient.addColorStop(1, '#1E6B47');
    ctx.fillStyle = sofaGradient;
    ctx.fillRect(sofaX, sofaY, 200, 80);
    ctx.fillRect(sofaX - 20, sofaY - 50, 240, 50);
    
    // Animated cushions
    const cushionBounce = Math.sin(frameCount * 0.1) * 2;
    ctx.fillStyle = '#228B22';
    ctx.fillRect(sofaX + 20, sofaY + 10 - cushionBounce, 50, 30);
    ctx.fillRect(sofaX + 90, sofaY + 10 + cushionBounce, 50, 30);
    ctx.fillRect(sofaX + 160, sofaY + 10 - cushionBounce, 50, 30);

    // Draw TV cabinet (center, better positioned)
    const tvX = 340, tvY = 255;
    
    // TV shadow on floor
    ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
    ctx.beginPath();
    ctx.ellipse(tvX + 60, tvY + 95, 60, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // TV stand
    ctx.fillStyle = isLunar ? '#2a2a2a' : '#3B3B3B';
    ctx.fillRect(tvX - 10, tvY + 70, 140, 20);
    
    // TV screen
    ctx.fillStyle = isLunar ? '#090909' : '#111';
    ctx.fillRect(tvX, tvY, 120, 80);
    
    // Screen glow
    ctx.fillStyle = 'rgba(255,255,255,0.04)';
    ctx.fillRect(tvX + 5, tvY + 5, 110, 70);
    
    // Highlight on left side (catching light from window)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.fillRect(tvX + 115, tvY + 5, 3, 70);

    // Radio will be drawn AFTER table

    // Draw window with sky (far right): sun for solar, moon+stars for lunar
    const windowX = 660, windowY = 100;
    const skyTime = frameCount * 0.02;
    if (isLunar) {
      // night sky
      const nightBlue = 50 + Math.sin(skyTime) * 5;
      ctx.fillStyle = `rgb(20, ${nightBlue}, 50)`;
    } else {
      const skyBlue = 135 + Math.sin(skyTime) * 20;
      ctx.fillStyle = `rgb(135, ${skyBlue}, 235)`;
    }
    ctx.fillRect(windowX, windowY, 150, 120);
    
    // Curtains/Tirai (draw before window frame for proper layering)
    const curtainTime = frameCount * 0.03;
    const curtainSway = Math.sin(curtainTime) * 3;
    
    // Left curtain
    const leftCurtainGradient = ctx.createLinearGradient(windowX - 30, windowY, windowX + 20, windowY);
    leftCurtainGradient.addColorStop(0, isLunar ? '#8B0000' : '#DC143C');
    leftCurtainGradient.addColorStop(0.5, isLunar ? '#A52A2A' : '#FF6B6B');
    leftCurtainGradient.addColorStop(1, isLunar ? '#8B0000' : '#DC143C');
    ctx.fillStyle = leftCurtainGradient;
    
    ctx.beginPath();
    ctx.moveTo(windowX - 30, windowY - 10);
    ctx.lineTo(windowX + 20 + curtainSway, windowY - 10);
    ctx.lineTo(windowX + 15 + curtainSway, windowY + 140);
    ctx.lineTo(windowX - 30, windowY + 140);
    ctx.closePath();
    ctx.fill();
    
    // Left curtain folds/waves
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.2)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 5; i++) {
      const foldX = windowX - 25 + i * 10 + Math.sin(curtainTime + i) * 2;
      ctx.beginPath();
      ctx.moveTo(foldX, windowY - 10);
      ctx.lineTo(foldX, windowY + 140);
      ctx.stroke();
    }
    
    // Right curtain
    const rightCurtainGradient = ctx.createLinearGradient(windowX + 130, windowY, windowX + 180, windowY);
    rightCurtainGradient.addColorStop(0, isLunar ? '#8B0000' : '#DC143C');
    rightCurtainGradient.addColorStop(0.5, isLunar ? '#A52A2A' : '#FF6B6B');
    rightCurtainGradient.addColorStop(1, isLunar ? '#8B0000' : '#DC143C');
    ctx.fillStyle = rightCurtainGradient;
    
    ctx.beginPath();
    ctx.moveTo(windowX + 130 - curtainSway, windowY - 10);
    ctx.lineTo(windowX + 180, windowY - 10);
    ctx.lineTo(windowX + 180, windowY + 140);
    ctx.lineTo(windowX + 135 - curtainSway, windowY + 140);
    ctx.closePath();
    ctx.fill();
    
    // Right curtain folds/waves
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.2)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 5; i++) {
      const foldX = windowX + 135 + i * 10 - Math.sin(curtainTime + i) * 2;
      ctx.beginPath();
      ctx.moveTo(foldX, windowY - 10);
      ctx.lineTo(foldX, windowY + 140);
      ctx.stroke();
    }
    
    // Curtain rod
    ctx.fillStyle = '#696969';
    ctx.fillRect(windowX - 35, windowY - 15, 220, 5);
    
    // Curtain rod ends (decorative)
    ctx.fillStyle = '#8B7355';
    ctx.beginPath();
    ctx.arc(windowX - 35, windowY - 12, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(windowX + 185, windowY - 12, 6, 0, Math.PI * 2);
    ctx.fill();
    
    // Curtain rod shine
    ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.fillRect(windowX - 35, windowY - 15, 220, 2);
    
    // Curtain tie-backs (pemegang tirai)
    // Left tie-back
    ctx.strokeStyle = isLunar ? '#DAA520' : '#FFD700';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(windowX + 15, windowY + 60, 12, Math.PI * 0.7, Math.PI * 1.3);
    ctx.stroke();
    
    // Right tie-back
    ctx.beginPath();
    ctx.arc(windowX + 135, windowY + 60, 12, -Math.PI * 0.3, Math.PI * 0.3);
    ctx.stroke();
    
    // Window frame
    ctx.fillStyle = '#8B4513';
    ctx.fillRect(windowX, windowY, 150, 10);
    ctx.fillRect(windowX, windowY, 10, 120);
    ctx.fillRect(windowX + 140, windowY, 10, 120);
    ctx.fillRect(windowX, windowY + 110, 150, 10);
    ctx.fillRect(windowX + 70, windowY, 5, 120);
    ctx.fillRect(windowX, windowY + 55, 150, 5);
    
    const sunTime = frameCount * 0.05;
    const sunX = windowX + 75, sunY = windowY + 60;
    if (isLunar) {
      // draw moon (crescent) and some twinkling stars
      // stars
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      for (let i = 0; i < 14; i++) {
        const sx = windowX + 10 + ((i * 23) % 130);
        const sy = windowY + 10 + (((i * 37) + Math.floor(frameCount + i) % 11) % 100);
        const alpha = 0.5 + 0.5 * Math.sin(frameCount * 0.1 + i);
        ctx.globalAlpha = alpha;
        ctx.fillRect(sx, sy, 2, 2);
        ctx.globalAlpha = 1;
      }
      // moon
      ctx.fillStyle = '#d1d5db';
      ctx.beginPath();
      ctx.arc(sunX, sunY, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = isLunar ? '#151927' : '#E3D1BB';
      ctx.beginPath();
      ctx.arc(sunX + 6, sunY - 2, 18, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Sun with rays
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
    }

    // Draw bookshelf with animated books (repositioned higher on wall)
    const shelfX = 50;
    const shelfY = 80;
    const shelfWidth = 100;
    const shelfHeight = 180;
    
    // Bookshelf shadow on wall (darker on left side, away from light)
    ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
    ctx.fillRect(shelfX - 5, shelfY - 5, shelfWidth + 10, shelfHeight + 10);
    
    // Bookshelf main body
    ctx.fillStyle = '#A0522D';
    ctx.fillRect(shelfX, shelfY, shelfWidth, shelfHeight);
    
    // Highlight on right edge (catching light)
    ctx.fillStyle = 'rgba(139, 90, 43, 0.4)';
    ctx.fillRect(shelfX + shelfWidth - 2, shelfY, 2, shelfHeight);
    
    // Shelves (4 shelves)
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = '#A0522D';
      ctx.fillRect(shelfX, shelfY + i * 45, shelfWidth, 5);
      
      // Shelf shadow underneath
      ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
      ctx.fillRect(shelfX, shelfY + 5 + i * 45, shelfWidth, 3);
    }
    
    const bookTime = frameCount * 0.03;
    const bookColors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD'];
    
    // Books on shelves
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 3; j++) {
        const bookOffset = Math.sin(bookTime + i + j) * 2;
        ctx.fillStyle = bookColors[(i + j + Math.floor(bookTime)) % bookColors.length];
        ctx.fillRect(shelfX + 10 + j * 30, shelfY + 10 + i * 45 - bookOffset, 20, 32);
        
        ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.fillRect(shelfX + 10 + j * 30, shelfY + 10 + i * 45 - bookOffset, 20, 5);
      }
    }

    // Draw table for radio (center-right, adjusted position)
    const tableX = 520;
    const tableY = 290;
    const tableWidth = 120;
    const tableHeight = 65;
    
    // Table shadow on floor
    ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
    ctx.beginPath();
    ctx.ellipse(tableX + tableWidth / 2, tableY + tableHeight + 5, tableWidth * 0.5, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Table legs
    ctx.fillStyle = '#6B4423';
    // Front left leg
    ctx.fillRect(tableX + 10, tableY + 10, 8, tableHeight);
    // Front right leg
    ctx.fillRect(tableX + tableWidth - 18, tableY + 10, 8, tableHeight);
    
    // Table top - gradient for depth
    const tableGradient = ctx.createLinearGradient(tableX, tableY, tableX, tableY + 10);
    tableGradient.addColorStop(0, '#8B5A3C');
    tableGradient.addColorStop(1, '#6B4423');
    ctx.fillStyle = tableGradient;
    ctx.fillRect(tableX, tableY, tableWidth, 10);
    
    // Table top edge highlight
    ctx.fillStyle = 'rgba(139, 90, 60, 0.6)';
    ctx.fillRect(tableX, tableY, tableWidth, 2);
    
    // Table surface reflection
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.fillRect(tableX + 5, tableY + 1, tableWidth - 10, 2);

    // Draw radio with glow effect (CENTERED ON TABLE)
    const radioX = tableX + (tableWidth / 2) - 40; // 520 + 60 - 40 = 540
    const radioY = tableY - 50; // 290 - 50 = 240
    const radioTime = frameCount * 0.1;
    
    // Radio shadow on table surface
    ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
    ctx.beginPath();
    ctx.ellipse(radioX + 40, tableY + 6, 38, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    
    if (isRadioActive) {
      const glowSize = Math.sin(radioTime * 3) * 5;
      ctx.shadowColor = isLunar ? '#7dd3fc' : '#FFD700';
      ctx.shadowBlur = 15 + glowSize;
    }
    
    // Radio body with gradient
    const radioGradient = ctx.createLinearGradient(radioX, radioY, radioX, radioY + 50);
    radioGradient.addColorStop(0, '#654321');
    radioGradient.addColorStop(1, '#543210');
    ctx.fillStyle = radioGradient;
    ctx.fillRect(radioX, radioY, 80, 50);
    ctx.shadowBlur = 0;
    
    // Highlight on top edge (catching light from window)
    ctx.fillStyle = 'rgba(139, 90, 43, 0.3)';
    ctx.fillRect(radioX, radioY, 80, 3);
    
    // Radio speaker grill
    ctx.fillStyle = '#222';
    ctx.fillRect(radioX + 15, radioY + 10, 50, 20);
    
    // Animated frequency display bars
    ctx.fillStyle = '#00FF00';
    for (let i = 0; i < 6; i++) {
      const height = 8 + Math.sin(radioTime * 4 + i * 0.8) * 6;
      ctx.fillRect(radioX + 20 + i * 8, radioY + 35 - height, 5, height);
    }
    
    // Rotating knobs/dials
    ctx.fillStyle = '#D4AF37';
    ctx.save();
    ctx.translate(radioX + 20, radioY + 40);
    ctx.rotate(Math.sin(radioTime) * 0.1);
    ctx.beginPath();
    ctx.arc(0, 0, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    
    // Second knob
    ctx.save();
    ctx.translate(radioX + 60, radioY + 40);
    ctx.rotate(Math.cos(radioTime) * 0.1);
    ctx.beginPath();
    ctx.arc(0, 0, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    
    // Radio antenna
    ctx.strokeStyle = '#888';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(radioX + 75, radioY + 5);
    ctx.lineTo(radioX + 85, radioY - 15);
    ctx.stroke();

    // Draw characters with over-the-shoulder camera (player back facing scene)
    const breath = Math.sin(frameCount * 0.1) * 1;

    // Player (closer to camera, drawn larger, back view)
    const playerX = 260, playerY = 340;
    const playerTime = frameCount * 0.08;
    const headBob = Math.sin(playerTime) * 2.5;

    // Player shadow on floor
    ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
    ctx.beginPath();
    ctx.ellipse(playerX, 410, 25, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    // back hair/head
    ctx.fillStyle = '#2B2B2B';
    ctx.beginPath();
    ctx.arc(playerX, playerY - 10 + headBob, 26, 0, Math.PI * 2);
    ctx.fill();
    // hoodie / back torso
    const bodySway = Math.sin(playerTime + 1) * 1.5;
    ctx.fillStyle = '#1E3A8A';
    ctx.fillRect(playerX - 22 + bodySway, playerY + headBob, 44, 70);
    // shoulders
    ctx.fillStyle = '#2342a8';
    ctx.fillRect(playerX - 30 + bodySway, playerY + headBob, 60, 14);
    
    // Highlight on right shoulder (catching light from window)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.fillRect(playerX + 18 + bodySway, playerY + headBob, 10, 14);

    // Ayah (sitting on sofa, in front of player)
    const ayahX = 280, ayahY = 260;
    
    // Ayah shadow on floor
    ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
    ctx.beginPath();
    ctx.ellipse(ayahX, 310, 18, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Ayah head
    ctx.fillStyle = '#FFDBAC';
    ctx.beginPath();
    ctx.arc(ayahX, ayahY + breath, 18, 0, Math.PI * 2);
    ctx.fill();
    
    // Ayah body
    ctx.fillStyle = '#1E3A8A';
    ctx.fillRect(ayahX - 14, ayahY + 12 + breath, 28, 38);
    
    // Highlight on Ayah (catching light from right)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.fillRect(ayahX + 8, ayahY + 12 + breath, 4, 38);
    
    // Draw interactive highlights with better visual feedback
    const pulseTime = frameCount * 0.1;
    const pulse = Math.sin(pulseTime) * 2 + 3;
    
    ctx.strokeStyle = '#FFD700';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    
    // Highlight father character (ayah at x:280, y:260)
    if (hoveredElement === 'father' || !dialogueVisible) {
      ctx.strokeStyle = `rgba(255, 215, 0, ${0.7 + Math.sin(pulseTime) * 0.3})`;
      ctx.strokeRect(250 - pulse, 230 - pulse, 60 + pulse * 2, 80 + pulse * 2);
    }
    
    // Highlight radio (centered on table at x:540, y:255)
    if (hoveredElement === 'radio' || !dialogueVisible) {
      ctx.strokeStyle = `rgba(255, 215, 0, ${0.7 + Math.sin(pulseTime) * 0.3})`;
      ctx.strokeRect(540 - pulse, 255 - pulse, 80 + pulse * 2, 50 + pulse * 2);
    }
    
    ctx.setLineDash([]);

    // restore camera transform
    ctx.restore();

    // Draw animations
    drawAnimations(ctx);
  }, [isRadioActive]);

  const gameLoop = useCallback((frameCount: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    drawScene(ctx, canvas, frameCount);
  }, [drawScene]);

  // Story timeline steps - sesuai dengan MasjidGame Scene 0
  const storySteps = [
    { 
      id: 'intro', 
      text: 'Pagi yang cerah di rumahmu. Keluarga sedang berkumpul mendengarkan radio sambil sarapan.', 
      speaker: '📖 NARATOR',
      action: () => {}
    },
    { 
      id: 'location', 
      text: '📍 Lokasi: Rumah - Pagi Hari', 
      speaker: '📖 NARATOR',
      action: () => {}
    },
    { 
      id: 'scene_setup', 
      text: 'Tiba-tiba, radio menyiarkan berita penting yang menarik perhatian seluruh keluarga...', 
      speaker: '📖 NARATOR',
      action: () => {}
    }
  ];

  // Mode-specific content
  const getEclipseModeContent = () => {
    const isLunar = document.documentElement.classList.contains('theme-lunar');
    return isLunar ? {
      radioNews: '📻 Berita Pagi: Hari ini akan terjadi gerhana bulan total yang dapat disaksikan di Indonesia. Masyarakat diimbau untuk melaksanakan salat khusuf.',
      ayahDialogue: 'Anak-anak, ini adalah momen istimewa! Gerhana adalah tanda kebesaran Allah SWT. Mari kita bersiap ke masjid untuk melaksanakan salat khusuf bersama-sama.',
      questions: [
        'Ayah, apa itu salat khusuf?',
        'Mengapa kita harus salat saat gerhana bulan?',
        'Kapan waktu yang tepat untuk salat khusuf?'
      ]
    } : {
      radioNews: '📻 Berita Pagi: Hari ini, 8 April 2024, akan terjadi gerhana matahari total yang dapat disaksikan di Indonesia. Masyarakat diimbau untuk melaksanakan salat kusuf.',
      ayahDialogue: 'Anak-anak, ini adalah momen istimewa! Gerhana adalah tanda kebesaran Allah SWT. Mari kita bersiap ke masjid untuk melaksanakan salat kusuf bersama-sama.',
      questions: [
        'Ayah, apa itu salat kusuf?',
        'Mengapa kita harus salat saat gerhana matahari?',
        'Kapan waktu yang tepat untuk salat kusuf?'
      ]
    };
  };

  const handleFatherClick = useCallback(() => {
    const content = getEclipseModeContent();
    setSpeakerName('👨 AYAH');
    setDialogueText(content.ayahDialogue);
    setDialogueVisible(true);
    setShowChoices(false);
    playSound('dialogueSound');
    
    // Show questions after dialogue
    setTimeout(() => {
      setSpeakerName('🤔 PERTANYAAN');
      setDialogueText('Pilih pertanyaan yang ingin kamu tanyakan:');
      setShowChoices(true);
    }, 3000);
  }, [playSound]);

  const handleRadioClick = useCallback(() => {
    const content = getEclipseModeContent();
    setIsRadioActive(true);
    setSpeakerName('📻 RADIO');
    setDialogueText(content.radioNews);
    setDialogueVisible(true);
    setShowChoices(false);
    playSound('radioSound');
    
    // Add sparkles around radio (centered on table at x=540, y=255)
    const radioSparkleX = 580; // radioX + 40 (center of radio)
    const radioSparkleY = 280; // radioY + 25 (middle of radio)
    for (let i = 0; i < 8; i++) {
      const angle = i * 0.78;
      addSparkles(radioSparkleX + Math.cos(angle) * 35, radioSparkleY + Math.sin(angle) * 30, 1);
    }
  }, [playSound, addSparkles]);


  const setupInteractions = useCallback(() => {
    // Radio di atas table: x=540, y=240, size=80x50
    // Ayah di sofa: x=280, y=260 (centered around this)
    interactiveElementsRef.current = [
      { 
        x: 250, y: 230, width: 60, height: 80, type: 'father',
        action: () => handleFatherClick()
      },
      { 
        x: 540, y: 240, width: 80, height: 50, type: 'radio',
        action: () => handleRadioClick()
      }
    ];
  }, [handleFatherClick, handleRadioClick]);

  const chooseOption = useCallback((option: number) => {
    playSound('successSound');
    
    let pointsGained = 0;
    let message = '';
    let hint = '';
    
    if (option === 1) {
      pointsGained = 15;
      message = '+15 Poin Pengetahuan';
      hint = 'Barakallahu! Bertanya menunjukkan keinginan belajar 🌟';
    } else if (option === 2) {
      pointsGained = 10;
      message = '+10 Poin Semangat';
      hint = 'Alhamdulillah! Semangat yang baik 💪';
    }
    
    setPoints(prev => prev + pointsGained);
    
    // Show floating text and sparkles
    addFloatingText(message, 400, 300);
    addSparkles(400, 300, 10);
    
    setDialogueVisible(false);
    setStoryCompleted(true);
    
    // Show completion message with hint
    setTimeout(() => {
      const completionMessage = `🎉 Scene 1 Selesai!\n\n${hint}\n\nTotal Poin: ${points + pointsGained}`;
      alert(completionMessage);
      onSceneComplete?.(points + pointsGained);
    }, 1500);
  }, [playSound, points, onSceneComplete, addFloatingText, addSparkles]);

  // Manual timeline - no auto-play
  useEffect(() => {
    if (storyCompleted || currentStoryStep < 0) return;

    const currentStep = storySteps[currentStoryStep];
    if (!currentStep) return;

    // Execute step action
    currentStep.action();

    // Show dialogue
    setSpeakerName(currentStep.speaker);
    setDialogueText(currentStep.text);
    setDialogueVisible(true);
  }, [currentStoryStep, storyCompleted, storySteps]);

  const startStory = useCallback(() => {
    setShowStartButton(false);
    setShowSceneTitle(true);
    
    // Show scene title for 3 seconds then start story
    setTimeout(() => {
      setShowSceneTitle(false);
      setCurrentStoryStep(0);
    }, 3000);
  }, []);

  const goToNextStep = useCallback(() => {
    if (currentStoryStep < storySteps.length - 1) {
      setCurrentStoryStep(prev => prev + 1);
    } else {
      // Narasi selesai, pindah ke mode interaktif
      setDialogueVisible(false);
      setCurrentStoryStep(-1); // Reset to enable interactive mode
    }
  }, [currentStoryStep, storySteps.length]);

  const goToPreviousStep = useCallback(() => {
    if (currentStoryStep > 0) {
      setCurrentStoryStep(prev => prev - 1);
    }
  }, [currentStoryStep]);

  const handleTimelineClick = useCallback(() => {
    if (storyCompleted) return;
    
    if (showChoices) {
      // Don't advance on choices, wait for user selection
      return;
    }

    // Advance to next step for narrator
    if (speakerName === '📖 NARATOR' && currentStoryStep >= 0) {
      goToNextStep();
    }
  }, [showChoices, storyCompleted, speakerName, currentStoryStep, goToNextStep]);

  const handleCanvasClick = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    playSound('clickSound');
    
    // Check if click is on father (ayah at x:280, y:260)
    if (x >= 250 && x <= 310 && y >= 230 && y <= 310) {
      handleFatherClick();
      return;
    }
    
    // Check if click is on radio (centered on table at x:540, y:255, size:80x50)
    if (x >= 540 && x <= 620 && y >= 255 && y <= 305) {
      handleRadioClick();
      return;
    }
    
    // Default timeline advancement
    handleTimelineClick();
  }, [playSound, handleTimelineClick, handleFatherClick, handleRadioClick]);

  const handleCanvasMouseMove = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Check hover areas with CORRECTED positions
    // Ayah: x=280, y=260 | Radio: x=540, y=255
    if (x >= 250 && x <= 310 && y >= 230 && y <= 310) {
      setHoveredElement('father');
      canvas.style.cursor = 'pointer';
    } else if (x >= 540 && x <= 620 && y >= 255 && y <= 305) {
      setHoveredElement('radio');
      canvas.style.cursor = 'pointer';
    } else {
      setHoveredElement(null);
      canvas.style.cursor = 'default';
    }
  }, []);

  const handleCanvasMouseLeave = useCallback(() => {
    setHoveredElement(null);
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.style.cursor = 'default';
    }
  }, []);



  useEffect(() => {
    const initializeScene = async () => {
      try {
        setIsLoading(true);
        setupInteractions();
        await initAudio();
        startAnimationLoop(gameLoop);
        playBGM();
        
        // Simulate loading time for better UX
        setTimeout(() => {
          setIsLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Error initializing scene:', error);
        setIsLoading(false);
      }
    };
    
    initializeScene();
    
    return () => {
      stopAnimationLoop();
    };
  }, [setupInteractions, initAudio, startAnimationLoop, gameLoop, stopAnimationLoop, playBGM]);

  return (
    <div className="flex flex-col items-center gap-4 p-2 md:p-4">
      {/* Loading Screen */}
      {isLoading && (
        <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-50 rounded-2xl">
          <div className="text-center text-white">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2E8B57] mx-auto mb-4"></div>
            <p className="text-lg font-semibold">Memuat Scene...</p>
            <p className="text-sm text-gray-400 mt-2">Menyiapkan pengalaman interaktif</p>
          </div>
        </div>
      )}
      
      {/* Scene Title Card - sesuai MasjidGame */}
      {showSceneTitle && !isLoading && (
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a472a]/95 to-[#0d2818]/95 flex items-center justify-center z-50 rounded-2xl backdrop-blur-sm animate-in fade-in duration-500">
          <div className="text-center text-white px-6 animate-in slide-in-from-bottom duration-700">
            <div className="text-6xl mb-6 animate-bounce">📻</div>
            <h2 className="text-3xl md:text-4xl font-bold mb-3 text-[#FFD700]">Mendengar Berita Gerhana</h2>
            <p className="text-lg text-gray-300 mb-6">Rumah - Pagi Hari</p>
            <div className="max-w-md mx-auto">
              <p className="text-sm text-gray-200 italic leading-relaxed">
                "Pagi yang cerah di rumahmu. Keluarga sedang berkumpul mendengarkan radio sambil sarapan."
              </p>
            </div>
            <div className="mt-8 flex items-center justify-center gap-2 text-[#FFD700]">
              <div className="animate-pulse">●</div>
              <div className="animate-pulse delay-100">●</div>
              <div className="animate-pulse delay-200">●</div>
            </div>
          </div>
        </div>
      )}
      
      <div className="relative border-4 border-[#2E8B57] rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(46,139,87,0.6)] bg-black w-full max-w-4xl">
        <canvas
          ref={canvasRef}
          width={800}
          height={500}
          className="block cursor-pointer transition-all duration-300 w-full h-auto max-w-full"
          onClick={handleCanvasClick}
          onMouseMove={handleCanvasMouseMove}
          onMouseLeave={handleCanvasMouseLeave}
        />
        
        {/* Points Display */}
        <div className="absolute top-4 right-4 bg-black/80 text-[#FFD700] px-4 py-2 rounded-full text-lg font-bold border-2 border-[#FFD700]">
          🌟 Poin: {points}
        </div>
        
        {/* Audio Controls */}
        <div className="absolute top-4 left-4 flex gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={toggleSFX}
            className="bg-black/70 text-white border-[#2E8B57] hover:bg-[#2E8B57] text-xs md:text-sm"
            disabled={isLoading}
          >
            {sfxEnabled ? '🔊' : '🔇'} SFX
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={toggleBGM}
            className="bg-black/70 text-white border-[#2E8B57] hover:bg-[#2E8B57] text-xs md:text-sm"
            disabled={isLoading}
          >
            {bgmEnabled ? '🎵' : '🔇'} BGM
          </Button>
        </div>
        
        {/* Start Button */}
        {showStartButton && !isLoading && (
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
            <Button
              onClick={startStory}
              className="bg-gradient-to-r from-[#2E8B57] to-[#3da56d] hover:from-[#3da56d] hover:to-[#4ec97c] text-white px-6 py-3 rounded-lg font-semibold shadow-lg hover:scale-105 transition-all duration-300"
            >
              🎬 Mari Mulai
            </Button>
          </div>
        )}

        {/* Hover hints */}
        {!dialogueVisible && !isLoading && !showStartButton && !showSceneTitle && currentStoryStep < 0 && (
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 text-xs text-gray-400 opacity-80 bg-black/70 px-4 py-2 rounded-full animate-pulse">
            {hoveredElement === 'father' && '👨 Klik untuk berbicara dengan Ayah'}
            {hoveredElement === 'radio' && '📻 Klik untuk mendengar berita radio'}
            {!hoveredElement && '💡 Klik objek yang berkilau (Radio 📻 atau Ayah 👨) untuk berinteraksi'}
          </div>
        )}
        
        {/* Dialogue Box */}
        {dialogueVisible && !isLoading && (
          <div 
            className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/95 to-black/85 text-white p-3 md:p-5 border-t-4 border-[#2E8B57] backdrop-blur-sm cursor-pointer hover:from-black/98 hover:to-black/90 transition-all duration-200"
            onClick={handleTimelineClick}
          >
            <div className="text-[#FFD700] font-bold mb-2 md:mb-3 text-sm md:text-lg">{speakerName}</div>
            <div className="text-sm md:text-base leading-relaxed mb-3 md:mb-4">{dialogueText}</div>
            
            {/* Click to continue hint */}
            {!showChoices && !storyCompleted && speakerName !== '📖 NARATOR' && (
              <div className="text-center text-xs md:text-sm text-gray-400 mb-2 flex items-center justify-center gap-2">
                <span>Klik untuk melanjutkan</span>
                <span className="animate-bounce">👆</span>
              </div>
            )}
            
            {/* Narrator styling - click hint for narration */}
            {speakerName === '📖 NARATOR' && currentStoryStep >= 0 && (
              <div className="text-center text-xs md:text-sm text-gray-300 mb-2 flex items-center justify-center gap-2">
                <span>Klik di sini atau tombol untuk melanjutkan</span>
                <span className="animate-bounce">👆</span>
              </div>
            )}
            
            {/* Navigation buttons for narrator */}
            {speakerName === '📖 NARATOR' && (
              <div className="flex justify-between items-center mt-3">
                <Button
                  onClick={goToPreviousStep}
                  disabled={currentStoryStep <= 0}
                  className="bg-gray-600 hover:bg-gray-700 text-white px-3 py-1 text-xs rounded disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  ← Sebelumnya
                </Button>
                <span className="text-xs text-gray-400">
                  {currentStoryStep + 1} / {storySteps.length}
                </span>
                <Button
                  onClick={goToNextStep}
                  className="bg-gray-600 hover:bg-gray-700 text-white px-3 py-1 text-xs rounded"
                >
                  {currentStoryStep >= storySteps.length - 1 ? 'Mulai Interaktif →' : 'Lanjut →'}
                </Button>
              </div>
            )}
            
            
            {showChoices && (
              <div className="flex flex-col gap-3">
                {speakerName === '🤔 PERTANYAAN' ? (
                  // Father questions
                  getEclipseModeContent().questions.map((question, index) => (
                    <Button
                      key={index}
                      onClick={() => {
                        setDialogueVisible(false);
                        setShowChoices(false);
                        // Add points for asking questions
                        setPoints(prev => prev + 5);
                        addFloatingText('+5 Poin Pengetahuan', 400, 300);
                        addSparkles(400, 300, 5);
                      }}
                      className="bg-gradient-to-r from-[#2E8B57] to-[#3da56d] hover:from-[#3da56d] hover:to-[#4ec97c] text-white p-3 rounded-lg transition-all duration-300 hover:scale-105 border-2 border-transparent hover:border-[#FFD700] text-sm"
                    >
                      {question}
                    </Button>
                  ))
                ) : (
                  // Original choice buttons
                  <>
                    <Button
                      onClick={() => chooseOption(1)}
                      className="bg-gradient-to-r from-[#2E8B57] to-[#3da56d] hover:from-[#3da56d] hover:to-[#4ec97c] text-white p-4 rounded-lg transition-all duration-300 hover:scale-105 border-2 border-transparent hover:border-[#FFD700]"
                    >
                      "Ayah, apa itu salat kusuf? Aku ingin belajar!"
                      <br />
                      <small className="text-[#FFD700]">+15 Poin Pengetahuan</small>
                    </Button>
                    <Button
                      onClick={() => chooseOption(2)}
                      className="bg-gradient-to-r from-[#2E8B57] to-[#3da56d] hover:from-[#3da56d] hover:to-[#4ec97c] text-white p-4 rounded-lg transition-all duration-300 hover:scale-105 border-2 border-transparent hover:border-[#FFD700]"
                    >
                      "Wah menarik! Ayo langsung siapkan perlengkapan!"
                      <br />
                      <small className="text-[#FFD700]">+10 Poin Semangat</small>
                    </Button>
                  </>
                )}
              </div>
            )}
          </div>
        )}
      </div>
      

    </div>
  );
}