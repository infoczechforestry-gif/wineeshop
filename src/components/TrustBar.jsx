import React from 'react';
import { motion } from 'framer-motion';
import { Check, Truck, Wine, Lock } from 'lucide-react';

const trustItems = [
  {
    icon: Check,
    line1: 'Dodání do 48 hodin',
    line2: 'Rychlá přeprava',
  },
  {
    icon: Truck,
    line1: 'Doprava zdarma',
    line2: 'nad 2000 Kč',
  },
  {
    icon: Wine,
    line1: '100% originální vína',
    line2: 'Přímo od vinařů',
  },
  {
    icon: Lock,
    line1: 'Bezpečná platba',
    line2: 'SSL šifrování',
  },
];

const TrustBar = () => {
  return (
    <section className="bg-[#F8F8F8] py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-16">
          {trustItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center flex flex-col items-center"
            >
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <item.icon className="w-12 h-12 md:w-16 md:h-16 text-gold mb-4" strokeWidth={1.5} />
              </motion.div>
              <p className="font-bold text-lg text-[#2C2C2C]">{item.line1}</p>
              <p className="text-sm text-[#6B6B6B] mt-1">{item.line2}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBar;