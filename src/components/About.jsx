import React from 'react';
import { motion } from 'framer-motion';
import { Award, Heart, Grape } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: Grape,
      title: 'Tradiční výroba',
      description: 'Respektujeme tradice a používáme osvědčené metody vinařství'
    },
    {
      icon: Award,
      title: 'Prémiová kvalita',
      description: 'Každá láhev prochází přísnou kontrolou kvality'
    },
    {
      icon: Heart,
      title: 'S láskou k vínu',
      description: 'Víno je pro nás vášeň, kterou sdílíme s vámi'
    }
  ];

  return (
    <section className="py-20 sm:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-gold font-medium text-sm tracking-wider uppercase">
              O vinařství
            </span>
            <h2 className="text-4xl sm:text-5xl font-serif font-bold text-burgundy mt-4 mb-6">
              Náš příběh
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Vinařství Veselý Koštýř spojuje tradiční vinařské postupy s moderním 
              přístupem. Naše vína vznikají s láskou a respektem k přírodě.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              Každá láhev je výsledkem pečlivé práce a dlouholeté zkušenosti. 
              Věříme, že dobré víno dokáže vytvořit nezapomenutelné okamžiky.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex gap-6 p-6 bg-gray-50 rounded-lg hover:shadow-premium transition-all duration-300"
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-burgundy/10 rounded-lg flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-burgundy" aria-hidden="true" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-serif font-bold text-burgundy mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;