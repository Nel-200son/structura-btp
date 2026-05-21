import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

function FigureCounter({ value, suffix = '', duration = 1.5 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (isInView && !hasAnimated) {
      setHasAnimated(true);
      let start = 0;
      const end = parseInt(value, 10);
      if (start === end) return;

      const totalFrames = Math.min(Math.floor(duration * 60), end);
      let frame = 0;

      const animate = () => {
        frame++;
        const progress = frame / totalFrames;
        // Ease out quad
        const current = Math.floor(end * (progress * (2 - progress)));
        setCount(current);

        if (frame < totalFrames) {
          requestAnimationFrame(animate);
        } else {
          setCount(end);
        }
      };

      requestAnimationFrame(animate);
    }
  }, [isInView, hasAnimated, value, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function KeyFigures() {
  const figures = [
    { value: '350', suffix: '+', label: 'Projets Réalisés' },
    { value: '18', suffix: ' Ans', label: "D'Expérience" },
    { value: '45', suffix: '', label: 'Collaborateurs' },
    { value: '99', suffix: '%', label: 'Clients Satisfaits' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  return (
    <section className="concrete-texture py-24 text-bg-alt relative overflow-hidden">
      {/* Background Tint Overlay */}
      <div className="absolute inset-0 bg-charcoal/20 pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center"
        >
          {figures.map((fig, idx) => (
            <motion.div 
              key={idx}
              variants={itemVariants}
              className="flex flex-col items-center p-6 border-r border-border/10 last:border-r-0 max-lg:even:border-r-0 max-sm:border-r-0"
            >
              <div className="font-bebas text-5xl sm:text-7xl text-gold mb-3 leading-none">
                <FigureCounter value={fig.value} suffix={fig.suffix} />
              </div>
              <div className="font-barlow-condensed text-xs sm:text-sm uppercase tracking-widest text-[#F5F2EB]/80 font-bold">
                {fig.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Decorative Golden Line */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4/5 h-[3px] bg-gold" />
    </section>
  );
}
