import React from 'react';
import { motion } from 'framer-motion';
import { toast } from '@/components/ui/use-toast';
import { MapPin } from 'lucide-react';

const regions = [
  { name: 'Znojemská', position: 'top-1/4 left-1/4', color: 'bg-burgundy/60' },
  { name: 'Mikulovská', position: 'top-1/2 left-1/3 -translate-y-1/2', color: 'bg-burgundy/70' },
  { name: 'Velkopavlovická', position: 'top-1/3 right-1/3', color: 'bg-burgundy/80' },
  { name: 'Slovácká', position: 'bottom-1/4 right-1/4', color: 'bg-burgundy/90' },
];

const RegionPin = ({ region }) => {
  const handleRegionClick = () => {
    toast({
      title: `🚧 Stránka regionu ${region.name} zatím není dostupná`,
      description: "Tuto funkci můžeš požadovat v dalším promptu! 🚀",
    });
  };

  return (
    <motion.div
      className={`absolute ${region.position} transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group`}
      onClick={handleRegionClick}
      whileHover={{ scale: 1.1 }}
    >
      <div className="relative flex flex-col items-center">
        <MapPin className="w-16 h-16 text-burgundy/70 drop-shadow-lg group-hover:text-burgundy transition-colors duration-300" />
        <span className="absolute -bottom-4 bg-white/90 text-burgundy font-semibold px-3 py-1 rounded-full shadow-md text-sm whitespace-nowrap">
          {region.name}
        </span>
      </div>
    </motion.div>
  );
};


const MoraviaMap = () => {
  return (
    <section className="py-20 sm:py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-burgundy">
            Vyberte region a objevte místní vína
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mt-4">
            Každá oblast Moravy má svůj jedinečný charakter. Kterou ochutnáte jako první?
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative max-w-4xl mx-auto aspect-[4/3]"
        >
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1542442418-45404d9c3905" 
              alt="Ilustrovaná mapa Moravy s vyznačenými vinařskými regiony"
              className="w-full h-full object-contain opacity-10 filter grayscale contrast-125"
            />
             <div className="absolute inset-0 bg-gradient-to-t from-gray-50 via-gray-50/50 to-transparent"></div>
          </div>
          
          <div className="relative w-full h-full">
            {regions.map(region => (
              <RegionPin key={region.name} region={region} />
            ))}
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default MoraviaMap;