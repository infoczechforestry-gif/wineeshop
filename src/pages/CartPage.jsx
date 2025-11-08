import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, X, Lock, CreditCard, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';
import { useCart } from '@/hooks/useCart';
import { initializeCheckout } from '@/api/EcommerceApi';

const FREE_SHIPPING_THRESHOLD = 2000;

const CartPage = () => {
  const { items, updateItemQuantity, removeItem, getCartTotal, getTotalItems } = useCart();
  const [cartItems, setCartItems] = useState(items);
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    setCartItems(items);
    window.scrollTo(0, 0);
  }, [items]);

  const [coupon, setCoupon] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponError, setCouponError] = useState(false);
  
  const handleQuantityChange = (variantId, newQuantity) => {
    if (newQuantity < 1) return;
    updateItemQuantity(variantId, newQuantity);
  };

  const handleRemoveItem = (variantId) => {
    removeItem(variantId);
    toast({
        title: "Položka odstraněna z košíku",
        variant: "destructive",
    });
  };

  const handleApplyCoupon = () => {
    if (coupon.toUpperCase() === 'VESELY10') {
        setCouponApplied(true);
        setCouponError(false);
        toast({
            title: "Kupón úspěšně uplatněn!",
            description: "Získali jste slevu 10 %.",
            variant: "success",
        })
    } else {
        setCouponError(true);
        setCouponApplied(false);
         toast({
            title: "Neplatný kód kupónu",
            variant: "destructive",
        })
    }
  }

  const handleCheckout = useCallback(async () => {
    if (items.length === 0) {
      toast({
        title: 'Váš košík je prázdný',
        description: 'Přidejte prosím produkty do košíku před pokračováním k pokladně.',
        variant: 'destructive',
      });
      return;
    }

    try {
      const checkoutItems = items.map(item => ({
        variant_id: item.variant.id,
        quantity: item.quantity,
      }));

      const successUrl = `${window.location.origin}/success`;
      const cancelUrl = window.location.href;

      const { url } = await initializeCheckout({ items: checkoutItems, successUrl, cancelUrl });
      
      window.location.href = url;
    } catch (error) {
      toast({
        title: 'Chyba pokladny',
        description: 'Vyskytl se problém při inicializaci pokladny. Zkuste to prosím znovu.',
        variant: 'destructive',
      });
    }
  }, [items, toast]);


  const totalItems = useMemo(() => getTotalItems(), [getTotalItems]);
  const subtotal = useMemo(() => items.reduce((sum, item) => {
    const price = item.variant.sale_price_in_cents ?? item.variant.price_in_cents;
    return sum + (price || 0) * item.quantity;
  }, 0) / 100, [items]);

  const discount = couponApplied ? subtotal * 0.1 : 0;
  const totalAfterDiscount = subtotal - discount;
  const shippingCost = totalAfterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : 99;
  const total = totalAfterDiscount + shippingCost;
  const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - totalAfterDiscount);
  const freeShippingProgress = Math.min(100, (totalAfterDiscount / FREE_SHIPPING_THRESHOLD) * 100);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('cs-CZ', { style: 'currency', currency: 'CZK', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(price);
  }

  return (
    <>
      <Helmet>
        <title>Nákupní košík - Veselý Koštýř</title>
        <meta name="description" content="Váš nákupní košík s vybranými víny." />
      </Helmet>
      <div className="bg-gray-50 min-h-full">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="text-4xl sm:text-5xl font-bold text-burgundy text-center mb-4">Nákupní košík</h1>
            {cartItems.length > 0 && <p className="text-center text-gray-600 text-lg mb-12">Máte {totalItems} položek v košíku.</p>}
          </motion.div>

          {cartItems.length === 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-24">
                <ShoppingCart className="mx-auto h-24 w-24 text-gray-300 mb-6" />
              <h2 className="text-2xl font-semibold mb-4 text-gray-700">Váš košík je prázdný.</h2>
              <p className="text-gray-500 mb-8">Nevadí, pojďte objevit naše skvělá vína!</p>
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link to="/obchod">Prohlédnout vína</Link>
              </Button>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
              <div className="lg:col-span-2 space-y-6">
                {cartItems.map(item => (
                    <motion.div
                      key={item.variant.id}
                      layout
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 50, transition: { duration: 0.3 } }}
                      className="flex items-center gap-6 bg-white p-4 rounded-lg shadow-sm"
                    >
                      <img src={item.product.image || 'https://via.placeholder.com/100'} alt={item.product.title} className="w-24 h-24 object-cover rounded-md border" />

                      <div className="flex-grow">
                        <Link to={`/product/${item.product.id}`} className="font-bold text-burgundy hover:underline text-lg">{item.product.title}</Link>
                        {item.variant.title !== "Default Title" && <p className="text-sm text-gray-500">{item.variant.title}</p>}
                        <p className="text-md font-semibold text-gray-800 sm:hidden mt-2">{item.variant.sale_price_formatted || item.variant.price_formatted}</p>
                      </div>
                      <p className="hidden sm:block font-semibold text-gray-800 w-24 text-center">{item.variant.sale_price_formatted || item.variant.price_formatted}</p>
                      <div className="flex items-center border rounded-lg">
                        <Button variant="ghost" size="icon" className="h-10 w-10" onClick={() => handleQuantityChange(item.variant.id, item.quantity - 1)}><Minus className="w-4 h-4" /></Button>
                        <span className="w-12 text-center font-bold">{item.quantity}</span>
                        <Button variant="ghost" size="icon" className="h-10 w-10" onClick={() => handleQuantityChange(item.variant.id, item.quantity + 1)}><Plus className="w-4 h-4" /></Button>
                      </div>
                      <p className="font-bold text-burgundy w-28 text-right hidden md:block text-lg">{formatPrice((item.variant.sale_price_in_cents ?? item.variant.price_in_cents) * item.quantity / 100)}</p>
                      <Button variant="ghost" size="icon" className="text-gray-400 hover:text-red-500 hover:bg-red-50" onClick={() => handleRemoveItem(item.variant.id)}>
                        <X className="w-5 h-5" />
                      </Button>
                    </motion.div>
                ))}
              </div>

              <div className="lg:col-span-1 lg:sticky top-28">
                <div className="bg-white rounded-lg shadow-premium p-6">
                  <h2 className="text-2xl font-bold text-burgundy mb-6">Souhrn objednávky</h2>
                  <div className="space-y-4 text-gray-600">
                    <div className="flex justify-between"><span>Mezisoučet</span><span>{formatPrice(subtotal)}</span></div>
                    {couponApplied && <div className="flex justify-between text-green-600"><span>Sleva (10%)</span><span>-{formatPrice(discount)}</span></div>}
                    <div className="flex justify-between"><span>Doprava</span><span>{shippingCost === 0 ? 'Zdarma' : `${formatPrice(shippingCost)}`}</span></div>
                  </div>
                  <div className="mt-6 pt-6 border-t">
                    <div className="flex justify-between items-center font-bold text-xl"><span className="text-burgundy">Celkem</span><span className="text-burgundy">{formatPrice(total)}</span></div>
                  </div>
                  
                  {amountToFreeShipping > 0 && (
                    <div className="mt-6">
                      <p className="text-sm text-center text-gray-600 mb-2">Zbývá <span className="font-bold text-burgundy">{formatPrice(amountToFreeShipping)}</span> do dopravy zdarma!</p>
                      <div className="w-full bg-gray-200 rounded-full h-2.5"><motion.div className="bg-gold h-2.5 rounded-full" initial={{ width: 0 }} animate={{ width: `${freeShippingProgress}%` }} transition={{ duration: 0.5, ease: 'easeOut' }}></motion.div></div>
                    </div>
                  )}

                  <div className="mt-6">
                     <label htmlFor="discount" className="text-sm font-medium text-gray-700 block mb-2">Slevový kód</label>
                     <div className="flex gap-2">
                         <Input type="text" id="discount" placeholder="VESELY10" value={coupon} onChange={e => { setCoupon(e.target.value); setCouponError(false); }} className={couponError ? 'border-red-500 ring-red-500' : ''} />
                         <Button variant="outline" onClick={handleApplyCoupon}>Uplatnit</Button>
                     </div>
                     {couponError && <p className="text-red-500 text-sm mt-2">Neplatný kód.</p>}
                  </div>
                  
                  <Button size="lg" className="w-full mt-8" onClick={handleCheckout}>Pokračovat k platbě</Button>
                  <div className="flex items-center justify-center gap-4 mt-6 text-gray-500">
                    <div className="flex items-center gap-1.5"><Lock className="w-4 h-4" /><span className="text-xs">Bezpečná platba</span></div>
                    <div className="flex items-center gap-1.5"><CreditCard className="w-4 h-4" /><span className="text-xs">SSL Certifikát</span></div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CartPage;