import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Play, Pause, Gift, Star } from 'lucide-react';
import './App.css';

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const audioRef = useRef(null);

  const photos = [
    '/foto1.jpg',
    '/foto2.jpg',
    '/foto3.jpg'
  ];

  const bgEmojis = ['⭐', '✨', '🎁', '🎂', '🤎', '💙', '🎉', '🌟'];

  useEffect(() => {
    let interval;
    if (isOpen) {
      interval = setInterval(() => {
        setCurrentPhotoIndex((prevIndex) => (prevIndex + 1) % photos.length);
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isOpen, photos.length]);

  const playMusic = () => {
    if (audioRef.current) {
      audioRef.current.volume = 0.8; 
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => { setIsPlaying(true); console.log("Audio playing"); })
          .catch((error) => { console.error("Autoplay prevented:", error); setIsPlaying(false); });
      }
    }
  };

  const handleOpen = () => {
    setIsOpen(true);
    setTimeout(() => { playMusic(); }, 500);
    
    // Confetti warna Chestnut Brown & Alice Blue
    const duration = 3000;
    const end = Date.now() + duration;
    const frame = () => {
      const colors = ['#543838', '#CFE8FF', '#FFFFFF']; 
      confetti({ particleCount: 5, angle: 60, spread: 55, origin: { x: 0 }, colors: colors });
      confetti({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1 }, colors: colors });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) { audioRef.current.pause(); setIsPlaying(false); } 
      else { playMusic(); }
    }
  };

  return (
    <div className="container">
      <audio ref={audioRef} src="/membasuh.mp3" loop preload="auto" />

      <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
        {[...Array(25)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: -50, opacity: 0 }}
            animate={{ 
              y: window.innerHeight + 50, 
              opacity: [0, 1, 1, 0],
              rotate: [0, 360],
              x: [0, Math.random() * 100 - 50, 0]
            }}
            transition={{ 
              duration: Math.random() * 15 + 10, 
              repeat: Infinity, 
              ease: "linear",
              delay: Math.random() * 10 
            }}
            style={{
              position: 'absolute',
              left: `${Math.random() * 100}%`,
              fontSize: `${Math.random() * 20 + 15}px`,
              opacity: 0.6,
              filter: 'drop-shadow(0 2px 4px rgba(84, 56, 56, 0.2))'
            }}
          >
            {bgEmojis[Math.floor(Math.random() * bgEmojis.length)]}
          </motion.div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div 
            key="closed"
            initial={{ scale: 0.9, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1, y: [0, -8, 0] }}
            exit={{ scale: 1.1, opacity: 0 }}
            transition={{ y: { duration: 2, repeat: Infinity, ease: "easeInOut" } }}
            className="card card-closed"
          >
            {/* Bintangnya pake warna Chestnut Brown biar elegan */}
            <div style={{ marginBottom: '15px', color: '#543838' }}><Gift size={48} /></div>
            <h2 style={{ color: '#543838' }}>Hai, Ka Wira! 👋</h2>
            <p>Ada sesuatu yang spesial nih...</p>
            <button className="btn-open" onClick={handleOpen}>
              <Gift size={24} /> Buka Sekarang
            </button>
          </motion.div>
        ) : (
          <motion.div 
            key="opened"
            initial={{ scale: 0.8, opacity: 0, rotateY: 90 }} 
            animate={{ scale: 1, opacity: 1, rotateY: 0 }} 
            transition={{ type: "spring", damping: 15 }}
            className="card card-opened"
          >
            <div className="book-left">
              <div className="photo-container">
                <AnimatePresence mode="wait">
                  <motion.img 
                    key={currentPhotoIndex}
                    src={photos[currentPhotoIndex]}
                    alt={`Foto Ka Wira ${currentPhotoIndex}`}
                    className="photo-frame"
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -50, opacity: 0 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                  />
                </AnimatePresence>
              </div>

              <motion.div 
                className="music-player"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <img src="/hindia-cover.jpg" alt="Album Membasuh" className="album-art" />
                <div style={{ flex: 1, textAlign: 'left', lineHeight: '1.2' }}>
                  <span style={{ display: 'block', fontWeight: 'bold', fontSize: '0.8rem', color: 'var(--chestnut-brown)' }}>Membasuh</span>
                  <span style={{ fontSize: '0.65rem' }}>Hindia, Rara Sekar</span>
                </div>
                <button onClick={toggleMusic} className="play-btn" style={{ animation: isPlaying ? 'none' : 'pulse-btn 2s infinite' }}>
                  {isPlaying ? <Pause size={14} fill="white" /> : <Play size={14} fill="white" style={{ marginLeft: '2px' }} />}
                </button>
              </motion.div>
            </div>

            <div className="book-right">
              <motion.div
                 initial={{ x: 20, opacity: 0 }}
                 animate={{ x: 0, opacity: 1 }}
                 transition={{ delay: 0.4 }}
              >
                <h1>Happy Birthday! 🎉</h1>
                <p style={{ fontSize: '1.05rem', lineHeight: '1.6' }}>
                  Selamat bertambah umur, Ka Wira! 🥳 Semoga selalu dikelilingi oleh hal-hal baik, diberi kesehatan, dan rezekinya semakin berlimpah.
                  <br/><br/>
                  Semoga semua <i>goals</i> dan impiannya di tahun ini bisa terwujud satu per satu. Semangat selalu ya, Ka Wira! <i>Have a nice day!</i> ✨🎁
                </p>
                
                <p className="signature">From: Putri</p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;