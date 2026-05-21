import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

// Utility component to animate a number count
function NumberTicker({ value, duration = 2, suffix = '' }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = parseInt(value, 10);
    if (start === end) return;

    // Calculate total frames
    const totalFrames = Math.min(Math.floor(duration * 60), end);
    let frame = 0;

    const counter = () => {
      frame++;
      const progress = frame / totalFrames;
      // Ease out quad
      const current = Math.floor(end * (progress * (2 - progress)));
      setCount(current);

      if (frame < totalFrames) {
        requestAnimationFrame(counter);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(counter);
  }, [value, duration]);

  return <span>{count}{suffix}</span>;
}

export default function HeroContent() {
  const titleText = "BÂTISSEURS DE L'AVENIR";
  
  // Stagger container
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.5,
      },
    },
  };

  // Letter animations
  const letterVariants = {
    hidden: { y: '100%' },
    visible: {
      y: 0,
      transition: { duration: 0.8, ease: [0.6, 0.01, -0.05, 0.95] },
    },
  };

  return (
    <div className="relative z-10 w-full min-h-screen flex items-center justify-center pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-black/20 to-black/60">
      <div className="w-full max-w-7xl px-6 pt-24 pb-12 flex flex-col items-center justify-center text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-6 inline-block bg-black/40 backdrop-blur-md border border-white/20 rounded px-4 py-1.5 font-barlow-condensed text-xs uppercase tracking-widest text-gold drop-shadow-md"
        >
          DEPUIS 2006 · CERTIFIÉ QUALIBAT
        </motion.div>

        {/* Title letter by letter */}
        <motion.h1
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="font-bebas text-6xl md:text-8xl lg:text-9xl text-white drop-shadow-[0_5px_5px_rgba(0,0,0,0.8)] leading-none tracking-wide mb-4 overflow-hidden flex flex-wrap justify-center"
        >
          {titleText.split('').map((char, index) => (
            <span key={index} className="inline-block overflow-hidden relative">
              <motion.span
                variants={letterVariants}
                className="inline-block select-none"
                style={{ whiteSpace: char === ' ' ? 'pre' : 'normal' }}
              >
                {char}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="font-barlow-condensed text-lg md:text-2xl uppercase tracking-widest text-white/90 drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)] mb-12"
        >
          Construction &middot; Rénovation &middot; Génie Civil
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.7 }}
          className="flex flex-col sm:flex-row gap-4 mb-20 pointer-events-auto"
        >
          <Link
            to="/realisations"
            className="btn-trapeze bg-gold hover:bg-copper text-charcoal hover:text-bg font-barlow-condensed text-base font-bold uppercase tracking-widest px-8 py-3.5 transition-all duration-300 shadow-md shadow-gold/15"
          >
            Voir nos réalisations
          </Link>
          <a
            href="https://wa.me/22900000000?text=Bonjour%2C%20je%20souhaite%20un%20devis"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-trapeze border-2 border-copper text-copper hover:bg-copper hover:text-bg font-barlow-condensed text-base font-bold uppercase tracking-widest px-8 py-3 transition-all duration-300"
          >
            Devis gratuit WhatsApp
          </a>
        </motion.div>

        {/* Key Indicators Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="grid grid-cols-3 gap-4 md:gap-12 max-w-3xl w-full border-t border-white/20 pt-8"
        >
          <div className="flex flex-col items-center">
            <span className="font-bebas text-3xl md:text-5xl text-gold drop-shadow-md leading-none">
              <NumberTicker value="350" suffix="+" />
            </span>
            <span className="font-barlow-condensed text-[10px] md:text-xs uppercase tracking-widest text-white/80 drop-shadow-md mt-2">
              Projets
            </span>
          </div>
          <div className="flex flex-col items-center border-x border-white/20">
            <span className="font-bebas text-3xl md:text-5xl text-gold drop-shadow-md leading-none">
              <NumberTicker value="18" suffix=" Ans" />
            </span>
            <span className="font-barlow-condensed text-[10px] md:text-xs uppercase tracking-widest text-white/80 drop-shadow-md mt-2">
              D'Expérience
            </span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-bebas text-3xl md:text-5xl text-gold drop-shadow-md leading-none">
              <NumberTicker value="99" suffix="%" />
            </span>
            <span className="font-barlow-condensed text-[10px] md:text-xs uppercase tracking-widest text-white/80 drop-shadow-md mt-2">
              Satisfaction
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
