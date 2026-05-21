import React, { useRef, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, useScroll, useSpring, useTransform, useInView } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Link } from 'react-router-dom';

const detailedServices = [
  {
    id: 1,
    title: 'Gros Œuvre & Structure',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800',
    desc: 'Le gros œuvre constitue la colonne vertébrale de tout bâtiment. STRUCTURA BTP assure la solidité et la durabilité de vos projets à travers des fondations et structures en béton armé irréprochables.',
    points: [
      'Fondations spéciales et dalles porteuses robustes',
      'Élévation de murs en maçonnerie porteuse ou béton banché',
      'Coulage de poteaux, poutres et planchers R+N',
      'Respect rigoureux des normes antisismiques en vigueur'
    ]
  },
  {
    id: 2,
    title: 'Rénovation & Second Œuvre',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
    desc: 'Redonnez vie et performance à vos structures. De la réhabilitation thermique à la surélévation de bâtiments, nous modernisons vos locaux tout en optimisant leur efficacité énergétique.',
    points: [
      'Réhabilitation thermique et isolation thermique par l\'extérieur',
      'Surélévation et extension de bâtiments existants',
      'Renforcement de structures porteuses (pose de linteaux IPN)',
      'Remise aux normes techniques et accessibilité PMR'
    ]
  },
  {
    id: 3,
    title: 'Génie Civil & Infrastructures',
    image: 'https://plus.unsplash.com/premium_photo-1681691912442-68c4179c530c?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0',
    desc: 'Des chantiers d\'envergure nécessitant une technicité poussée. Nous réalisons des ouvrages d\'art, des fondations profondes complexes et des structures d\'assainissement public.',
    points: [
      'Construction de ponts, pontets et passerelles routières',
      'Fondations profondes sur pieux et micro-pieux',
      'Ouvrages de soutènement (murs en gabion, parois berlinoises)',
      'Canalisations et réseaux d\'assainissement collectifs'
    ]
  },
  {
    id: 4,
    title: 'Charpente & Couverture',
    image: 'https://images.unsplash.com/photo-1577495508326-19a1b3cf65b7?w=800',
    desc: 'Une mise hors d\'eau assurée par des structures durables. Nos charpentiers conçoivent et posent des ossatures adaptées aux contraintes climatiques et géographiques.',
    points: [
      'Charpentes en bois traditionnelles et fermettes industrialisées',
      'Ossatures métalliques pour hangars et bâtiments industriels',
      'Couvertures en tôle bac alu, tuile ou étanchéité de toits-terrasses',
      'Zinguerie de finition et systèmes de collecte des eaux de pluie'
    ]
  },
  {
    id: 5,
    title: 'Aménagement Intérieur',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
    desc: 'Valorisez vos volumes intérieurs. Nous agençons vos espaces de bureaux, commerces et habitations en alliant design moderne, isolation phonique et finitions haut de gamme.',
    points: [
      'Plâtrerie, faux-plafonds suspendus et doublages acoustiques',
      'Distribution de cloisons fixes ou amovibles pour bureaux',
      'Pose de revêtements de sols (carrelage, parquets, béton ciré)',
      'Travaux de finitions soignés (peintures et enduits décoratifs)'
    ]
  },
  {
    id: 6,
    title: 'Terrassement & Viabilisation',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800',
    desc: 'Préparer le sol pour accueillir vos futures réalisations. Nous gérons le nivellement, le drainage et les raccordements indispensables avant l\'élévation de toute structure.',
    points: [
      'Fouilles en masse, de tranchées et excavations',
      'Viabilisation de terrains (Réseaux Divers : eau, électricité, telecom)',
      'Aménagement de voiries (enrobés, pavages, bordures)',
      'Stabilisation et compactage des sols'
    ]
  }
];

const timelineSteps = [
  { step: '01', title: 'Étude de Faisabilité', desc: 'Analyse topographique, étude de sol, élaboration des premiers plans et définition du budget.' },
  { step: '02', title: 'Devis & Contractualisation', desc: 'Rédaction d\'un devis détaillé et transparent, calage du planning d\'exécution et signature.' },
  { step: '03', title: 'Planification Technique', desc: 'Obtention des autorisations, approvisionnement des matériaux et mobilisation des équipes.' },
  { step: '04', title: 'Suivi de Chantier', desc: 'Exécution des travaux sous la supervision d\'un chef de chantier dédié avec réunions de suivi hebdomadaires.' },
  { step: '05', title: 'Réception & Livraison', desc: 'Contrôle qualité final, levée des réserves et remise des clés de l\'ouvrage finalisé.' }
];

// R3F background dust particles for secondary hero
function SecondaryHeroParticles({ count = 80 }) {
  const pointsRef = useRef();

  const [positions, speeds] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const speedArr = [];
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 6;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8;
      speedArr.push({
        y: 0.005 + Math.random() * 0.005,
        x: (Math.random() - 0.5) * 0.005
      });
    }
    return [pos, speedArr];
  }, [count]);

  useFrame(() => {
    if (pointsRef.current) {
      const geo = pointsRef.current.geometry;
      const attr = geo.attributes.position;
      for (let i = 0; i < count; i++) {
        attr.setY(i, attr.getY(i) + speeds[i].y);
        attr.setX(i, attr.getX(i) + speeds[i].x);
        if (attr.getY(i) > 3) {
          attr.setY(i, -3);
        }
      }
      attr.needsUpdate = true;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#CFB53B" size={0.05} transparent opacity={0.4} sizeAttenuation />
    </points>
  );
}

function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch (e) {
    return false;
  }
}

export default function Services() {
  const timelineRef = useRef(null);
  const [webglAvailable, setWebglAvailable] = React.useState(true);

  React.useEffect(() => {
    setWebglAvailable(isWebGLAvailable());
  }, []);
  
  // Track vertical timeline scroll percentage
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start center", "end center"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <>
      <Helmet>
        <title>Nos Services BTP | STRUCTURA BTP</title>
        <meta name="description" content="Découvrez nos 6 pôles de compétences : Gros Œuvre, Génie Civil, Rénovation, Aménagement, Charpente et Terrassement. Devis en 48h." />
        <link rel="canonical" href="https://structura-btp.com/services" />
      </Helmet>

      {/* Hero section */}
      <section className="relative h-[60vh] bg-charcoal flex items-center justify-center overflow-hidden border-b-2 border-gold">
        {/* Canvas Background particles */}
        {webglAvailable && (
          <div className="absolute inset-0 opacity-40">
            <Canvas camera={{ position: [0, 0, 4] }}>
              <SecondaryHeroParticles />
            </Canvas>
          </div>
        )}

        <div className="relative z-10 text-center px-6">
          <span className="font-barlow-condensed text-xs uppercase tracking-widest text-gold font-bold">
            Ingénierie & Bâtiment
          </span>
          <h1 className="font-bebas text-5xl md:text-7xl text-white mt-3">
            Nos Domaines D'Expertise
          </h1>
          <p className="font-barlow text-base text-bg-alt/70 max-w-lg mx-auto mt-4">
            Du terrassement initial jusqu'à la pose des dernières cloisons, découvrez l'excellence technique à chaque étape de votre chantier.
          </p>
        </div>
      </section>

      {/* Alternate detailed services list */}
      <section className="py-24 bg-bg">
        <div className="mx-auto max-w-7xl px-6 flex flex-col gap-32">
          {detailedServices.map((service, idx) => (
            <ServiceSection key={service.id} service={service} index={idx} />
          ))}
        </div>
      </section>

      {/* Vertical Timeline Process */}
      <section ref={timelineRef} className="py-24 bg-bg-alt relative overflow-hidden border-t border-border/20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center mb-20">
            <span className="font-barlow-condensed text-xs uppercase tracking-widest text-copper font-bold">
              Méthodologie
            </span>
            <h2 className="font-bebas text-4xl md:text-6xl text-charcoal mt-2">
              Notre Processus De Travail
            </h2>
            <p className="font-barlow text-sm text-text-muted max-w-md mx-auto mt-4">
              Une planification pas à pas et un suivi rigoureux pour garantir le respect de vos budgets et plannings de livraison.
            </p>
          </div>

          {/* Vertical line timeline */}
          <div className="relative flex flex-col items-center">
            {/* The vertical gray track line */}
            <div className="absolute w-[3px] bg-border h-full top-0 bottom-0 left-[20px] md:left-1/2 md:-translate-x-1/2" />
            
            {/* Scroll-traceable line */}
            <motion.div
              style={{ scaleY }}
              className="absolute w-[3px] bg-gold h-full top-0 bottom-0 left-[20px] md:left-1/2 md:-translate-x-1/2 origin-top"
            />

            {/* Timeline Steps */}
            <div className="w-full flex flex-col gap-16 relative z-10">
              {timelineSteps.map((step, idx) => (
                <TimelineStep key={idx} step={step} index={idx} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

// Single Alternate service section with clip-path reveals
function ServiceSection({ service, index }) {
  const isEven = index % 2 === 0;
  const imageRef = useRef(null);
  const isImageInView = useInView(imageRef, { once: true, amount: 0.3 });

  // Stagger prestations
  const listVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: isEven ? 20 : -20 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  return (
    <div className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 lg:gap-20`}>
      
      {/* Image container with clip-path reveal and scroll scale */}
      <div ref={imageRef} className="w-full lg:w-1/2 overflow-hidden h-[300px] sm:h-[450px] relative shadow-md">
        <motion.div
          className="absolute inset-0 bg-gold/10"
          initial={{ clipPath: 'polygon(0 0, 0 0, 0 100%, 0% 100%)' }}
          animate={isImageInView ? { clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' } : {}}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
        />
        <motion.img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover"
          initial={{ scale: 1.25 }}
          animate={isImageInView ? { scale: 1 } : {}}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          loading="lazy"
        />
      </div>

      {/* Text Container */}
      <div className="w-full lg:w-1/2">
        <span className="font-bebas text-lg text-copper block mb-2">PÔLE TECHNIQUE 0{index + 1}</span>
        <h2 className="font-bebas text-3xl md:text-5xl text-charcoal tracking-wide mb-6">
          {service.title}
        </h2>
        <p className="font-barlow text-base text-text-muted leading-relaxed mb-8">
          {service.desc}
        </p>

        {/* Prestations List */}
        <motion.ul
          variants={listVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col gap-4 mb-8"
        >
          {service.points.map((pt, pIdx) => (
            <motion.li key={pIdx} variants={itemVariants} className="flex items-start gap-3">
              {/* Checkmark icon */}
              <div className="mt-1 w-5 h-5 rounded-full bg-gold/10 flex items-center justify-center border border-gold/30 shrink-0">
                <svg className="w-3 h-3 text-gold" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              </div>
              <span className="font-barlow text-sm text-charcoal">{pt}</span>
            </motion.li>
          ))}
        </motion.ul>

        <Link
          to="/contact"
          className="btn-trapeze inline-block bg-gold hover:bg-copper text-charcoal hover:text-bg font-barlow-condensed text-sm font-bold uppercase tracking-widest px-8 py-3.5 transition-all duration-300"
        >
          Demander un devis pour ce pôle
        </Link>
      </div>
    </div>
  );
}

// Single timeline step component popping when visible
function TimelineStep({ step, index }) {
  const stepRef = useRef(null);
  const isInView = useInView(stepRef, { once: true, amount: 0.5 });
  const isEven = index % 2 === 0;

  return (
    <div
      ref={stepRef}
      className={`flex flex-col md:flex-row items-start md:items-center justify-start md:justify-center relative w-full ${
        isEven ? 'md:flex-row-reverse' : ''
      }`}
    >
      {/* Left/Right Text wrapper */}
      <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-12 flex flex-col md:items-end md:text-right text-left">
        {isEven ? (
          <div className="md:text-left md:items-start flex flex-col">
            <span className="font-bebas text-lg text-copper">ÉTAPE {step.step}</span>
            <h4 className="font-bebas text-2xl text-charcoal mt-1 tracking-wide">{step.title}</h4>
            <p className="font-barlow text-sm text-text-muted mt-2 max-w-sm leading-relaxed">{step.desc}</p>
          </div>
        ) : (
          <div className="md:text-right md:items-end flex flex-col">
            <span className="font-bebas text-lg text-copper">ÉTAPE {step.step}</span>
            <h4 className="font-bebas text-2xl text-charcoal mt-1 tracking-wide">{step.title}</h4>
            <p className="font-barlow text-sm text-text-muted mt-2 max-w-sm leading-relaxed">{step.desc}</p>
          </div>
        )}
      </div>

      {/* Floating Center Dot with pop-in scale */}
      <motion.div
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        className="absolute left-[10px] md:left-1/2 -translate-x-[9px] md:-translate-x-1/2 w-6 h-6 rounded-full bg-gold border-[3px] border-bg flex items-center justify-center z-15 shadow-sm"
      />

      {/* Empty Spacer on other side */}
      <div className="hidden md:block md:w-1/2 px-12" />
    </div>
  );
}
