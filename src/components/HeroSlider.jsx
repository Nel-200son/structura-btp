import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';

// Images optimisées WebP (~91% plus légères)
import img1 from '../assets/bt1.webp';
import img2 from '../assets/bt2.webp';
import img3 from '../assets/bt3.webp';
import img4 from '../assets/bt4.webp';
import img5 from '../assets/bt5.webp';
import img6 from '../assets/bt6.webp';

// Tiny blur placeholders
import thumb1 from '../assets/bt1-thumb.webp';
import thumb2 from '../assets/bt2-thumb.webp';
import thumb3 from '../assets/bt3-thumb.webp';
import thumb4 from '../assets/bt4-thumb.webp';
import thumb5 from '../assets/bt5-thumb.webp';
import thumb6 from '../assets/bt6-thumb.webp';

// --- Composant Poussière / Étincelles ---
const DustParticles = () => {
  const particles = useMemo(() => Array.from({ length: 50 }).map((_, i) => ({
    id: i,
    size: Math.random() * 3 + 1,
    x: Math.random() * 100,
    y: Math.random() * 100 + 10,
    duration: Math.random() * 15 + 15,
    delay: Math.random() * -20,
    opacity: Math.random() * 0.4 + 0.1,
  })), []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-amber-400"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
            opacity: p.opacity,
            boxShadow: `0 0 ${p.size * 2}px rgba(251, 191, 36, 0.6)`
          }}
          animate={{
            y: [0, -300],
            x: [0, Math.random() * 50 - 25],
            opacity: [0, p.opacity, 0]
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "linear"
          }}
        />
      ))}
    </div>
  );
};

// Configurez les images et textes de votre slider
const slides = [
  {
    id: 0,
    url: img1,
    thumb: thumb1,
    credit: 'Gros Œuvre & Structure',
    accent: 'from-amber-900/60 via-black/30 to-black/70',
  },
  {
    id: 1,
    url: img2,
    thumb: thumb2,
    credit: 'Élévation de Murs',
    accent: 'from-stone-900/70 via-black/20 to-black/60',
  },
  {
    id: 2,
    url: img3,
    thumb: thumb3,
    credit: 'Préparation du Chantier',
    accent: 'from-sky-900/50 via-black/20 to-black/65',
  },
  {
    id: 3,
    url: img4,
    thumb: thumb4,
    credit: 'Infrastructures Complexes',
    accent: 'from-zinc-900/60 via-black/10 to-black/70',
  },
  {
    id: 4,
    url: img5,
    thumb: thumb5,
    credit: 'Charpente & Toiture',
    accent: 'from-orange-900/50 via-black/20 to-black/65',
  },
  {
    id: 5,
    url: img6,
    thumb: thumb6,
    credit: 'Finitions & Aménagement',
    accent: 'from-emerald-900/50 via-black/20 to-black/65',
  }
];

// Direction-aware slide variants — Ken Burns + slide/reveal
const DURATION = 6000; // ms per slide

const imageVariants = {
  enter: (direction) => ({
    clipPath: direction > 0 ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)',
    scale: 1.08,
  }),
  center: {
    clipPath: 'inset(0 0% 0 0%)',
    scale: 1,
    transition: {
      clipPath: { duration: 1.2, ease: [0.77, 0, 0.18, 1] },
      scale: { duration: DURATION / 1000 + 1.2, ease: 'linear' },
    },
  },
  exit: (direction) => ({
    clipPath: direction > 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)',
    scale: 1.05,
    transition: {
      clipPath: { duration: 1.2, ease: [0.77, 0, 0.18, 1] },
      scale: { duration: 1.2 },
    },
  }),
};

const overlayVariants = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: { duration: 1.4, ease: 'easeOut' } },
  exit:   { opacity: 0, transition: { duration: 0.8 } },
};

export default function HeroSlider() {
  const [[current, direction], setCurrent] = useState([0, 1]);
  const [paused, setPaused] = useState(false);

  // Mouse Parallax Logic
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springConfig = { damping: 25, stiffness: 100 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);
  
  const parallaxX = useTransform(springX, [-0.5, 0.5], ['-3%', '3%']);
  const parallaxY = useTransform(springY, [-0.5, 0.5], ['-3%', '3%']);

  const handleMouseMove = useCallback((e) => {
    const x = e.clientX / window.innerWidth - 0.5;
    const y = e.clientY / window.innerHeight - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  }, [mouseX, mouseY]);

  const handleMouseLeave = useCallback(() => {
    setPaused(false);
    mouseX.set(0);
    mouseY.set(0);
  }, [mouseX, mouseY]);

  const goTo = useCallback(
    (index) => {
      const dir = index > current ? 1 : -1;
      setCurrent([index, dir]);
    },
    [current]
  );

  const next = useCallback(() => {
    setCurrent(([c]) => [(c + 1) % slides.length, 1]);
  }, []);

  const prev = useCallback(() => {
    setCurrent(([c]) => [(c - 1 + slides.length) % slides.length, -1]);
  }, []);

  // Auto-advance
  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, DURATION);
    return () => clearInterval(id);
  }, [next, paused]);

  // Preload next & previous images
  useEffect(() => {
    const nextIdx = (current + 1) % slides.length;
    const prevIdx = (current - 1 + slides.length) % slides.length;
    [nextIdx, prevIdx].forEach((idx) => {
      const link = document.createElement('link');
      link.rel = 'prefetch';
      link.as = 'image';
      link.href = slides[idx].url;
      document.head.appendChild(link);
      return () => document.head.removeChild(link);
    });
  }, [current]);

  // Track loaded state per image
  const [loadedImages, setLoadedImages] = useState({});
  const handleImageLoad = useCallback((id) => {
    setLoadedImages((prev) => ({ ...prev, [id]: true }));
  }, []);

  const slide = slides[current];

  return (
    <div
      className="absolute inset-0 w-full h-full overflow-hidden bg-charcoal"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
    >
      {/* ─── Slides ─── */}
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={slide.id}
          custom={direction}
          variants={imageVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0 w-full h-full will-change-transform"
          style={{ transformOrigin: 'center center' }}
        >
          {/* Inner parallax container */}
          <motion.div
            className="w-full h-full absolute inset-0"
            style={{ x: parallaxX, y: parallaxY }}
          >
            {/* Blur placeholder (instant load, ~100 bytes) */}
            <img
              src={slide.thumb}
              alt=""
              aria-hidden="true"
              className="w-[106%] h-[106%] -ml-[3%] -mt-[3%] max-w-[106%] object-cover object-center select-none absolute inset-0"
              style={{ filter: 'blur(20px)', transform: 'scale(1.1)' }}
              draggable={false}
            />
            {/* Full resolution image */}
            <img
              src={slide.url}
              alt={slide.credit}
              loading="eager"
              decoding="async"
              onLoad={() => handleImageLoad(slide.id)}
              className="w-[106%] h-[106%] -ml-[3%] -mt-[3%] max-w-[106%] object-cover object-center select-none absolute inset-0"
              style={{
                opacity: loadedImages[slide.id] ? 1 : 0,
                transition: 'opacity 0.5s ease-in-out',
              }}
              draggable={false}
            />
          </motion.div>

          {/* Gradient overlay per slide */}
          <motion.div
            variants={overlayVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className={`absolute inset-0 bg-gradient-to-br ${slide.accent}`}
          />
        </motion.div>
      </AnimatePresence>

      {/* ─── Particules (Dust/Sparks) ─── */}
      <DustParticles />

      {/* ─── Permanent dark vignette + bottom fade ─── */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(0,0,0,0.65)_100%)] pointer-events-none z-10" />
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-black/60 to-transparent pointer-events-none z-10" />

      {/* ─── Animated line / scanline detail ─── */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: DURATION / 1000, ease: 'linear', repeat: Infinity, repeatType: 'loop' }}
        className="absolute bottom-[88px] left-0 h-[2px] w-full origin-left bg-gradient-to-r from-transparent via-amber-400/70 to-transparent pointer-events-none z-20"
        key={`line-${current}`}
      />

      {/* ─── Navigation arrows ─── */}
      <button
        onClick={prev}
        aria-label="Image précédente"
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-30 group"
      >
        <span className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/30 bg-black/30 backdrop-blur-sm text-white group-hover:bg-amber-500/80 group-hover:border-amber-400 transition-all duration-300">
          <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M15 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </button>
      <button
        onClick={next}
        aria-label="Image suivante"
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-30 group"
      >
        <span className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/30 bg-black/30 backdrop-blur-sm text-white group-hover:bg-amber-500/80 group-hover:border-amber-400 transition-all duration-300">
          <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </button>

      {/* ─── Dot indicators ─── */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5">
        {slides.map((s, i) => (
          <button
            key={s.id}
            onClick={() => goTo(i)}
            aria-label={`Slide ${i + 1}`}
            className="group relative flex items-center justify-center"
          >
            <span
              className={`block rounded-full transition-all duration-500 ${
                i === current
                  ? 'w-8 h-2 bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.8)]'
                  : 'w-2 h-2 bg-white/40 group-hover:bg-white/70'
              }`}
            />
          </button>
        ))}
      </div>

      {/* ─── Progress bar ─── */}
      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-white/10 z-30">
        <motion.div
          key={`progress-${current}`}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: DURATION / 1000, ease: 'linear' }}
          className="h-full origin-left bg-gradient-to-r from-amber-400 to-amber-600"
        />
      </div>

      {/* ─── Slide label (bottom-left) ─── */}
      <AnimatePresence mode="wait">
        <motion.p
          key={`label-${current}`}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ duration: 0.6 }}
          className="absolute bottom-10 left-6 md:left-12 z-30 font-barlow-condensed text-[10px] uppercase tracking-widest text-white/50"
        >
          {String(current + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')} — {slide.credit}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
