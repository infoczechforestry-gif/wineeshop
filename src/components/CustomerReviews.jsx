import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const reviews = [
  {
    name: 'Petr Novák',
    avatar: 'Man smiling in a city',
    text: 'Naprosto skvělý výběr moravských vín! Rychlé dodání a perfektní komunikace. Objednávám pravidelně a jsem vždy spokojen.',
    quote: 'Skvělý výběr moravských vín!',
  },
  {
    name: 'Jana Svobodová',
    avatar: 'Woman enjoying a glass of wine at a restaurant',
    text: 'Předplatné je geniální nápad. Každý měsíc se těším na nová vína, která bych sama nikdy neobjevila. Doporučuji!',
    quote: 'Předplatné je geniální nápad.',
  },
  {
    name: 'Tomáš Dvořák',
    avatar: 'Portrait of a happy man outdoors',
    text: 'Objednal jsem degustační balíček jako dárek a měl obrovský úspěch. Vína byla perfektně sladěná a balení luxusní.',
    quote: 'Obrovský úspěch!',
  },
];

const CustomerReviews = () => {
  return (
    <section className="bg-gray-50 py-20 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-burgundy">
            Co říkají naši zákazníci
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mt-4">
            Vaše spokojenost je pro nás největší odměnou. Podívejte se, jak si naše vína užíváte.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-white rounded-xl shadow-premium p-8 flex flex-col h-full"
            >
              <div className="flex mb-4" aria-label="Hodnocení 5 z 5 hvězdiček">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-gold fill-current" />
                ))}
              </div>
              <blockquote className="text-lg font-semibold text-burgundy mb-4 italic">
                “{review.quote}”
              </blockquote>
              <p className="text-gray-600 mb-6 flex-grow">{review.text}</p>
              <div className="flex items-center mt-auto">
                <div className="w-12 h-12 rounded-full overflow-hidden mr-4 bg-gray-100">
                  <img loading="lazy" class="w-full h-full object-cover" alt={`Fotka zákazníka ${review.name}`} src="https://images.unsplash.com/photo-1691398495617-18457fbf826d" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">{review.name}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CustomerReviews;