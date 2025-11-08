import React from 'react';
import WineCard from '@/components/WineCard';
import { motion } from 'framer-motion';

const bestsellers = [
  {
    id: 1,
    name: 'Pálava 2023',
    type: 'Bílé',
    year: '2023',
    wineryName: 'Vinařství Novák',
    region: 'Mikulovská',
    rating: 5,
    description: 'Nádherná Pálava s tóny tropického ovoce a medu. Zlatá medaile z Vinařských Litoměřic.',
    price: '349 Kč',
  },
  {
    id: 2,
    name: 'Frankovka 2021',
    type: 'Červené',
    year: '2021',
    wineryName: 'Vinařství Dvořák',
    region: 'Znojemská',
    rating: 4,
    description: 'Plná a kořenitá Frankovka s elegantní strukturou. Zrání v dubových sudech.',
    price: '289 Kč',
  },
  {
    id: 3,
    name: 'Ryzlink Vlašský',
    type: 'Bílé',
    year: '2022',
    wineryName: 'Vinařství Starý Vrch',
    region: 'Mikulovská',
    rating: 5,
    description: 'Svěží a minerální "vlašák" s typickou kyselinkou. Ideální k letnímu grilování.',
    price: '249 Kč',
  },
];

const Bestsellers = () => {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-extrabold font-serif text-burgundy">
            Naše Bestsellery
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Vína, která si naši zákazníci zamilovali. Ochutnejte to nejlepší z naší nabídky.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {bestsellers.map((wine, index) => (
             <motion.div
              key={wine.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <WineCard wine={wine} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Bestsellers;