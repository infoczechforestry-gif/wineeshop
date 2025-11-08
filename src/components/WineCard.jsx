import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import { Link } from 'react-router-dom';

const WineCard = ({ wine }) => {
  const handleAddToCart = (e) => {
    e.preventDefault();
    toast({
      title: "🚧 Košík zatím není implementován",
      description: "Tuto funkci můžeš požadovat v dalším promptu! 🚀",
    });
  };

  const ratingStars = Array(5).fill(0).map((_, i) => (
    <Star key={i} className={`w-4 h-4 ${i < wine.rating ? 'text-gold fill-gold' : 'text-gray-300 fill-gray-300'}`} />
  ));

  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -8 }}
      className="bg-white rounded-lg overflow-hidden shadow-premium hover:shadow-xl transition-all duration-300 h-full flex flex-col group"
    >
      <Link to={`/product/${wine.id}`} className="block">
        <div className="relative aspect-square bg-gray-100 flex items-center justify-center p-8">
          <img class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" alt={`${wine.name} - ${wine.type}`} src="https://images.unsplash.com/photo-1702776094996-b69ff093af4b" />
          <div className="absolute top-3 right-3 bg-white/80 p-1.5 rounded-full shadow-sm">
            <img className="w-8 h-8 object-contain" alt={wine.wineryName} src="https://images.unsplash.com/photo-1701802455189-799f001b3e98" />
          </div>
        </div>
      </Link>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center justify-between mb-3">
            <div className="bg-burgundy/10 text-burgundy text-xs font-bold px-3 py-1 rounded-full uppercase">
                {wine.region}
            </div>
            <div className="flex items-center gap-1">
                {ratingStars}
            </div>
        </div>
        
        <h3 className="text-xl font-serif font-bold text-burgundy mt-2">
          {wine.name}
        </h3>
        <p className="text-sm text-gray-500 mb-4">{wine.wineryName}</p>

        <p className="text-gray-600 mb-6 leading-relaxed text-sm flex-grow">
          {wine.description}
        </p>

        <div className="flex items-center justify-between mt-auto pt-5 border-t border-gray-100">
          <span className="text-xl font-bold text-burgundy">
            {wine.price}
          </span>
          <Button
            onClick={handleAddToCart}
            size="sm"
            className="bg-burgundy hover:bg-burgundy/90 text-white rounded-lg flex items-center gap-2 transition-all duration-300"
          >
            <ShoppingCart className="w-4 h-4" />
            Do košíku
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default WineCard;