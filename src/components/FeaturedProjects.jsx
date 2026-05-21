import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const featuredProjects = [
  {
    id: 1,
    title: 'Immeuble R+4 Horizon',
    location: 'Cotonou, Bénin',
    category: 'Résidentiel',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800',
    gridClass: 'col-span-1 lg:col-span-2 h-[400px] lg:h-[500px]'
  },
  {
    id: 2,
    title: 'Pont Routier Ouidah',
    location: 'Ouidah, Bénin',
    category: 'Infrastructure',
    image: 'https://images.unsplash.com/photo-1722626081657-9aa675e8f97d?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0',
    gridClass: 'col-span-1 h-[400px] lg:h-[500px]'
  },
  {
    id: 3,
    title: 'Complexe Tertiaire Marina',
    location: 'Cotonou, Bénin',
    category: 'Commercial',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800',
    gridClass: 'col-span-1 lg:col-span-3 h-[400px]'
  }
];

export default function FeaturedProjects() {
  return (
    <section className="py-24 bg-bg">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="font-barlow-condensed text-xs uppercase tracking-widest text-copper font-bold">
              Notre Portefeuille
            </span>
            <h2 className="font-bebas text-4xl md:text-6xl text-charcoal mt-2">
              Réalisations Phares
            </h2>
          </div>
          <Link
            to="/realisations"
            className="btn-trapeze inline-block border-2 border-copper text-copper hover:bg-copper hover:text-bg font-barlow-condensed text-sm font-bold uppercase tracking-widest px-6 py-2.5 transition-all duration-300"
          >
            Tous nos projets
          </Link>
        </div>

        {/* Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project) => (
            <motion.div
              key={project.id}
              className={`relative overflow-hidden group shadow-md ${project.gridClass}`}
              whileHover={{ scale: 0.99 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.4, type: 'spring', stiffness: 300 }}
            >
              {/* Image */}
              <motion.img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                loading="lazy"
              />

              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-90" />

              {/* Badges and Info */}
              <div className="absolute inset-0 p-8 flex flex-col justify-between z-10 pointer-events-none">
                <div>
                  <span className="bg-gold text-charcoal font-barlow-condensed text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded">
                    {project.category}
                  </span>
                </div>

                <div className="pointer-events-auto">
                  <span className="font-barlow-condensed text-xs text-gold uppercase tracking-wider block mb-1">
                    {project.location}
                  </span>
                  <h3 className="font-bebas text-3xl text-white tracking-wide mb-4">
                    {project.title}
                  </h3>
                  
                  {/* Button trigger */}
                  <Link
                    to="/realisations"
                    className="inline-flex items-center gap-2 text-xs font-barlow-condensed uppercase tracking-widest text-gold group-hover:text-white transition-colors"
                  >
                    <span>Voir le projet</span>
                    <span className="transform translate-x-0 group-hover:translate-x-1 transition-transform">&rarr;</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
