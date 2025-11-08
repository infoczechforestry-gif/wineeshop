import React, { useCallback, useMemo, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Loader2, Heart } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { useToast } from '@/components/ui/use-toast';
import { getProducts, getProductQuantities } from '@/api/EcommerceApi';
import { cn } from '@/lib/utils';

const placeholderImage = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZThlOGU4Ii8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJzYW5zLXNlcmlmIiBmb250LXNpemU9IjI0cHgiIGZpbGw9IiM5ZDliYTAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIwLjNlbSI+🍷PC90ZXh0Pgo8L3N2Zz4=";

const ProductCardSkeleton = ({ view }) => (
  <div className={cn("rounded-2xl bg-white shadow-lg overflow-hidden animate-pulse", view === 'list' && 'grid grid-cols-3 gap-6 items-center')}>
    <div className={cn("bg-gray-200", view === 'grid' ? 'h-64' : 'h-full col-span-1 rounded-lg')}></div>
    <div className={cn("p-6", view === 'list' && 'col-span-2')}>
      <div className="h-6 w-3/4 bg-gray-200 rounded mb-4"></div>
      <div className="h-4 w-1/2 bg-gray-200 rounded mb-6"></div>
      <div className="h-10 w-1/3 bg-gray-200 rounded mb-6"></div>
      <div className="h-14 w-full bg-gray-200 rounded-xl"></div>
    </div>
  </div>
);

const ProductCard = ({ product, index, view, onWishlistClick }) => {
  const { addToCart } = useCart();
  const { toast } = useToast();
  const navigate = useNavigate();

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
      toast({
        title: "Přidáno do košíku! 🛒",
        description: `${product.title} byl přidán do vašeho košíku.`,
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: "Chyba při přidávání do košíku",
        description: error.message,
      });
    }
  }, [product, displayVariant, addToCart, toast, navigate]);

  const priceParts = displayPrice?.match(/(\d[\d\s,.]*)(\s?Kč)/) || ["", displayPrice, ""];

  if(view === 'list') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.05 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center bg-white p-6 rounded-2xl border shadow-sm hover:shadow-lg transition-shadow duration-300"
      >
        <Link to={`/product/${product.id}`} className="md:col-span-1">
          <img
            src={product.image || placeholderImage}
            alt={product.title}
            className="w-full h-48 object-cover rounded-lg"
          />
        </Link>
        <div className="md:col-span-2 flex flex-col justify-between h-full">
          <div>
            <Link to={`/product/${product.id}`}><h3 className="text-xl font-bold text-gray-800 hover:text-burgundy">{product.title}</h3></Link>
            <p className="text-sm text-gray-500 mt-1">{product.subtitle || 'Skvělé víno pro každou příležitost'}</p>
          </div>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mt-4">
             <div className="text-3xl font-bold text-burgundy mb-4 sm:mb-0">
              {priceParts[1]}<span className="text-xl text-gray-500">{priceParts[2]}</span>
            </div>
            <Button onClick={handleAddToCart} className="w-full sm:w-auto h-12 text-base px-6">
              <ShoppingCart className="mr-2 h-5 w-5" /> Přidat do košíku
            </Button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      layout
      className="bg-white rounded-2xl border shadow-sm overflow-hidden group flex flex-col"
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative">
          <img
            src={product.image || placeholderImage}
            alt={product.title}
            className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {product.ribbon_text && (
            <div className="absolute top-0 left-0 bg-burgundy text-white text-xs font-bold px-4 py-1.5 rounded-br-xl">
              {product.ribbon_text}
            </div>
          )}
          <Button onClick={(e) => {e.preventDefault(); e.stopPropagation(); onWishlistClick();}} variant="ghost" size="icon" className="absolute top-3 right-3 bg-white/80 backdrop-blur-sm text-gray-500 hover:bg-white hover:text-red-500 w-10 h-10 rounded-full shadow-md transition-all duration-300">
             <Heart className="w-5 h-5"/>
          </Button>
        </div>
      </Link>
      <div className="p-5 flex flex-col flex-grow">
        <Link to={`/product/${product.id}`} className="flex-grow">
          <h3 className="text-lg font-bold text-gray-800 truncate group-hover:text-burgundy">{product.title}</h3>
          <p className="text-sm text-gray-500 h-10">{product.subtitle || 'Skvělé víno pro každou příležitost'}</p>
        </Link>
        <div className="mt-4 mb-5">
           <span className="text-3xl font-bold text-burgundy">{priceParts[1]}</span>
           <span className="text-xl text-gray-500 font-medium">{priceParts[2]}</span>
           {originalPrice && <span className="ml-3 text-gray-400 line-through">{originalPrice}</span>}
        </div>
        <Button onClick={handleAddToCart} size="lg" className="w-full h-14 text-base font-bold">
          <ShoppingCart className="mr-2 h-5 w-5" /> Přidat do košíku
        </Button>
      </div>
    </motion.div>
  );
};


const ProductsList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProductsWithQuantities = async () => {
      try {
        setLoading(true);
        setError(null);

        const productsResponse = await getProducts();

        if (productsResponse.products.length === 0) {
          setProducts([]);
          return;
        }

        const productIds = productsResponse.products.map(product => product.id);

        const quantitiesResponse = await getProductQuantities({
          fields: 'inventory_quantity',
          product_ids: productIds
        });

        const variantQuantityMap = new Map();
        quantitiesResponse.variants.forEach(variant => {
          variantQuantityMap.set(variant.id, variant.inventory_quantity);
        });

        const productsWithQuantities = productsResponse.products.map(product => ({
          ...product,
          variants: product.variants.map(variant => ({
            ...variant,
            inventory_quantity: variantQuantityMap.get(variant.id) ?? variant.inventory_quantity
          }))
        }));

        setProducts(productsWithQuantities);
      } catch (err) {
        setError(err.message || 'Failed to load products');
      } finally {
        setLoading(false);
      }
    };

    fetchProductsWithQuantities();
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, index) => <ProductCardSkeleton key={index} view="grid"/>)}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-500 p-8 bg-red-50 rounded-lg">
        <p>Chyba při načítání produktů: {error}</p>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center text-gray-500 p-8 bg-gray-50 rounded-lg">
        <p>Momentálně nejsou dostupné žádné produkty.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-x-10 gap-y-12">
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} index={index} view="grid" onWishlistClick={() => {}} />
      ))}
    </div>
  );
};

export default ProductsList;