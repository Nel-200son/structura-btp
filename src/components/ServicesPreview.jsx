import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import ServiceMiniCanvas from './ServiceMiniCanvas';
import { Link } from 'react-router-dom';

const services = [
  {
    id: 'gros_oeuvre',
    title: 'Gros Œuvre',
    desc: 'Béton armé, maçonnerie porteuse, élévation de structures résidentielles et industrielles.',
    type: 'gros_oeuvre'
  },
  {
    id: 'renovation',
    title: 'Rénovation & Extension',
    desc: 'Réhabilitation thermique, surélévation de maisons, renforcement de structures anciennes.',
    type: 'renovation'
  },
  {
    id: 'genie_civil',
    title: 'Génie Civil',
    desc: 'Ouvrages d\'art, ponts, dalles industrielles renforcées et structures complexes.',
    type: 'genie_civil'
  },
  {
    id: 'charpente',
    title: 'Charpente & Toiture',
    desc: 'Charpente traditionnelle en bois, couvertures métalliques et étanchéité de toitures.',
    type: 'charpente'
  },
  {
    id: 'amenagement',
    title: 'Aménagement Intérieur',
    desc: 'Cloisonnement, isolation acoustique, plâtrerie de finition et revêtements.',
    type: 'amenagement'
  },
  {
    id: 'terrassement',
    title: 'Terrassement & Vrd',
    desc: 'Fouilles de fondations, viabilisation, nivellement et réseaux divers.',
    type: 'terrassement'
  }
];

export default function ServicesPreview() {
  const carouselRef = useRef();
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (carouselRef.current) {
      setWidth(carouselRef.current.scrollWidth - carouselRef.current.offsetWidth);
    }
  }, []);

  return (
    <section className="py-24 bg-bg-alt overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="font-barlow-condensed text-xs uppercase tracking-widest text-copper font-bold">
            Ce Que Nous Faisons
          </span>
          <h2 className="font-bebas text-4xl md:text-6xl text-charcoal mt-2">
            Nos Services Spécialisés
          </h2>
        </div>
        <p className="font-barlow text-sm text-text-muted max-w-md">
          De l'étude de faisabilité à la livraison clés en main, STRUCTURA BTP déploie son expertise sur tous vos chantiers. Glissez pour découvrir nos spécialités.
        </p>
      </div>

      {/* Drag Container */}
      <div className="px-6 md:px-[calc((100vw-min(1280px,100%))/2+24px)] select-none">
        <motion.div
          ref={carouselRef}
          className="cursor-grab active:cursor-grabbing overflow-hidden"
        >
          <motion.div
            drag="x"
            dragConstraints={{ right: 0, left: -width - 40 }}
            className="flex gap-6 w-max py-4"
          >
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </motion.div>
        </motion.div>
      </div>
      {/* Mobile scroll cue */}
      <div className="mt-4 text-center md:hidden">
        <span className="font-barlow-condensed text-xs uppercase tracking-widest text-copper">
          Glissez pour découvrir nos services
        </span>
      </div>

      <div className="text-center mt-12">
        <Link
          to="/services"
          className="btn-trapeze inline-block bg-copper hover:bg-gold text-bg hover:text-charcoal font-barlow-condensed text-sm font-bold uppercase tracking-widest px-8 py-3.5 transition-all duration-300"
        >
          Tous nos services en détail
        </Link>
      </div>
    </section>
  );
}

function ServiceCard({ service, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="bg-bg border border-border rounded-2xl w-[280px] sm:w-[320px] p-8 flex flex-col justify-between shadow-sm hover:shadow-lg transition-all duration-300"
      style={{
        boxShadow: '0 4px 24px rgba(74,78,81,0.04)'
      }}
    >
      <div>
        {/* R3F canvas embedded */}
        <ServiceMiniCanvas serviceType={service.type} />
        
        <h3 className="font-bebas text-2xl text-charcoal tracking-wide mb-3 text-center mt-4">
          {service.title}
        </h3>
        
        <p className="font-barlow text-sm text-text-muted text-center leading-relaxed">
          {service.desc}
        </p>
      </div>

      <div className="border-t border-border mt-8 pt-4 text-center">
        <Link
          to="/services"
          className="font-barlow-condensed text-xs uppercase tracking-widest text-copper hover:text-gold font-bold transition-colors"
        >
          En savoir plus &rarr;
        </Link>
      </div>
    </motion.div>
  );
}
