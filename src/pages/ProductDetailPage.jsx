import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { getProduct, getProductQuantities, getProducts } from '@/api/EcommerceApi';
import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/useCart';
import { useToast } from '@/components/ui/use-toast';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ShoppingCart, ArrowLeft, CheckCircle, Minus, Plus, XCircle, Star, MessageSquare, ZoomIn, Repeat, Gift, Calendar, Sparkles } from 'lucide-react';
import ShopProductCard from '@/components/ShopProductCard';
import ProductCardSkeleton from '@/components/ProductCardSkeleton';
import SubscriptionOptions from '@/components/SubscriptionOptions';

const ReviewStars = ({ rating, count }) => (
  <div className="flex items-center gap-2" aria-label={`Hodnocení ${rating} z 5 hvězdiček`}>
    <div className="flex">
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={20} className={i < rating ? 'text-gold fill-current' : 'text-gray-300'} />
      ))}
    </div>
    {count && <span className="text-gray-500 text-sm">({count} hodnocení)</span>}
  </div>
);

function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [recommendedProducts, setRecommendedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [currentImage, setCurrentImage] = useState(null);
  const [isAdded, setIsAdded] = useState(false);
  const [purchaseType, setPurchaseType] = useState('one-time'); // 'one-time' or 'subscription'

  const { addToCart } = useCart();
  const { toast } = useToast();

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchProductData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const [fetchedProduct, allProductsResponse] = await Promise.all([
            getProduct(id),
            getProducts({ limit: 5 })
        ]);

        const quantitiesResponse = await getProductQuantities({ fields: 'inventory_quantity', product_ids: [fetchedProduct.id] });
        const variantQuantityMap = new Map();
        quantitiesResponse.variants.forEach(variant => variantQuantityMap.set(variant.id, variant.inventory_quantity));
        
        const productWithQuantities = {
          ...fetchedProduct,
          variants: fetchedProduct.variants.map(variant => ({ ...variant, inventory_quantity: variantQuantityMap.get(variant.id) ?? variant.inventory_quantity }))
        };

        setProduct(productWithQuantities);
        setCurrentImage(productWithQuantities.image);
        
        if (productWithQuantities.variants?.length > 0) {
          setSelectedVariant(productWithQuantities.variants[0]);
        }
        
        setRecommendedProducts(allProductsResponse.products.filter(p => p.id !== fetchedProduct.id).slice(0, 4));

      } catch (err) {
        setError(err.message || 'Failed to load product');
      } finally {
        setLoading(false);
      }
    };
    fetchProductData();
  }, [id]);

  const handleAddToCart = useCallback(async (subscriptionDetails = null) => {
    if (product && selectedVariant) {
      try {
        const itemToAdd = {
          ...product,
          purchaseType: subscriptionDetails ? 'subscription' : 'one-time',
          subscriptionDetails: subscriptionDetails,
        };

        await addToCart(itemToAdd, selectedVariant, quantity, selectedVariant.inventory_quantity);
        setIsAdded(true);
        toast({
          title: "Přidáno do košíku! 🛒",
          description: `${quantity}x ${product.title} (${selectedVariant.title}) byl přidán do košíku.`,
          variant: 'success'
        });
        setTimeout(() => setIsAdded(false), 2000);
      } catch (error) {
        toast({ variant: "destructive", title: "Něco se pokazilo.", description: error.message });
      }
    }
  }, [product, selectedVariant, quantity, addToCart, toast]);

  const handleQuantityChange = useCallback((amount) => {
    setQuantity(prev => Math.max(1, prev + amount));
  }, []);

  const handleVariantChange = (variantId) => {
    const variant = product.variants.find(v => v.id === variantId);
    setSelectedVariant(variant);
    if(variant.image_url) {
      setCurrentImage(variant.image_url);
    }
  }

  const allImages = useMemo(() => {
    if (!product) return [];
    const images = new Set();
    if (product.image) images.add(product.image);
    product.images.forEach(img => images.add(img.url));
    product.variants.forEach(v => { if (v.image_url) images.add(v.image_url) });
    return Array.from(images);
  }, [product]);

  if (loading) return <ProductCardSkeleton view="detail" />;

  if (error || !product) {
    return (
      <div className="container mx-auto text-center py-20">
        <XCircle className="mx-auto h-16 w-16 text-red-400 mb-4" />
        <h1 className="text-2xl font-bold text-gray-800">Produkt se nepodařilo načíst</h1>
        <p className="text-gray-500 mt-2">{error}</p>
        <Button asChild className="mt-6"><Link to="/obchod">Zpět do obchodu</Link></Button>
      </div>
    );
  }

  const price = selectedVariant?.sale_price_formatted ?? selectedVariant?.price_formatted;
  const originalPrice = selectedVariant?.sale_price_formatted ? selectedVariant?.price_formatted : null;
  const isOutOfStock = selectedVariant?.manage_inventory && selectedVariant?.inventory_quantity <= 0;
  
  const structuredData = {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": product.title,
    "image": product.image,
    "description": product.description?.replace(/<[^>]*>/g, '') || product.title,
    "sku": selectedVariant?.sku || product.id,
    "mpn": product.id,
    "brand": {
      "@type": "Brand",
      "name": "Veselý Koštýř"
    },
    "offers": {
      "@type": "Offer",
      "url": window.location.href,
      "priceCurrency": selectedVariant?.currency_info?.code || "CZK",
      "price": (selectedVariant?.sale_price_in_cents ?? selectedVariant?.price_in_cents) / 100,
      "priceValidUntil": "2026-10-24",
      "availability": isOutOfStock ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
      "itemCondition": "https://schema.org/NewCondition"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.5",
      "reviewCount": "12"
    }
  };


  return (
    <>
      <Helmet>
        <title>{product.title} | Veselý Koštýř</title>
        <meta name="description" content={product.description?.substring(0, 160).replace(/<[^>]*>/g, '') || product.title} />
        <meta property="og:title" content={`${product.title} | Veselý Koštýř`} />
        <meta property="og:description" content={product.description?.substring(0, 160).replace(/<[^>]*>/g, '')} />
        <meta property="og:image" content={product.image} />
        <meta property="og:type" content="product" />
        <meta property="product:price:amount" content={(selectedVariant?.price_in_cents || 0) / 100} />
        <meta property="product:price:currency" content={selectedVariant?.currency_info?.code || "CZK"} />
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>
      <div className="bg-white">
        <div className="container mx-auto px-4 py-8 sm:py-12">
          <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}}>
            <Link to="/obchod" className="inline-flex items-center gap-2 text-burgundy hover:underline font-semibold mb-8">
              <ArrowLeft size={16} /> Zpět do obchodu
            </Link>
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
              <div className="flex flex-col-reverse md:flex-row gap-4">
                 {allImages.length > 1 && (
                  <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-x-hidden">
                    {allImages.slice(0, 5).map((imgUrl, index) => (
                      <button key={index} onClick={() => setCurrentImage(imgUrl)} className={`w-20 h-20 md:w-24 md:h-24 flex-shrink-0 rounded-xl overflow-hidden border-2 transition-all ${currentImage === imgUrl ? 'border-burgundy scale-105 shadow-md' : 'border-gray-200 hover:border-burgundy/50'}`} aria-label={`Zobrazit obrázek ${index + 1}`}>
                        <img loading="lazy" src={imgUrl} alt={`${product.title} náhled ${index + 1}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
                <div className="relative overflow-hidden rounded-2xl border bg-white shadow-sm group w-full">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentImage}
                      src={currentImage}
                      alt={product.title}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="w-full h-full min-h-[400px] md:min-h-[550px] object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </AnimatePresence>
                  <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm rounded-full p-2 cursor-pointer shadow-md" aria-label="Přiblížit obrázek">
                      <ZoomIn className="w-6 h-6 text-burgundy" />
                  </div>
                </div>
              </div>

              <div className="flex flex-col">
                <h1 className="text-4xl lg:text-5xl font-bold font-serif text-gray-900">{product.title}</h1>
                <div className="flex items-center gap-4 my-4">
                  <ReviewStars rating={4.5} count={12} />
                </div>
                
                <SubscriptionOptions 
                  product={product}
                  selectedVariant={selectedVariant}
                  quantity={quantity}
                  handleQuantityChange={handleQuantityChange}
                  handleAddToCart={handleAddToCart}
                  isAdded={isAdded}
                  isOutOfStock={isOutOfStock}
                />
                
                {product.variants.length > 1 && (
                  <div className="mt-8 pt-6 border-t">
                    <h3 className="text-base font-semibold text-gray-900 mb-3">Varianta: <span className="text-gray-600 font-normal">{selectedVariant.title}</span></h3>
                    <RadioGroup defaultValue={selectedVariant.id} onValueChange={handleVariantChange} className="flex flex-wrap gap-3" aria-label="Výběr varianty produktu">
                      {product.variants.map(variant => (
                        <div key={variant.id}>
                          <RadioGroupItem value={variant.id} id={`variant-${variant.id}`} className="sr-only"/>
                          <Label htmlFor={`variant-${variant.id}`} className="flex items-center justify-center rounded-lg border-2 px-5 py-3 text-base font-semibold hover:bg-accent cursor-pointer transition-colors [&:has([data-state=checked])]:border-burgundy [&:has([data-state=checked])]:bg-burgundy/5 [&:has([data-state=checked])]:text-burgundy">
                            {variant.title}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>
                )}
              </div>
            </div>
            
            <div className="mt-16 lg:mt-24">
                <Tabs defaultValue="description" className="w-full">
                  <TabsList className="grid w-full grid-cols-3 bg-gray-100 h-auto p-2 rounded-xl">
                    <TabsTrigger value="description" className="text-base font-semibold py-3">Popis</TabsTrigger>
                    <TabsTrigger value="specification" className="text-base font-semibold py-3">Specifikace</TabsTrigger>
                    <TabsTrigger value="reviews" className="text-base font-semibold py-3">Recenze</TabsTrigger>
                  </TabsList>
                  <TabsContent value="description" className="py-8 prose max-w-none text-gray-600">
                    <div dangerouslySetInnerHTML={{ __html: product.description || "<p>Pro tento produkt není k dispozici žádný popis.</p>" }} />
                  </TabsContent>
                  <TabsContent value="specification" className="py-8">
                      <Accordion type="single" collapsible className="w-full" defaultValue="item-1">
                        <AccordionItem value="item-1">
                          <AccordionTrigger className="text-lg font-semibold">O vinařství</AccordionTrigger>
                          <AccordionContent className="prose max-w-none">Informace o vinařství, odkud víno pochází. Tento text lze upravit v administraci produktu.</AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-2">
                          <AccordionTrigger className="text-lg font-semibold">Charakteristika</AccordionTrigger>
                          <AccordionContent>
                            <ul className="list-disc pl-5 space-y-1 text-gray-600">
                                <li><strong>Barva:</strong> Bílé</li>
                                <li><strong>Typ:</strong> Suché</li>
                                <li><strong>Oblast:</strong> Morava</li>
                                <li><strong>Ročník:</strong> 2023</li>
                            </ul>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                  </TabsContent>
                  <TabsContent value="reviews" className="py-8">
                     <div className="max-w-4xl mx-auto">
                        <h3 className="text-2xl font-bold font-serif text-center mb-8">Hodnocení a recenze</h3>
                        <div className="space-y-8">
                            {/* Mock reviews */}
                            <div className="border-b pb-6">
                                <ReviewStars rating={5} />
                                <p className="font-semibold my-2">Jana N. <span className="text-gray-400 font-normal">- před 2 dny</span></p>
                                <p className="text-gray-600">Naprosto skvělé víno, rychlé dodání. Doporučuji!</p>
                            </div>
                            <div className="border-b pb-6">
                                <ReviewStars rating={4} />
                                <p className="font-semibold my-2">Petr S. <span className="text-gray-400 font-normal">- před týdnem</span></p>
                                <p className="text-gray-600">Výborná chuť, jen balení bylo trochu poškozené. Ale víno super.</p>
                            </div>
                        </div>
                        <div className="text-center mt-10">
                            <Button variant="outline" size="lg" onClick={() => toast({ title: 'Tato funkce bude brzy dostupná!', variant: 'default' })}>
                                <MessageSquare className="mr-2 h-5 w-5"/> Napsat recenzi
                            </Button>
                        </div>
                     </div>
                  </TabsContent>
                </Tabs>
            </div>

          </motion.div>
        </div>
      </div>
      
      {/* Recommended Products Section */}
      <div className="bg-gray-50 py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold font-serif text-center mb-12">Mohlo by se vám také líbit</h2>
          {loading ? (
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {Array.from({ length: 4 }).map((_, i) => <ProductCardSkeleton key={i} view="grid" />)}
             </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
              {recommendedProducts.map((p, i) => <ShopProductCard key={p.id} product={p} index={i} view="grid" onWishlistClick={() => {}} />)}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default ProductDetailPage;