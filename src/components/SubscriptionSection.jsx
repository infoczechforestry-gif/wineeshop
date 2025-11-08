import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import { Check } from 'lucide-react';

const SubscriptionCard = ({ plan, isPopular }) => {
  const handleSelectPlan = () => {
    toast({
      title: "🚧 Výběr plánu zatím není implementován",
      description: `Brzy budeš moci vybrat plán ${plan.name}! 🚀`,
    });
  };

  return (
    <motion.div
      whileHover={{ y: -10, scale: 1.02 }}
      className={`relative flex flex-col p-8 border rounded-lg shadow-premium transition-all duration-300 h-full w-full ${
        isPopular ? 'bg-[#FFE5E5] border-burgundy' : 'bg-white border-gray-200'
      }`}
    >
      {isPopular && (
        <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-gold text-burgundy px-4 py-1 rounded-full text-sm font-bold shadow-lg">
          Nejoblíbenější
        </div>
      )}
      <div className="flex-grow pt-8">
        <h3 className="text-2xl font-bold text-burgundy mb-2">{plan.name}</h3>
        <p className="text-4xl font-bold text-burgundy mb-8">
          {plan.price} <span className="text-lg font-medium text-gray-500">/měsíc</span>
        </p>
        <ul className="space-y-4 mb-10">
          {plan.features.map((feature, index) => (
            <li key={index} className="flex items-center gap-3">
              <Check className="w-5 h-5 text-gold flex-shrink-0" />
              <span className="text-gray-700">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
      <Button
        onClick={handleSelectPlan}
        size="lg"
        variant={isPopular ? 'default' : 'secondary'}
        className="w-full font-bold mt-auto"
      >
        Vybrat
      </Button>
    </motion.div>
  );
};

const SubscriptionSection = () => {
  const plans = [
    {
      name: 'Malý Koštýř',
      price: '399 Kč',
      features: ['2 lahve měsíčně', '5% sleva na e-shop'],
      popular: false,
    },
    {
      name: 'Klasický Koštýř',
      price: '749 Kč',
      features: ['4 lahve měsíčně', '10% sleva na e-shop', 'Doprava zdarma'],
      popular: true,
    },
    {
      name: 'Velký Koštýř',
      price: '1099 Kč',
      features: ['6 lahví měsíčně', '15% sleva na e-shop', 'Doprava zdarma'],
      popular: false,
    },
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
          <h2 className="text-4xl sm:text-5xl font-bold font-serif text-burgundy">
            Pravidelné Víno Domů
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mt-4">
            Nechte se překvapit výběrem nejlepších moravských vín každý měsíc.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
          {plans.map((plan, index) => (
            <SubscriptionCard key={index} plan={plan} isPopular={plan.popular} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SubscriptionSection;