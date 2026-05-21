import React, { useEffect, useRef, useState } from 'react';
import { initMediaPipe, drawLandmarks } from './lib/mediapipe';

const GESTURES = [
  { id: "Thumb_Up", name: "JEMPOL KE ATAS (Bagus)", icon: "👍" },
  { id: "Thumb_Down", name: "JEMPOL KE BAWAH", icon: "👎" },
  { id: "Victory", name: "PEACE / VICTORY", icon: "✌️" },
  { id: "ILoveYou", name: "I LOVE YOU", icon: "🤟" },
  { id: "Closed_Fist", name: "KEPALAN TANGAN", icon: "✊" },
  { id: "Open_Palm", name: "TELAPAK TANGAN", icon: "✋" },
  { id: "Pointing_Up", name: "MENUNJUK KE ATAS", icon: "☝️" },
];

export default function App() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const recognizerRef = useRef(null);
  const requestRef = useRef(null);
  const lastVideoTimeRef = useRef(-1);

  const [gameState, setGameState] = useState('IDLE'); // IDLE, PLAYING, GAMEOVER
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(10);
  const [targetGesture, setTargetGesture] = useState(GESTURES[0]);
  const [cameraReady, setCameraReady] = useState(false);
  const [feedbackColor, setFeedbackColor] = useState('border-t-primary-fixed'); // For flashing green on success

  // SFX Audio setup
  const successAudio = new Audio('https://actions.google.com/sounds/v1/cartoon/cartoon_boing.ogg');
  const overAudio = new Audio('https://actions.google.com/sounds/v1/alarms/beep_short.ogg');

  // Initialize Camera & MediaPipe
  useEffect(() => {
    async function setupCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 1280, height: 720 } });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.addEventListener('loadeddata', () => {
             setCameraReady(true);
             if (canvasRef.current) {
               canvasRef.current.width = videoRef.current.videoWidth;
               canvasRef.current.height = videoRef.current.videoHeight;
             }
          });
        }
        recognizerRef.current = await initMediaPipe();
      } catch (err) {
        console.error("Camera access denied or MediaPipe failed", err);
      }
    }
    setupCamera();

    return () => {
      cancelAnimationFrame(requestRef.current);
    };
  }, []);

  // Main Detection Loop
  useEffect(() => {
    if (!cameraReady || !recognizerRef.current) return;

    function predictWebcam() {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      if (!video || !canvas) return;

      const canvasCtx = canvas.getContext('2d');
      let startTimeMs = performance.now();

      if (video.currentTime !== lastVideoTimeRef.current) {
        lastVideoTimeRef.current = video.currentTime;
        const results = recognizerRef.current.recognizeForVideo(video, startTimeMs);
        drawLandmarks(canvasCtx, results, video);

        // Check Gesture if Playing
        if (gameState === 'PLAYING' && results.gestures.length > 0) {
          const detectedGesture = results.gestures[0][0].categoryName;
          
          setTargetGesture(currentTarget => {
              if (detectedGesture === currentTarget.id) {
                // Success!
                successAudio.play().catch(e => {});
                setScore(s => s + 10);
                setTimeLeft(10); // reset timer
                setFeedbackColor('border-t-green-400 shadow-[0_10px_40px_rgba(0,255,0,0.5)]');
                setTimeout(() => setFeedbackColor('border-t-primary-fixed shadow-[0_10px_40px_rgba(0,0,0,0.5)]'), 500);
                
                // Pick new random gesture
                let nextTarget = GESTURES[Math.floor(Math.random() * GESTURES.length)];
                while(nextTarget.id === currentTarget.id) {
                    nextTarget = GESTURES[Math.floor(Math.random() * GESTURES.length)];
                }
                return nextTarget;
              }
              return currentTarget;
          });
        }
      }
      requestRef.current = requestAnimationFrame(predictWebcam);
    }
    
    requestRef.current = requestAnimationFrame(predictWebcam);
  }, [cameraReady, gameState]);

  // Timer logic
  useEffect(() => {
    if (gameState !== 'PLAYING') return;

    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setGameState('GAMEOVER');
          overAudio.play().catch(e => {});
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [gameState]);

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setGameState('PLAYING');
    setTargetGesture(GESTURES[Math.floor(Math.random() * GESTURES.length)]);
  };

  return (
    <div className="bg-background text-on-background min-h-screen font-body-md overflow-hidden relative">
      {/* Ambient Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-50 z-0 pointer-events-none"></div>
      <div className="absolute top-1/4 left-1/4 w-[800px] h-[800px] bg-primary-fixed-dim/10 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[100px] pointer-events-none z-0"></div>
      
      {/* TopAppBar */}
      <header className="flex justify-between items-center w-full px-8 h-16 backdrop-blur-xl bg-surface-container/10 border-b border-white/10 relative z-50">
        <div className="font-headline-md text-[24px] font-bold text-primary-fixed tracking-tight">SignSpeak <span className="text-sm font-normal ml-2">Zero-Training Edition</span></div>
      </header>

      {/* Main Kiosk Canvas */}
      <main className="h-[calc(100vh-64px)] px-8 py-2 flex flex-col relative z-10 box-border">
        {/* Header Info Row */}
        <div className="flex justify-between items-start w-full mb-4 shrink-0">
          <div className="glass-panel px-6 py-4 rounded-xl flex items-center gap-4">
            <div className={`w-3 h-3 rounded-full ${cameraReady ? 'bg-[#00f2ff] shadow-[0_0_10px_#00f2ff] animate-pulse' : 'bg-error'}`}></div>
            <div>
              <h2 className="font-label-caps text-label-caps text-on-surface-variant">SYSTEM STATUS</h2>
              <p className="font-body-lg text-body-lg text-primary-fixed font-bold">{cameraReady ? 'Camera Active' : 'Initializing AI...'}</p>
            </div>
          </div>
          <div className="glass-panel px-8 py-4 rounded-xl border border-primary-fixed/30 shadow-[0_0_20px_rgba(0,242,255,0.15)] flex flex-col items-end">
            <h2 className="font-label-caps text-label-caps text-on-surface-variant tracking-widest">CURRENT SCORE</h2>
            <div className="font-display-lg text-[48px] leading-none text-primary-fixed drop-shadow-[0_0_10px_rgba(0,242,255,0.8)] font-bold">{score}</div>
          </div>
        </div>

        {/* Central Video Feed (Constrained to 16:9 Aspect Ratio) */}
        <div className="flex-1 w-full min-h-0 flex items-center justify-center">
          <div className="relative aspect-video h-full max-w-full rounded-xl neon-border overflow-hidden bg-black flex-shrink-0">
            {gameState === 'PLAYING' && <div className="scanline"></div>}
            
            {/* HUD Target Corners */}
            <div className="absolute top-6 left-6 w-10 h-10 border-t-4 border-l-4 border-primary-fixed z-20"></div>
            <div className="absolute top-6 right-6 w-10 h-10 border-t-4 border-r-4 border-primary-fixed z-20"></div>
            <div className="absolute bottom-6 left-6 w-10 h-10 border-b-4 border-l-4 border-primary-fixed z-20"></div>
            <div className="absolute bottom-6 right-6 w-10 h-10 border-b-4 border-r-4 border-primary-fixed z-20"></div>
            
            <video ref={videoRef} autoPlay playsInline className="absolute inset-0 w-full h-full object-cover opacity-80 z-0" style={{ transform: 'scaleX(-1)' }} />
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full object-cover z-10" style={{ transform: 'scaleX(-1)' }} />
          </div>
        </div>

        {/* Bottom Dashboard / HUD Row */}
        <div className="w-full flex gap-container-gap mt-4 shrink-0 z-30 h-32 relative">
          
          {/* Left: Target Sign */}
          <div className="w-[240px] shrink-0 glass-panel rounded-xl flex flex-col justify-center items-center relative overflow-hidden">
             <div className="absolute top-0 w-full h-1 bg-secondary/50"></div>
             <h3 className="font-label-caps text-label-caps text-secondary mb-1">TARGET SIGN</h3>
             <div className="text-[64px] drop-shadow-[0_0_15px_rgba(255,255,255,0.6)] leading-none">
                 {gameState === 'PLAYING' ? targetGesture.icon : '❓'}
             </div>
          </div>

          {/* Center: Instruction Panel */}
          <div className={`flex-1 transition-colors duration-300 glass-panel px-8 rounded-xl border-t-4 ${feedbackColor} flex flex-col items-center justify-center text-center relative overflow-hidden`}>
            <div className="absolute inset-0 bg-primary-fixed/5"></div>
            
            {gameState === 'IDLE' && (
              <div className="flex items-center gap-8 relative z-10">
                <h1 className="font-headline-lg text-[28px] font-bold text-white tracking-wide">Arahkan tangan ke kamera</h1>
                <button onClick={startGame} disabled={!cameraReady} className="bg-primary-fixed text-on-primary-fixed px-6 py-2 rounded-full font-bold text-md hover:bg-white hover:scale-105 transition-all shadow-[0_0_15px_#00f2ff]">
                  {cameraReady ? 'MULAI TANTANGAN' : 'MEMUAT AI...'}
                </button>
              </div>
            )}

            {gameState === 'PLAYING' && (
              <div className="relative z-10 flex flex-col items-center">
                <h1 className="font-headline-lg text-[32px] font-bold text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.6)] tracking-wide">Coba pose: <span className="text-primary-fixed">{targetGesture.name}</span></h1>
                <p className="font-body-lg text-on-surface-variant mt-1 text-sm">Tahan gestur di depan kamera hingga kotak menyala hijau</p>
              </div>
            )}

            {gameState === 'GAMEOVER' && (
              <div className="flex items-center gap-8 relative z-10">
                <div className="text-left">
                  <h1 className="font-headline-lg text-[32px] font-bold text-error drop-shadow-[0_0_15px_rgba(255,255,255,0.6)] tracking-wide">WAKTU HABIS!</h1>
                  <p className="font-body-lg text-on-surface-variant text-sm">Skor Akhir: <span className="font-bold text-white text-xl ml-2">{score}</span></p>
                </div>
                <button onClick={startGame} className="bg-primary-fixed text-on-primary-fixed px-6 py-2 rounded-full font-bold text-md hover:bg-white hover:scale-105 transition-all shadow-[0_0_15px_#00f2ff]">
                  COBA LAGI
                </button>
              </div>
            )}
          </div>

          {/* Right: Timer */}
          <div className="w-[240px] shrink-0 glass-panel rounded-xl flex items-center justify-center relative">
            <div className="relative w-24 h-24 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" fill="none" r="45" stroke="rgba(255,255,255,0.1)" strokeWidth="6"></circle>
                <circle 
                  className="drop-shadow-[0_0_8px_#00f2ff] transition-all duration-1000 ease-linear" 
                  cx="50" cy="50" fill="none" r="45" stroke="#00f2ff" 
                  strokeDasharray="283" 
                  strokeDashoffset={283 - (timeLeft / 30) * 283} 
                  strokeWidth="6">
                </circle>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display-lg text-[36px] leading-none text-primary-fixed font-bold drop-shadow-[0_0_10px_rgba(0,242,255,0.5)]">
                  {gameState === 'PLAYING' ? timeLeft : '0'}
                </span>
                <span className="font-label-caps text-label-caps text-on-surface-variant text-[8px] mt-1">SEC</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
