import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    id: 1,
    name: 'Jean-Marc G.',
    role: 'Directeur Immobilier',
    org: 'Socogec SA',
    initials: 'JG',
    text: 'STRUCTURA BTP a livré notre siège social en respectant scrupuleusement les délais et les exigences techniques. Une équipe de professionnels hautement qualifiés.',
    rating: 5
  },
  {
    id: 2,
    name: 'Marie-Louise A.',
    role: 'Directeur des Infrastructures',
    org: 'Mairie de Cotonou',
    initials: 'MA',
    text: 'Pour la réhabilitation thermique de nos groupes scolaires, l\'entreprise a fait preuve d\'une rigueur exemplaire et d\'une flexibilité indispensable en milieu occupé.',
    rating: 5
  },
  {
    id: 3,
    name: 'Koffi D.',
    role: 'Promoteur Principal',
    org: 'Bénin Résidences',
    initials: 'KD',
    text: 'Nous confions nos travaux de terrassement et de gros œuvre à STRUCTURA depuis plus de 8 ans. Fiabilité et qualité d\'exécution irréprochables.',
    rating: 5
  },
  {
    id: 4,
    name: 'Abdoulaye S.',
    role: 'Directeur Général',
    org: 'LogiSat',
    initials: 'AS',
    text: 'Leur expertise en génie civil nous a permis de résoudre des contraintes de sol complexes sur notre projet d\'entrepôt logistique grande hauteur.',
    rating: 5
  },
  {
    id: 5,
    name: 'Carine T.',
    role: 'Gérante Associée',
    org: 'Design Concept',
    initials: 'CT',
    text: 'Une rénovation complète de notre showroom réalisée avec un souci du détail impressionnant. Les finitions de plâtrerie et d\'éclairage sont parfaites.',
    rating: 5
  }
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 300 : -300,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: 'easeOut' }
    },
    exit: (dir) => ({
      x: dir < 0 ? 300 : -300,
      opacity: 0,
      transition: { duration: 0.4, ease: 'easeIn' }
    })
  };

  const handleNext = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[index];

  return (
    <section className="py-24 bg-bg-alt overflow-hidden">
      <div className="mx-auto max-w-4xl px-6 flex flex-col items-center">
        <span className="font-barlow-condensed text-xs uppercase tracking-widest text-copper font-bold mb-2">
          Avis Clients
        </span>
        <h2 className="font-bebas text-4xl md:text-6xl text-charcoal mb-12 text-center">
          Ils Nous Font Confiance
        </h2>

        {/* Carousel Container */}
        <div className="relative w-full min-h-[320px] bg-bg border border-border p-8 md:p-12 flex flex-col justify-between shadow-sm">
          {/* Decorative Quote Mark */}
          <div className="absolute top-6 left-6 font-bebas text-8xl text-gold/15 select-none pointer-events-none">
            “
          </div>

          <div className="relative overflow-hidden flex-1 flex flex-col justify-center items-center">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={index}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="flex flex-col items-center text-center max-w-2xl"
              >
                {/* Rating Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(current.rating)].map((_, i) => (
                    <motion.svg
                      key={i}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: i * 0.05, type: 'spring' }}
                      className="w-5 h-5 fill-gold text-gold"
                      viewBox="0 0 20 20"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </motion.svg>
                  ))}
                </div>

                {/* Text */}
                <p className="font-barlow text-lg text-charcoal italic leading-relaxed mb-8">
                  "{current.text}"
                </p>

                {/* Profile Card */}
                <div className="flex items-center gap-4">
                  {/* Initials Avatar */}
                  <div className="w-12 h-12 bg-copper/10 border border-copper/30 rounded-full flex items-center justify-center font-bebas text-lg text-copper">
                    {current.initials}
                  </div>
                  <div className="text-left">
                    <h4 className="font-barlow-condensed text-sm font-bold uppercase tracking-wider text-charcoal">
                      {current.name}
                    </h4>
                    <p className="font-barlow text-xs text-text-muted">
                      {current.role} &middot; <span className="text-copper">{current.org}</span>
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex justify-between items-center mt-8 pt-6 border-t border-border">
            <div className="flex gap-1">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > index ? 1 : -1);
                    setIndex(i);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === index ? 'w-6 bg-gold' : 'w-2 bg-border hover:bg-copper/40'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            <div className="flex gap-2">
              <button
                onClick={handlePrev}
                className="w-10 h-10 border border-border hover:border-gold hover:text-gold flex items-center justify-center transition-colors text-charcoal font-bold text-sm"
              >
                &larr;
              </button>
              <button
                onClick={handleNext}
                className="w-10 h-10 border border-border hover:border-gold hover:text-gold flex items-center justify-center transition-colors text-charcoal font-bold text-sm"
              >
                &rarr;
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
