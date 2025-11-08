import React from 'react';
import { motion } from 'framer-motion';
import WineCard from '@/components/WineCard';

const FeaturedWines = () => {
  const wines = [
    {
      id: 1,
      name: 'Rulandské šedé',
      year: '2022',
      type: 'Bílé víno',
      price: '320 Kč',
      description: 'Elegantní bílé víno s jemnou kyselinou a tóny citrusů',
      wineryName: 'Vinařství Horák',
      region: 'Velkopavlovická',
      rating: 4,
    },
    {
      id: 2,
      name: 'Frankovka',
      year: '2021',
      type: 'Červené víno',
      price: '380 Kč',
      description: 'Plné červené víno s tóny třešní a koření',
      wineryName: 'Vinařství Dvořák',
      region: 'Znojemská',
      rating: 5,
    },
    {
      id: 3,
      name: 'Ryzlink vlašský',
      year: '2023',
      type: 'Bílé víno',
      price: '290 Kč',
      description: 'Svěží bílé víno s ovocnou vůní a minerálními tóny',
      wineryName: 'Vinařství Starý Vrch',
      region: 'Mikulovská',
      rating: 5,
    }
  ];

  return (
    <section className="py-20 sm:py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-gold font-medium text-sm tracking-wider uppercase">
            Naše vína
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-burgundy mt-4 mb-6">
            Vybraná vína
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Objevte naši pečlivě vybranou kolekci prémiových vín
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {wines.map((wine, index) => (
            <motion.div
              key={wine.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <WineCard wine={wine} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedWines;