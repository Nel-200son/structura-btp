import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';

export default function Contact() {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Form states
  const [formData, setFormData] = useState({
    nom: '',
    tel: '',
    typeProjet: '',
    budget: '',
    message: ''
  });

  const [focusedField, setFocusedField] = useState({
    nom: false,
    tel: false,
    message: false
  });

  // Calculate real-time business open status
  useEffect(() => {
    const checkOpenStatus = () => {
      const now = new Date();
      const day = now.getDay(); // 0 is Sunday, 6 is Saturday
      const hour = now.getHours();
      const minute = now.getMinutes();
      const currentTime = hour * 60 + minute; // Minutes since midnight

      if (day >= 1 && day <= 5) {
        // Mon-Fri: 8:00 to 18:00 (480 to 1080)
        return currentTime >= 480 && currentTime <= 1080;
      } else if (day === 6) {
        // Sat: 9:00 to 13:00 (540 to 780)
        return currentTime >= 540 && currentTime <= 780;
      }
      // Sunday is closed
      return false;
    };

    setIsOpen(checkOpenStatus());
    const interval = setInterval(() => {
      setIsOpen(checkOpenStatus());
    }, 60000); // refresh every minute

    return () => clearInterval(interval);
  }, []);

  const handleFocus = (field) => {
    setFocusedField(prev => ({ ...prev, [field]: true }));
  };

  const handleBlur = (field) => {
    setFocusedField(prev => ({ ...prev, [field]: false }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API request
    setTimeout(() => {
      setLoading(false);
      setFormSubmitted(true);
      setFormData({
        nom: '',
        tel: '',
        typeProjet: '',
        budget: '',
        message: ''
      });
    }, 2000);
  };

  const formContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const fieldVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  return (
    <>
      <Helmet>
        <title>Contactez-nous | STRUCTURA BTP</title>
        <meta name="description" content="Contactez STRUCTURA BTP à Cotonou, Bénin. Demande de devis gratuit pour travaux de bâtiment et génie civil. Formulaire en ligne rapide." />
        <link rel="canonical" href="https://structura-btp.com/contact" />
      </Helmet>

      {/* Hero Header */}
      <section className="pt-32 pb-16 bg-bg-alt border-b border-border/20">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <span className="font-barlow-condensed text-xs uppercase tracking-widest text-copper font-bold">
            Étude gratuite sous 48h
          </span>
          <h1 className="font-bebas text-5xl md:text-7xl text-charcoal mt-3">
            Contact & Devis
          </h1>
          <p className="font-barlow text-base text-text-muted max-w-md mx-auto mt-4">
            Une question ? Un projet de construction ? Remplissez notre formulaire ou joignez-nous directement par téléphone.
          </p>
        </div>
      </section>

      {/* Main Section */}
      <section className="py-24 bg-bg">
        <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Info Side (5 columns) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-12">
            <div>
              <span className="font-barlow-condensed text-xs uppercase tracking-widest text-copper font-bold block mb-4">
                Nos Coordonnées
              </span>
              <h2 className="font-bebas text-3xl md:text-4xl text-charcoal mb-8 tracking-wide">
                BUREAU D'ÉTUDES & DIRECTION
              </h2>

              <ul className="flex flex-col gap-6 font-barlow text-base text-charcoal">
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-surface flex items-center justify-center border border-border text-copper shrink-0">
                    {/* Location Icon */}
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                  </div>
                  <div>
                    <span className="font-barlow-condensed text-xs uppercase tracking-wider text-text-muted block">Adresse</span>
                    <p className="font-bold mt-0.5">Zone Industrielle, Akpakpa, Cotonou, Bénin</p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-surface flex items-center justify-center border border-border text-copper shrink-0">
                    {/* Phone Icon */}
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.824-1.802-5.194-4.174-7.007-7.007l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                    </svg>
                  </div>
                  <div>
                    <span className="font-barlow-condensed text-xs uppercase tracking-wider text-text-muted block">Téléphone</span>
                    <a href="tel:+22900000000" className="font-bold hover:text-gold transition-colors mt-0.5 block">+229 00 00 00 00</a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-surface flex items-center justify-center border border-border text-copper shrink-0">
                    {/* Mail Icon */}
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                    </svg>
                  </div>
                  <div>
                    <span className="font-barlow-condensed text-xs uppercase tracking-wider text-text-muted block">E-mail</span>
                    <a href="mailto:contact@structura-btp.com" className="font-bold hover:text-gold transition-colors mt-0.5 block">contact@structura-btp.com</a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-surface flex items-center justify-center border border-border text-copper shrink-0">
                    {/* Clock Icon */}
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <span className="font-barlow-condensed text-xs uppercase tracking-wider text-text-muted block">Horaires de bureau</span>
                    <p className="font-bold mt-0.5">Lun - Ven : 8h00 - 18h00 / Sam : 9h00 - 13h00</p>
                    {/* Real-time indicator */}
                    <div className="flex items-center gap-2 mt-2">
                      <span className={`w-2.5 h-2.5 rounded-full ${isOpen ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
                      <span className={`font-barlow-condensed text-xs font-bold uppercase tracking-wider ${isOpen ? 'text-green-600' : 'text-red-500'}`}>
                        {isOpen ? 'Ouvert maintenant' : 'Bureaux fermés'}
                      </span>
                    </div>
                  </div>
                </li>
              </ul>
            </div>

            {/* Maps integration */}
            <div className="w-full h-64 border border-border overflow-hidden">
              <iframe
                title="Structura BTP Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.235613303661!2d2.425345999999999!3d6.367615!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1023558f6e80b2ff%3A0xe5a3cbe6ee4c321d!2sCotonou!5e0!3m2!1sfr!2sbj!4v1700000000000!5m2!1sfr!2sbj"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Form Side (7 columns) */}
          <div className="lg:col-span-7 bg-bg-alt border border-border/80 p-8 md:p-12 shadow-sm">
            <span className="font-barlow-condensed text-xs uppercase tracking-widest text-copper font-bold block mb-4">
              Devis en ligne
            </span>
            <h2 className="font-bebas text-3xl md:text-4xl text-charcoal mb-8 tracking-wide">
              Soumettre Votre Projet
            </h2>

            {formSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-50 border border-green-200 text-green-800 p-8 text-center"
              >
                <svg className="w-12 h-12 text-green-600 mx-auto mb-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="font-bebas text-2xl mb-2">Message envoyé avec succès !</h3>
                <p className="font-barlow text-sm leading-relaxed">
                  Notre équipe de conseillers et techniciens étudie vos pièces. Vous recevrez une réponse ou un appel sous 48 heures.
                </p>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="btn-trapeze mt-6 bg-green-600 hover:bg-green-700 text-white font-barlow-condensed text-xs uppercase tracking-widest px-6 py-2.5 font-bold transition-all"
                >
                  Envoyer un autre message
                </button>
              </motion.div>
            ) : (
              <motion.form
                variants={formContainerVariants}
                initial="hidden"
                animate="visible"
                onSubmit={handleSubmit}
                className="flex flex-col gap-6"
              >
                {/* Nom avec Floating Label */}
                <motion.div variants={fieldVariants} className="relative w-full border-b border-border/80 pb-1">
                  <motion.label
                    animate={{
                      y: focusedField.nom || formData.nom ? -20 : 8,
                      scale: focusedField.nom || formData.nom ? 0.8 : 1,
                      color: focusedField.nom ? '#CFB53B' : '#8A8E91',
                    }}
                    className="absolute left-0 font-barlow text-sm origin-left pointer-events-none"
                  >
                    Nom Complet *
                  </motion.label>
                  <input
                    type="text"
                    required
                    value={formData.nom}
                    onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                    onFocus={() => handleFocus('nom')}
                    onBlur={() => handleBlur('nom')}
                    className="w-full bg-transparent border-none outline-none font-barlow text-sm pt-6 pb-2 text-charcoal"
                  />
                </motion.div>

                {/* Téléphone avec Floating Label */}
                <motion.div variants={fieldVariants} className="relative w-full border-b border-border/80 pb-1">
                  <motion.label
                    animate={{
                      y: focusedField.tel || formData.tel ? -20 : 8,
                      scale: focusedField.tel || formData.tel ? 0.8 : 1,
                      color: focusedField.tel ? '#CFB53B' : '#8A8E91',
                    }}
                    className="absolute left-0 font-barlow text-sm origin-left pointer-events-none"
                  >
                    Numéro de Téléphone *
                  </motion.label>
                  <input
                    type="tel"
                    required
                    value={formData.tel}
                    onChange={(e) => setFormData({ ...formData, tel: e.target.value })}
                    onFocus={() => handleFocus('tel')}
                    onBlur={() => handleBlur('tel')}
                    className="w-full bg-transparent border-none outline-none font-barlow text-sm pt-6 pb-2 text-charcoal"
                  />
                </motion.div>

                {/* Type de projet (select) */}
                <motion.div variants={fieldVariants} className="relative w-full border-b border-border/80 pb-1">
                  <label className="font-barlow text-xs text-text-muted block mb-1">Type de projet *</label>
                  <select
                    required
                    value={formData.typeProjet}
                    onChange={(e) => setFormData({ ...formData, typeProjet: e.target.value })}
                    className="w-full bg-transparent border-none outline-none font-barlow text-sm py-2 text-charcoal cursor-pointer"
                  >
                    <option value="" disabled>Sélectionner le type de construction</option>
                    <option value="residentiel">Construction Résidentielle</option>
                    <option value="commercial">Bâtiment Commercial</option>
                    <option value="industriel">Structure Industrielle</option>
                    <option value="genie_civil">Génie Civil / Ouvrage d'art</option>
                    <option value="renovation">Rénovation lourde</option>
                  </select>
                </motion.div>

                {/* Budget estimatif */}
                <motion.div variants={fieldVariants} className="relative w-full border-b border-border/80 pb-1">
                  <label className="font-barlow text-xs text-text-muted block mb-1">Budget estimatif (FCFA)</label>
                  <select
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full bg-transparent border-none outline-none font-barlow text-sm py-2 text-charcoal cursor-pointer"
                  >
                    <option value="" disabled>Sélectionner une fourchette de budget</option>
                    <option value="moins_50">Moins de 50 millions FCFA</option>
                    <option value="50_150">50 à 150 millions FCFA</option>
                    <option value="150_500">150 à 500 millions FCFA</option>
                    <option value="plus_500">Plus de 500 millions FCFA</option>
                  </select>
                </motion.div>

                {/* Message avec Floating Label */}
                <motion.div variants={fieldVariants} className="relative w-full border-b border-border/80 pb-1">
                  <motion.label
                    animate={{
                      y: focusedField.message || formData.message ? -20 : 8,
                      scale: focusedField.message || formData.message ? 0.8 : 1,
                      color: focusedField.message ? '#CFB53B' : '#8A8E91',
                    }}
                    className="absolute left-0 font-barlow text-sm origin-left pointer-events-none"
                  >
                    Détaillez votre demande... *
                  </motion.label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    onFocus={() => handleFocus('message')}
                    onBlur={() => handleBlur('message')}
                    className="w-full bg-transparent border-none outline-none font-barlow text-sm pt-6 pb-2 text-charcoal resize-none"
                  />
                </motion.div>

                {/* Submit button with loader */}
                <motion.button
                  variants={fieldVariants}
                  type="submit"
                  disabled={loading}
                  className="btn-trapeze inline-block text-center bg-gold hover:bg-copper text-charcoal hover:text-bg font-barlow-condensed text-base font-bold uppercase tracking-widest py-4 transition-all duration-300 shadow-md cursor-pointer mt-4"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-5 w-5 text-current" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Envoi en cours...
                    </span>
                  ) : 'Envoyer ma demande'}
                </motion.button>
              </motion.form>
            )}
          </div>
        </div>
      </section>

      {/* Certifications Block */}
      <section className="py-16 bg-bg-alt border-t border-border/20">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <span className="font-barlow-condensed text-xs uppercase tracking-widest text-text-muted font-bold block mb-8">
            Entreprise Qualifiée & Agréée
          </span>
          <div className="flex flex-wrap justify-center items-center gap-12 select-none">
            {/* Qualibat */}
            <motion.div
              whileHover={{ y: -5 }}
              className="border border-border bg-bg p-6 w-44 flex flex-col items-center justify-center shadow-sm"
            >
              <span className="font-bebas text-lg tracking-wider text-charcoal">QUALIBAT</span>
              <span className="font-barlow-condensed text-[10px] text-gold font-bold uppercase mt-1">Agréé depuis 2006</span>
            </motion.div>
            
            {/* RGE */}
            <motion.div
              whileHover={{ y: -5 }}
              className="border border-border bg-bg p-6 w-44 flex flex-col items-center justify-center shadow-sm"
            >
              <span className="font-bebas text-lg tracking-wider text-charcoal">RGE ÉCO ARTISAN</span>
              <span className="font-barlow-condensed text-[10px] text-gold font-bold uppercase mt-1">Efficacité Énergétique</span>
            </motion.div>

            {/* Décennale */}
            <motion.div
              whileHover={{ y: -5 }}
              className="border border-border bg-bg p-6 w-44 flex flex-col items-center justify-center shadow-sm"
            >
              <span className="font-bebas text-lg tracking-wider text-charcoal">GARANTIE DÉCENNALE</span>
              <span className="font-barlow-condensed text-[10px] text-gold font-bold uppercase mt-1">Ouvrages Assurés</span>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
