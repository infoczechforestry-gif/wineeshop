import React from 'react';
import { Facebook, Instagram, Mail, Phone, Clock, Wine } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';
import { Link } from 'react-router-dom';

const Footer = () => {
  const handleLinkClick = (feature) => {
    toast({
      title: `🚧 ${feature} zatím není implementováno`,
      description: "Tuto funkci můžeš požadovat v dalším promptu! 🚀",
    });
  };

  const footerLinks = [
    { name: 'Kategorie vín', feature: 'Stránka kategorií' },
    { name: 'Předplatné', path: '/predplatne' },
    { name: 'Hotové balíčky', path: '/balicky' },
    { name: 'O nás', path: '/o-nas' },
    { name: 'Obchodní podmínky', feature: 'Obchodní podmínky' }
  ];

  return (
    <footer className="bg-burgundy-dark text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          {/* Sloupec 1: O nás */}
          <div className="flex flex-col items-center md:items-start">
             <Link to="/" className="flex items-center gap-2 mb-4">
                <Wine className="w-8 h-8" />
                <span className="text-xl font-bold font-serif uppercase tracking-wider">
                  Veselý koštýř
                </span>
            </Link>
            <p className="text-white/80 leading-relaxed mb-6 max-w-xs">
              Nejlepší moravská vína na jednom místě.
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => handleLinkClick('Instagram')}
                className="w-10 h-10 bg-white/10 hover:bg-gold hover:text-burgundy-dark rounded-lg flex items-center justify-center transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </button>
              <button
                onClick={() => handleLinkClick('Facebook')}
                className="w-10 h-10 bg-white/10 hover:bg-gold hover:text-burgundy-dark rounded-lg flex items-center justify-center transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Sloupec 2: Odkazy */}
          <div>
            <h3 className="text-lg font-bold font-serif mb-4 text-gold tracking-wider">
              Odkazy
            </h3>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                 <li key={link.name}>
                   {link.path ? (
                     <Link to={link.path} className="text-white/80 hover:text-gold transition-colors duration-300">
                        {link.name}
                     </Link>
                   ) : (
                      <button
                        onClick={() => handleLinkClick(link.feature)}
                        className="text-white/80 hover:text-gold transition-colors duration-300"
                      >
                        {link.name}
                      </button>
                   )}
                 </li>
              ))}
            </ul>
          </div>

          {/* Sloupec 3: Kontakt */}
          <div>
             <h3 className="text-lg font-bold font-serif mb-4 text-gold tracking-wider">
              Kontakt
            </h3>
            <ul className="space-y-4">
              <li className="flex items-center justify-center md:justify-start gap-3">
                <Mail className="w-5 h-5 text-gold flex-shrink-0" />
                <a
                  href="mailto:info@veselykostyr.cz"
                  className="text-white/80 hover:text-gold transition-colors duration-300"
                >
                  info@veselykostyr.cz
                </a>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-3">
                <Phone className="w-5 h-5 text-gold flex-shrink-0" />
                <a
                  href="tel:+420123456789"
                  className="text-white/80 hover:text-gold transition-colors duration-300"
                >
                  +420 123 456 789
                </a>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-3">
                <Clock className="w-5 h-5 text-gold flex-shrink-0" />
                <span className="text-white/80">Po-Pá 9:00 - 17:00</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 mt-12 text-center">
          <p className="text-white/60 text-sm">
            Copyright © 2025 Veselý koštýř. Všechna práva vyhrazena.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;