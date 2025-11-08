import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Truck, Wine, Store } from 'lucide-react';

const Hero = () => {
  const trustBadges = [
    { icon: Truck, text: 'Doprava do 48h' },
    { icon: Wine, text: '200+ vín' },
    { icon: Store, text: '50+ vinařství' },
  ];

  return (
    <section className="relative bg-gray-900 text-white flex items-center justify-center min-h-[450px] md:min-h-[550px] overflow-hidden mx-4 sm:mx-8 lg:mx-16 mt-8 rounded-3xl">
      <div className="absolute inset-0 z-0 rounded-3xl overflow-hidden">
        <img loading="lazy" class="w-full h-full object-cover" alt="Elegantní láhve vína naaranžované na pozadí vinice při západu slunce" src="https://images.unsplash.com/photo-1672794568473-c1c535b64a8c" />
        <div className="absolute inset-0 bg-gradient-to-r from-burgundy/60 via-burgundy/40 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl text-left">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-[32px] sm:text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight shadow-text">
              Nejlepší Moravská Vína na Jednom Místě
            </h1>
            <p className="text-lg sm:text-xl text-white/90 mb-10 max-w-xl leading-relaxed">
              200+ vín z 50+ vinařství přímo k vám domů. Objevte poklady moravských vinic.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="w-full sm:w-auto"
          >
            <Button
              asChild
              size="lg"
              className="bg-gold hover:bg-gold/90 text-burgundy font-bold shadow-premium hover:shadow-xl w-full sm:min-w-[200px] h-14 text-lg"
            >
              <Link to="/obchod">Objevit Vína</Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-16 flex flex-col sm:flex-row gap-8 sm:gap-12"
          >
            {trustBadges.map((badge, index) => (
              <div
                key={index}
                className="flex flex-col items-center p-4 rounded-xl bg-white/10 backdrop-blur-sm"
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-white mb-2">
                  <badge.icon className="w-6 h-6 text-gold" aria-hidden="true" />
                </div>
                <span className="font-medium text-white text-center text-sm">{badge.text}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;