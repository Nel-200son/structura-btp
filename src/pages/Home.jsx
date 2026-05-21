import React, { useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import HeroSlider from '../components/HeroSlider';
import HeroContent from '../components/HeroContent';
import ServicesPreview from '../components/ServicesPreview';
import KeyFigures from '../components/KeyFigures';
import FeaturedProjects from '../components/FeaturedProjects';
import Testimonials from '../components/Testimonials';
import { Link } from 'react-router-dom';

export default function Home() {
  const tickerItems = [
    "DEVIS RAPIDE ET GRATUIT",
    "ASSURANCE DÉCENNALE",
    "CERTIFICATION QUALIBAT",
    "RESPECT DES DÉLAIS",
    "MATÉRIAUX CERTIFIÉS",
    "RGE ÉCO ARTISAN",
    "RÉALISATIONS DE PRESTIGE"
  ];

  return (
    <>
      <Helmet>
        <title>STRUCTURA BTP | Entreprise Générale de Construction à Cotonou</title>
        <meta name="description" content="STRUCTURA BTP est votre partenaire de confiance pour la construction, rénovation et le génie civil au Bénin depuis 2006. Devis gratuit sous 48h." />
        <link rel="canonical" href="https://structura-btp.com/" />
        {/* Open Graph */}
        <meta property="og:title" content="STRUCTURA BTP | Entreprise Générale de Construction" />
        <meta property="og:description" content="Découvrez nos réalisations et confiez vos projets de construction et de génie civil à une équipe certifiée." />
        <meta property="og:image" content="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800" />
        <meta property="og:type" content="website" />
      </Helmet>

      {/* Cinematic Image Slider Hero Section */}
      <section className="relative w-full min-h-screen overflow-hidden flex items-center justify-center bg-charcoal">
        {/* Image Slider background */}
        <HeroSlider />
        
        {/* Text and buttons overlaid */}
        <HeroContent />
      </section>

      {/* Ticker Banner — Framer Motion marquee */}
      <div className="bg-charcoal py-4 border-y border-gold/30 relative z-20 overflow-hidden">
        <motion.div
          className="flex gap-16 items-center w-max"
          animate={{ x: [0, '-50%'] }}
          transition={{ duration: 22, ease: 'linear', repeat: Infinity }}
          style={{ willChange: 'transform' }}
        >
          {/* Duplicate the list so the loop is seamless */}
          {[...tickerItems, ...tickerItems].map((item, idx) => (
            <span
              key={idx}
              className="font-barlow-condensed text-sm font-bold tracking-widest text-gold flex items-center gap-4 whitespace-nowrap"
            >
              <span className="w-2 h-2 rounded-full bg-gold inline-block flex-shrink-0" />
              {item}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Services Preview */}
      <ServicesPreview />

      {/* Key Figures */}
      <KeyFigures />

      {/* Featured Projects */}
      <FeaturedProjects />

      {/* Testimonials */}
      <Testimonials />

      {/* Final CTA */}
      <section className="py-24 bg-bg relative overflow-hidden border-t border-border/20">
        <div className="mx-auto max-w-4xl px-6 text-center relative z-10 flex flex-col items-center">
          <span className="font-barlow-condensed text-xs uppercase tracking-widest text-copper font-bold mb-2">
            Des Projets En Tête ?
          </span>
          <h2 className="font-bebas text-4xl md:text-6xl text-charcoal mb-6">
            Bâtissons Votre Avenir Ensemble
          </h2>
          <p className="font-barlow text-base text-text-muted max-w-lg mb-10 leading-relaxed">
            Qu'il s'agisse d'un immeuble commercial, d'une résidence privée ou de travaux publics, notre bureau d'études étudie votre projet gratuitement.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="https://wa.me/22900000000?text=Bonjour%2C%20je%20souhaite%20un%20devis"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-trapeze inline-block bg-gold hover:bg-copper text-charcoal hover:text-bg font-barlow-condensed text-base font-bold uppercase tracking-widest px-8 py-3.5 transition-all duration-300 shadow-md shadow-gold/15 animate-pulse"
            >
              Demander un devis via WhatsApp
            </a>
            <Link
              to="/realisations"
              className="btn-trapeze inline-block border-2 border-copper text-copper hover:bg-copper hover:text-bg font-barlow-condensed text-base font-bold uppercase tracking-widest px-8 py-3 transition-all duration-300"
            >
              Voir tous nos projets
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
