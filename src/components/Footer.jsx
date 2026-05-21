import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "STRUCTURA BTP",
    "image": "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800",
    "@id": "https://structura-btp.com/#localbusiness",
    "url": "https://structura-btp.com",
    "telephone": "+22900000000",
    "email": "contact@structura-btp.com",
    "priceRange": "$$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Zone Industrielle",
      "addressLocality": "Cotonou",
      "addressCountry": "BJ"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "6.3676",
      "longitude": "2.4253"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday"
        ],
        "opens": "08:00",
        "closes": "18:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Saturday",
        "opens": "09:00",
        "closes": "13:00"
      }
    ],
    "sameAs": [
      "https://facebook.com/structurabtp",
      "https://instagram.com/structurabtp",
      "https://linkedin.com/company/structurabtp"
    ]
  };

  return (
    <footer className="bg-charcoal text-bg-alt pt-16 pb-8">
      {/* Schema JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        {/* Company Info */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <svg
              className="h-7 w-7 text-gold"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h5.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-7.5 2.727m0 15.273V5.727m0 0L5.25 9m0 12v-9"
              />
            </svg>
            <span className="font-bebas text-xl tracking-wider text-white">
              STRUCTURA<span className="text-gold">.BTP</span>
            </span>
          </div>
          <p className="font-barlow-condensed text-xs uppercase tracking-wider text-gold mb-3">
            Nous bâtissons vos ambitions
          </p>
          <p className="font-barlow text-sm text-text-muted leading-relaxed mb-6">
            Entreprise générale de bâtiment et travaux publics qualifiée Qualibat depuis 2006. Nous réalisons des chantiers de construction, rénovation et génie civil.
          </p>
          
          {/* Socials */}
          <div className="flex gap-4">
            {['facebook', 'instagram', 'linkedin', 'youtube'].map((social) => (
              <a
                key={social}
                href={`https://${social}.com`}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full border border-text-muted hover:border-gold hover:text-gold flex items-center justify-center transition-colors capitalize text-xs font-barlow"
              >
                {social.charAt(0)}
              </a>
            ))}
          </div>
        </div>

        {/* Services Links */}
        <div>
          <h4 className="font-barlow-condensed text-sm font-bold uppercase tracking-widest text-white mb-4">
            Nos Services
          </h4>
          <ul className="flex flex-col gap-2.5 font-barlow text-sm text-text-muted">
            <li><Link to="/services" className="hover:text-gold transition-colors">Gros Œuvre</Link></li>
            <li><Link to="/services" className="hover:text-gold transition-colors">Rénovation & Second Œuvre</Link></li>
            <li><Link to="/services" className="hover:text-gold transition-colors">Génie Civil</Link></li>
            <li><Link to="/services" className="hover:text-gold transition-colors">Terrassement</Link></li>
            <li><Link to="/services" className="hover:text-gold transition-colors">Aménagement Intérieur</Link></li>
            <li><Link to="/services" className="hover:text-gold transition-colors">Charpente & Toiture</Link></li>
          </ul>
        </div>

        {/* Realisations Links */}
        <div>
          <h4 className="font-barlow-condensed text-sm font-bold uppercase tracking-widest text-white mb-4">
            Nos Réalisations
          </h4>
          <ul className="flex flex-col gap-2.5 font-barlow text-sm text-text-muted">
            <li><Link to="/realisations" className="hover:text-gold transition-colors">Résidentiel</Link></li>
            <li><Link to="/realisations" className="hover:text-gold transition-colors">Commercial</Link></li>
            <li><Link to="/realisations" className="hover:text-gold transition-colors">Industriel</Link></li>
            <li><Link to="/realisations" className="hover:text-gold transition-colors">Infrastructures</Link></li>
          </ul>
        </div>

        {/* Contact Links */}
        <div>
          <h4 className="font-barlow-condensed text-sm font-bold uppercase tracking-widest text-white mb-4">
            Contact
          </h4>
          <ul className="flex flex-col gap-3 font-barlow text-sm text-text-muted">
            <li className="flex items-start gap-2">
              <span className="text-gold font-bold">A:</span>
              <span>Zone Industrielle, Cotonou, Bénin</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-gold font-bold">T:</span>
              <a href="tel:+22900000000" className="hover:text-gold transition-colors">+229 00 00 00 00</a>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-gold font-bold">E:</span>
              <a href="mailto:contact@structura-btp.com" className="hover:text-gold transition-colors">contact@structura-btp.com</a>
            </li>
            <li className="flex items-start gap-2 pt-2 border-t border-border/10 text-xs">
              <span className="text-gold font-bold">H:</span>
              <span>Lun - Ven : 8h00 - 18h00<br/>Sam : 9h00 - 13h00</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="mx-auto max-w-7xl px-6 pt-8 border-t border-border/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-barlow text-xs text-text-muted">
        <div>
          &copy; {new Date().getFullYear()} STRUCTURA BTP. Tous droits réservés.
        </div>
        <div className="flex gap-4">
          <a href="#" className="hover:text-gold transition-colors">Mentions Légales</a>
          <a href="#" className="hover:text-gold transition-colors">Politique de Confidentialité</a>
        </div>
      </div>
    </footer>
  );
}
