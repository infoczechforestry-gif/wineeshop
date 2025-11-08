import React, { useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart as ShoppingCartIcon, X, Plus, Minus, Trash2 } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { Button } from '@/components/ui/button';
import { initializeCheckout } from '@/api/EcommerceApi';
import { useToast } from '@/components/ui/use-toast';

const ShoppingCart = ({ isCartOpen, setIsCartOpen }) => {
  const { toast } = useToast();
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart, getTotalItems } = useCart();

  const totalItems = getTotalItems();

  const handleCheckout = useCallback(async () => {
    if (cartItems.length === 0) {
      toast({
        title: 'Váš košík je prázdný',
        description: 'Přidejte prosím produkty do košíku před pokračováním k pokladně.',
        variant: 'destructive',
      });
      return;
    }

    try {
      const items = cartItems.map(item => ({
        variant_id: item.variant.id,
        quantity: item.quantity,
      }));

      const successUrl = `${window.location.origin}/success`;
      const cancelUrl = window.location.href;

      const { url } = await initializeCheckout({ items, successUrl, cancelUrl });

      // clearCart is called in success page.
      window.location.href = url;
    } catch (error) {
      toast({
        title: 'Chyba pokladny',
        description: 'Vyskytl se problém při inicializaci pokladny. Zkuste to prosím znovu.',
        variant: 'destructive',
      });
    }
  }, [cartItems, clearCart, toast]);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 z-[100]"
          onClick={() => setIsCartOpen(false)}
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-burgundy font-serif">Nákupní košík ({totalItems})</h2>
              <Button onClick={() => setIsCartOpen(false)} variant="ghost" size="icon" className="text-gray-500 hover:bg-gray-100 hover:text-burgundy">
                <X />
              </Button>
            </div>
            <div className="flex-grow p-6 overflow-y-auto space-y-4 bg-gray-50/50">
              {cartItems.length === 0 ? (
                <div className="text-center text-gray-400 h-full flex flex-col items-center justify-center">
                  <ShoppingCartIcon size={48} className="mb-4 text-gray-300" />
                  <p className="text-lg">Váš košík je prázdný.</p>
                  <Button asChild className="mt-6" onClick={() => setIsCartOpen(false)}>
                    <Link to="/obchod">Pokračovat v nákupu</Link>
                  </Button>
                </div>
              ) : (
                cartItems.map(item => (
                  <div key={item.variant.id} className="flex items-start gap-4 bg-white p-4 rounded-lg border">
                    <img src={item.product.image || 'https://via.placeholder.com/100'} alt={item.product.title} className="w-24 h-24 object-cover rounded-md border" />
                    <div className="flex-grow">
                      <h3 className="font-bold text-gray-800">{item.product.title}</h3>
                      {item.variant.title !== "Default Title" && <p className="text-sm text-gray-500">{item.variant.title}</p>}
                       <p className="text-lg text-burgundy font-bold mt-1">
                        {item.variant.sale_price_formatted || item.variant.price_formatted}
                      </p>
                       <div className="flex items-center border border-gray-200 rounded-md w-fit mt-3">
                        <Button onClick={() => updateQuantity(item.variant.id, Math.max(1, item.quantity - 1))} size="sm" variant="ghost" className="px-2 h-8 text-gray-600 hover:bg-gray-100">-</Button>
                        <span className="px-3 text-gray-800 font-semibold">{item.quantity}</span>
                        <Button onClick={() => updateQuantity(item.variant.id, item.quantity + 1)} size="sm" variant="ghost" className="px-2 h-8 text-gray-600 hover:bg-gray-100">+</Button>
                      </div>
                    </div>
                    <Button onClick={() => removeFromCart(item.variant.id)} size="icon" variant="ghost" className="text-gray-400 hover:text-red-500 hover:bg-red-50 h-8 w-8 flex-shrink-0">
                      <Trash2 size={16} />
                    </Button>
                  </div>
                ))
              )}
            </div>
            {cartItems.length > 0 && (
              <div className="p-6 border-t border-gray-200 bg-white">
                <div className="flex justify-between items-center mb-4 text-gray-800">
                  <span className="text-lg font-medium">Celkem</span>
                  <span className="text-2xl font-bold">{getCartTotal()}</span>
                </div>
                <Button onClick={handleCheckout} size="lg" className="w-full h-14 text-lg">
                  Pokračovat k pokladně
                </Button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ShoppingCart;