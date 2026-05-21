import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';

const projects = [
  {
    id: 1,
    title: 'Immeuble R+4 Horizon',
    city: 'Cotonou',
    year: '2024',
    category: 'Résidentiel',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800',
    budget: '650 000 000 FCFA',
    surface: '1 800 m²',
    duration: '16 mois',
    desc: 'Construction d\'un immeuble résidentiel R+4 haut de gamme comprenant 12 appartements de standing, un parking souterrain et une terrasse panoramique. Gros œuvre en béton armé auto-plaçant.',
    thumbnails: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
      'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=800'
    ]
  },
  {
    id: 2,
    title: 'Pont Routier Ouidah',
    city: 'Ouidah',
    year: '2023',
    category: 'Infrastructure',
    image: 'https://images.unsplash.com/photo-1722626081657-9aa675e8f97d?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0',
    budget: '1 200 000 000 FCFA',
    surface: 'L: 120m, l: 12m',
    duration: '18 mois',
    desc: 'Ouvrage d\'art en béton précontraint permettant de franchir le chenal. Réalisation des culées, des piles en rivière sous batardeau et pose des poutres préfabriquées.',
    thumbnails: [
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800',
      'https://images.unsplash.com/photo-1577495508326-19a1b3cf65b7?w=800',
      'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800'
    ]
  },
  {
    id: 3,
    title: 'Complexe Marina',
    city: 'Cotonou',
    year: '2024',
    category: 'Commercial',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800',
    budget: '950 000 000 FCFA',
    surface: '3 500 m²',
    duration: '14 mois',
    desc: 'Espace commercial multi-enseignes incluant des bureaux, des showrooms et des espaces de restauration. Structure métallique légère couplée à une enveloppe thermique en double vitrage.',
    thumbnails: [
      'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=800',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800'
    ]
  },
  {
    id: 4,
    title: 'Villa Contemporaine Fidjrossè',
    city: 'Cotonou',
    year: '2022',
    category: 'Résidentiel',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
    budget: '220 000 000 FCFA',
    surface: '450 m²',
    duration: '11 mois',
    desc: 'Villa d\'architecte aux lignes épurées avec structure en porte-à-faux, piscine à débordement et domotique intégrée. Travaux de second œuvre soignés et isolation acoustique renforcée.',
    thumbnails: [
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800',
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800'
    ]
  },
  {
    id: 5,
    title: 'Entrepôt Logistique Sèmè',
    city: 'Sèmè-Kpodji',
    year: '2023',
    category: 'Industriel',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800',
    budget: '480 000 000 FCFA',
    surface: '5 000 m²',
    duration: '9 mois',
    desc: 'Bâtiment industriel de grande hauteur destiné au stockage frigorifique. Réalisation d\'une dalle béton poli ultra-plane avec joints de retrait armés et bardage isolant.',
    thumbnails: [
      'https://images.unsplash.com/photo-1577495508326-19a1b3cf65b7?w=800',
      'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800',
      'https://images.unsplash.com/photo-1590486803833-1b5dc97a2551?w=800'
    ]
  },
  {
    id: 6,
    title: 'Centre Commercial Akpakpa',
    city: 'Cotonou',
    year: '2023',
    category: 'Commercial',
    image: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=800',
    budget: '780 000 000 FCFA',
    surface: '2 800 m²',
    duration: '12 mois',
    desc: 'Supermarché moderne comprenant des galeries marchandes, une zone de livraison logistique dédiée et des aires de stationnement en pavés autobloquants.',
    thumbnails: [
      'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800'
    ]
  },
  {
    id: 7,
    title: 'Rénovation R+2 Administrative',
    city: 'Porto-Novo',
    year: '2021',
    category: 'Commercial',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
    budget: '150 000 000 FCFA',
    surface: '900 m²',
    duration: '6 mois',
    desc: 'Réhabilitation lourde d\'un bâtiment public. Désamiantage partiel, renforcement de charpente, réfection complète des réseaux électriques/plomberie et finitions intérieures.',
    thumbnails: [
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800',
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800',
      'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=800'
    ]
  },
  {
    id: 8,
    title: 'Usine Agroalimentaire GDIZ',
    city: 'Glo-Djigbé',
    year: '2024',
    category: 'Industriel',
    image: 'https://images.unsplash.com/photo-1577495508326-19a1b3cf65b7?w=800',
    budget: '1 500 000 000 FCFA',
    surface: '8 500 m²',
    duration: '20 mois',
    desc: 'Complexe industriel répondant aux normes ISO de sécurité alimentaire. Fondations spéciales sur pieux, structure mixte acier/béton et station d\'épuration autonome.',
    thumbnails: [
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800',
      'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800',
      'https://images.unsplash.com/photo-1590486803833-1b5dc97a2551?w=800'
    ]
  },
  {
    id: 9,
    title: 'Eco-Résidence Cocotiers',
    city: 'Cotonou',
    year: '2024',
    category: 'Résidentiel',
    image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800',
    budget: '450 000 000 FCFA',
    surface: '1 100 m²',
    duration: '14 mois',
    desc: 'Lotissement résidentiel de 4 villas jumelées bioclimatiques. Briques en terre stabilisée, ventilation naturelle assistée et toitures équipées de panneaux solaires intégrés.',
    thumbnails: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800'
    ]
  }
];

const categories = ['Tous', 'Résidentiel', 'Commercial', 'Industriel', 'Infrastructure'];

export default function Realisations() {
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects = selectedCategory === 'Tous'
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  const gridVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  return (
    <>
      <Helmet>
        <title>Nos Réalisations | STRUCTURA BTP</title>
        <meta name="description" content="Découvrez nos chantiers de construction, génie civil, bâtiments commerciaux et industriels au Bénin. Qualité et conformité garanties." />
        <link rel="canonical" href="https://structura-btp.com/realisations" />
      </Helmet>

      {/* Hero section */}
      <section className="pt-32 pb-16 bg-bg-alt border-b border-border/20">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <span className="font-barlow-condensed text-xs uppercase tracking-widest text-copper font-bold">
            Notre Savoir-Faire En Images
          </span>
          <h1 className="font-bebas text-5xl md:text-7xl text-charcoal mt-3">
            Nos Réalisations
          </h1>
          <p className="font-barlow text-base text-text-muted max-w-md mx-auto mt-4">
            Parcourez nos derniers chantiers résidentiels, industriels et publics. La preuve de notre engagement par le béton.
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 bg-bg">
        <div className="mx-auto max-w-7xl px-6">
          
          {/* Filters Bar with layoutId and horizontal drag scroll */}
          <div className="overflow-x-auto no-scrollbar flex justify-center mb-12 select-none">
            <div className="flex gap-2 md:gap-4 border-b border-border/30 pb-2 min-w-max">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative px-4 py-2 font-barlow-condensed text-sm uppercase tracking-wider font-bold transition-colors ${
                    selectedCategory === cat ? 'text-gold' : 'text-charcoal hover:text-copper'
                  }`}
                >
                  {cat}
                  {selectedCategory === cat && (
                    <motion.div
                      layoutId="activeFilterBar"
                      className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-gold"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Grid Layout */}
          <motion.div
            variants={gridVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  variants={cardVariants}
                  exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.3 } }}
                  onClick={() => setActiveProject(project)}
                  className="bg-bg-alt border border-border/60 overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    {/* Project Image */}
                    <div className="h-64 overflow-hidden relative">
                      <motion.img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                        layoutId={`project-image-${project.id}`}
                      />
                      <div className="absolute top-4 left-4">
                        <span className="bg-gold text-charcoal font-barlow-condensed text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded">
                          {project.category}
                        </span>
                      </div>
                    </div>

                    {/* Text Area */}
                    <div className="p-6">
                      <div className="flex justify-between items-center text-xs font-barlow text-text-muted mb-2">
                        <span>{project.city}, Bénin</span>
                        <span>Année : {project.year}</span>
                      </div>
                      <h3 className="font-bebas text-2xl text-charcoal tracking-wide">
                        {project.title}
                      </h3>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2 border-t border-border/30 flex justify-between items-center">
                    <span className="font-barlow-condensed text-xs uppercase tracking-wider text-copper font-bold">
                      Voir le projet &rarr;
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Modal Popup with shared layout id */}
      <AnimatePresence>
        {activeProject && (
          <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
        )}
      </AnimatePresence>
    </>
  );
}

// Project detail modal component
function ProjectModal({ project, onClose }) {
  const [activeThumb, setActiveThumb] = useState(project.image);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10">
      {/* Background Dim */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black"
      />

      {/* Modal Body */}
      <motion.div
        layoutId={`project-container-${project.id}`}
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 100 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="relative bg-bg max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col lg:flex-row border border-border"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-charcoal/80 hover:bg-gold hover:text-charcoal text-white flex items-center justify-center transition-colors font-bold"
        >
          ✕
        </button>

        {/* Gallery column */}
        <div className="lg:w-1/2 p-6 flex flex-col gap-4">
          <div className="h-80 md:h-[400px] overflow-hidden">
            <img
              src={activeThumb}
              alt={project.title}
              className="w-full h-full object-cover transition-opacity duration-300"
            />
          </div>
          {/* Thumbnails grid */}
          <div className="grid grid-cols-4 gap-2">
            {[project.image, ...project.thumbnails].map((thumb, idx) => (
              <button
                key={idx}
                onClick={() => setActiveThumb(thumb)}
                className={`h-20 overflow-hidden border-2 ${
                  activeThumb === thumb ? 'border-gold' : 'border-transparent hover:border-copper/40'
                }`}
              >
                <img src={thumb} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info Column */}
        <div className="lg:w-1/2 p-8 md:p-10 flex flex-col justify-between">
          <div>
            {/* Category badge */}
            <span className="inline-block bg-copper/10 border border-copper/30 text-copper font-barlow-condensed text-xs uppercase tracking-widest px-3 py-1 mb-4">
              {project.category}
            </span>

            <h2 className="font-bebas text-4xl text-charcoal leading-none tracking-wide mb-6">
              {project.title}
            </h2>

            {/* Metas table */}
            <div className="grid grid-cols-3 gap-4 border-y border-border/30 py-4 mb-6">
              <div>
                <span className="font-barlow-condensed text-[10px] text-text-muted uppercase tracking-wider block">
                  Budget estimatif
                </span>
                <span className="font-bebas text-lg text-gold font-bold">
                  {project.budget}
                </span>
              </div>
              <div className="border-x border-border/20 px-4">
                <span className="font-barlow-condensed text-[10px] text-text-muted uppercase tracking-wider block">
                  Surface
                </span>
                <span className="font-barlow text-sm font-bold text-charcoal">
                  {project.surface}
                </span>
              </div>
              <div className="px-4">
                <span className="font-barlow-condensed text-[10px] text-text-muted uppercase tracking-wider block">
                  Durée des travaux
                </span>
                <span className="font-barlow text-sm font-bold text-charcoal">
                  {project.duration}
                </span>
              </div>
            </div>

            <p className="font-barlow text-sm text-text-muted leading-relaxed mb-8">
              {project.desc}
            </p>
          </div>

          <div>
            {/* CTA action */}
            <a
              href={`https://wa.me/22900000000?text=Bonjour%2C%20je%20souhaite%20des%20informations%20sur%20un%20projet%20semblable%20%C3%A0%20%3A%20${encodeURIComponent(
                project.title
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-trapeze inline-block text-center w-full bg-gold hover:bg-copper text-charcoal hover:text-bg font-barlow-condensed text-sm font-bold uppercase tracking-widest py-4 transition-all duration-300"
            >
              Nous contacter pour un projet similaire
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
