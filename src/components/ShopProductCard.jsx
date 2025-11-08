import React, { useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Star, Heart, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '@/hooks/useCart';
import { cn } from '@/lib/utils';

const ShopProductCard = ({ product, view = 'grid', index, onWishlistClick }) => {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [isAdded, setIsAdded] = useState(false);

  const displayVariant = useMemo(() => product.variants?.[0], [product]);
  const hasSale = useMemo(() => displayVariant && displayVariant.sale_price_in_cents !== null, [displayVariant]);
  const displayPrice = useMemo(() => hasSale ? displayVariant.sale_price_formatted : displayVariant.price_formatted, [displayVariant, hasSale]);
  const originalPrice = useMemo(() => hasSale ? displayVariant.price_formatted : null, [displayVariant, hasSale]);
  
  const handleAddToCart = useCallback(async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (product.variants.length > 1) {
      navigate(`/product/${product.id}`);
      return;
    }

    try {
      await addToCart(product, displayVariant, 1, displayVariant.inventory_quantity);
      setIsAdded(true);
      toast({
        title: "✓ Přidáno do košíku!",
        description: `${product.title} byl přidán do vašeho košíku.`,
        variant: 'success'
      });
      setTimeout(() => setIsAdded(false), 2000);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: "Chyba při přidávání do košíku",
        description: error.message,
      });
    }
  }, [product, displayVariant, addToCart, toast, navigate]);


  const ratingStars = Array(5).fill(0).map((_, i) => (
    <Star key={i} className={`w-4 h-4 ${i < (product.rating || 4) ? 'text-gold fill-gold' : 'text-gray-300'}`} />
  ));
  
  const priceParts = displayPrice?.match(/(\d[\d\s,.]*)(\s?Kč)/) || ["", displayPrice, ""];


  if (view === 'list') {
    return (
      <motion.div
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.3, delay: index * 0.05 }}
        className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col sm:flex-row w-full mx-auto"
      >
        <div className="relative overflow-hidden sm:w-1/4">
          <Link to={`/product/${product.id}`} className="block">
            <div className="relative aspect-[3/4] sm:aspect-square bg-gray-50">
              <img loading="lazy" src={product.image} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt={product.title} />
            </div>
          </Link>
           {product.ribbon_text && (
            <div className="absolute top-0 left-0 bg-burgundy text-white text-xs font-bold px-3 py-1.5" style={{ borderRadius: '0 0 12px 0' }}>
              {product.ribbon_text}
            </div>
          )}
        </div>
        <div className="p-5 flex flex-col flex-grow sm:w-3/4">
          <div className="flex justify-between items-start">
            <div>
              <Link to={`/product/${product.id}`} className="block">
                <h3 className="text-xl font-bold text-gray-800 hover:text-burgundy">{product.title}</h3>
              </Link>
              <p className="text-md text-gray-500 mb-3">{product.subtitle}</p>
            </div>
            <Button onClick={(e) => {e.preventDefault(); e.stopPropagation(); onWishlistClick();}} variant="ghost" size="icon" className="w-10 h-10 flex-shrink-0 bg-white/90 backdrop-blur-sm rounded-full text-gray-500 hover:text-red-500 transition-all duration-300 hover:scale-110 shadow-md" aria-label="Přidat do seznamu přání">
                <Heart className="w-5 h-5"/>
            </Button>
          </div>
          <div className="flex items-center gap-1 my-4" aria-label={`Hodnocení ${product.rating || 4} z 5`}>
            {ratingStars}
            <span className="text-sm text-gray-400 ml-1">(12)</span>
          </div>
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description?.replace(/<[^>]*>/g, '') || 'Skvělé víno pro každou příležitost.'}</p>
          <div className="mt-auto flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
            <p className="text-3xl font-bold text-burgundy">{priceParts[1]}<span className="text-xl text-gray-500">{priceParts[2]}</span></p>
            <Button
              onClick={handleAddToCart}
              size="lg"
              className="h-[56px] text-base font-bold w-full sm:w-auto px-8 hover:scale-102 hover:bg-burgundy-dark transition-transform"
              variant={isAdded ? 'success' : 'default'}
              aria-label={`Přidat ${product.title} do košíku`}
            >
              {isAdded ? '✓ Přidáno!' : (
                <>
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Do košíku
                </>
              )}
            </Button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group flex flex-col w-full max-w-sm mx-auto"
    >
      <div className="relative overflow-hidden">
        <Link to={`/product/${product.id}`} className="block" aria-label={`Zobrazit detail produktu ${product.title}`}>
          <div className="relative aspect-[3/4] bg-gray-50">
            <img loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt={product.title} src={product.image} />
            
            <button
              onClick={(e) => { e.preventDefault(); toast({title: "Rychlý náhled již brzy!"})}}
              className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer"
              aria-label="Rychlý náhled produktu"
            >
              <div className="flex items-center gap-2 text-white font-bold py-2 px-4 rounded-full bg-white/20 backdrop-blur-sm">
                <Eye className="w-5 h-5" />
                <span>Rychlý náhled</span>
              </div>
            </button>
          </div>
        </Link>
        
        {product.ribbon_text && (
          <div className="absolute top-0 left-0 bg-burgundy text-white text-xs font-bold px-3 py-1.5" style={{ borderRadius: '0 0 12px 0' }}>
            {product.ribbon_text}
          </div>
        )}
        <Button onClick={(e) => {e.preventDefault(); e.stopPropagation(); onWishlistClick();}} variant="ghost" size="icon" className="absolute top-3 right-3 w-10 h-10 flex items-center justify-center bg-white/90 backdrop-blur-sm rounded-full text-gray-500 hover:text-red-500 transition-all duration-300 hover:scale-110 shadow-md" aria-label="Přidat do seznamu přání">
            <Heart className="w-5 h-5"/>
        </Button>
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <Link to={`/product/${product.id}`} className="block flex-grow" aria-label={`Zobrazit detail produktu ${product.title}`}>
            <h3 className="text-lg font-bold text-gray-800 truncate group-hover:text-burgundy">{product.title}</h3>
            <p className="text-sm text-gray-500 mb-3">{product.subtitle}</p>
        </Link>
        
        <div className="flex items-center gap-1 mb-4" aria-label={`Hodnocení ${product.rating || 4} z 5`}>
          {ratingStars}
          <span className="text-xs text-gray-400 ml-1">(12)</span>
        </div>

        <div className="mt-auto flex flex-col gap-4">
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold text-burgundy">{priceParts[1]}</span>
             <span className="text-lg text-gray-500 font-medium">{priceParts[2]}</span>
            {originalPrice && <span className="ml-2 text-gray-400 line-through">{originalPrice}</span>}
          </div>
          <Button
            onClick={handleAddToCart}
            size="lg"
            className="w-full h-14 text-base font-bold"
            variant={isAdded ? 'success' : 'default'}
            aria-label={`Přidat ${product.title} do košíku`}
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={isAdded ? "added" : "add"}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.2 }}
                className="flex items-center justify-center w-full"
              >
                {isAdded ? '✓ Přidáno!' : (
                  <>
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    Do košíku
                  </>
                )}
              </motion.span>
            </AnimatePresence>
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default ShopProductCard;