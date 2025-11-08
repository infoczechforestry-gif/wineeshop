import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ShoppingCart, CheckCircle, Minus, Plus, Repeat, Gift, Calendar, Sparkles, BadgePercent, Truck, Star, XCircle, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from '@/components/ui/use-toast';

const CountUp = ({ end, duration = 1.5 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const endValue = parseInt(end, 10);
    if (start === endValue) return;

    let startTime = null;
    const animateCount = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      setCount(Math.floor(progress * (endValue - start) + start));
      if (progress < 1) {
        requestAnimationFrame(animateCount);
      }
    };
    requestAnimationFrame(animateCount);
  }, [end, duration]);

  return <span>{count}</span>;
};

const SubscriptionOptions = ({ product, selectedVariant, quantity, handleQuantityChange, handleAddToCart, isAdded, isOutOfStock }) => {
  const [purchaseType, setPurchaseType] = useState('one-time');
  const [frequency, setFrequency] = useState('monthly');
  const [isGift, setIsGift] = useState(false);

  const frequencies = {
    monthly: { label: 'Každý měsíc', discount: 15 },
    bimonthly: { label: 'Každé 2 měsíce', discount: 10 },
    quarterly: { label: 'Každé 3 měsíce', discount: 5 },
  };

  const basePrice = selectedVariant?.price_in_cents || 0;
  const oneTimePrice = basePrice * quantity;
  const subscriptionDiscount = frequencies[frequency].discount;
  const subscriptionPrice = oneTimePrice * (1 - subscriptionDiscount / 100);
  const savings = oneTimePrice - subscriptionPrice;

  const handleSubscribe = () => {
    const subscriptionDetails = {
      frequency: frequency,
      discount: subscriptionDiscount,
      isGift: isGift,
    };
    handleAddToCart(subscriptionDetails);
  };

  const benefits = [
    { icon: BadgePercent, text: 'Exkluzivní slevy' },
    { icon: Truck, text: 'Doprava zdarma' },
    { icon: Star, text: 'Věrnostní odměny' },
  ];

  const faqs = [
    { q: "Jak funguje platba?", a: "Platba probíhá automaticky z vaší karty před každou zásilkou." },
    { q: "Mohu předplatné zrušit?", a: "Ano, předplatné můžete kdykoliv bezplatně zrušit ve svém profilu." },
    { q: "Co když nebudu doma?", a: "Můžete snadno přeskočit dodávku nebo změnit doručovací adresu." },
  ];

  return (
    <div className="mt-6 space-y-6">
      <div className="bg-gray-50 rounded-2xl p-5 border-2 border-transparent data-[state=active]:border-gold transition-all" data-state={purchaseType === 'subscription' ? 'active' : 'inactive'}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Repeat className="w-6 h-6 text-burgundy" />
            <Label htmlFor="purchase-type-toggle" className="text-lg font-bold text-burgundy cursor-pointer">
              Předplatit a ušetřit {frequencies[frequency].discount}%
            </Label>
          </div>
          <Switch
            id="purchase-type-toggle"
            checked={purchaseType === 'subscription'}
            onCheckedChange={(checked) => setPurchaseType(checked ? 'subscription' : 'one-time')}
            aria-label="Přepnout na předplatné"
          />
        </div>
        <AnimatePresence>
          {purchaseType === 'subscription' && (
            <motion.div
              initial={{ height: 0, opacity: 0, marginTop: 0 }}
              animate={{ height: 'auto', opacity: 1, marginTop: '24px' }}
              exit={{ height: 0, opacity: 0, marginTop: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="space-y-6">
                <div>
                  <Label className="font-semibold text-gray-700">Frekvence doručení:</Label>
                  <RadioGroup value={frequency} onValueChange={setFrequency} className="mt-3 grid grid-cols-3 gap-3">
                    {Object.entries(frequencies).map(([key, { label, discount }]) => (
                      <div key={key}>
                        <RadioGroupItem value={key} id={key} className="sr-only" />
                        <Label htmlFor={key} className="flex flex-col items-center justify-center rounded-lg border-2 p-3 text-sm cursor-pointer transition-colors [&:has([data-state=checked])]:border-burgundy [&:has([data-state=checked])]:bg-burgundy/5">
                          <span className="font-bold">{label}</span>
                          <span className="text-burgundy">Ušetříte {discount}%</span>
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                <div className="bg-white rounded-lg p-4 text-center">
                  <p className="text-gray-600">Vaše úspora s předplatným:</p>
                  <p className="text-3xl font-bold text-green-600">
                    <CountUp end={savings / 100} /> Kč
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <Checkbox id="is-gift" checked={isGift} onCheckedChange={setIsGift} />
                  <Label htmlFor="is-gift" className="flex items-center gap-2 text-gray-700 cursor-pointer"><Gift className="w-5 h-5 text-gold"/> Chci předplatné darovat</Label>
                </div>

                <div className="grid grid-cols-3 gap-4 text-center">
                  {benefits.map(b => (
                    <div key={b.text} className="flex flex-col items-center gap-1">
                      <b.icon className="w-6 h-6 text-gold" />
                      <span className="text-xs text-gray-600">{b.text}</span>
                    </div>
                  ))}
                </div>

                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="faq">
                    <AccordionTrigger>Časté dotazy</AccordionTrigger>
                    <AccordionContent>
                      {faqs.map(faq => (
                        <div key={faq.q} className="mb-2">
                          <p className="font-semibold">{faq.q}</p>
                          <p className="text-gray-600 text-sm">{faq.a}</p>
                        </div>
                      ))}
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="pt-6 border-t">
        <div className="flex items-center gap-4 mb-5">
          <p className="font-semibold text-lg" id="quantity-label">Množství:</p>
          <div className="flex items-center border border-gray-300 rounded-full p-1" role="group" aria-labelledby="quantity-label">
            <Button onClick={() => handleQuantityChange(-1)} variant="ghost" size="icon" className="rounded-full h-10 w-10 text-gray-600 hover:bg-gray-100" aria-label="Snížit množství o jedna"><Minus size={16} /></Button>
            <span className="w-12 text-center font-bold text-gray-800 text-lg" aria-live="polite">{quantity}</span>
            <Button onClick={() => handleQuantityChange(1)} variant="ghost" size="icon" className="rounded-full h-10 w-10 text-gray-600 hover:bg-gray-100" aria-label="Zvýšit množství o jedna"><Plus size={16} /></Button>
          </div>
        </div>
        <Button
          onClick={purchaseType === 'one-time' ? () => handleAddToCart() : handleSubscribe}
          size="lg"
          className={cn("w-full h-16 text-lg relative overflow-hidden", purchaseType === 'subscription' && "animate-pulse-slow")}
          disabled={isOutOfStock || !product.purchasable || isAdded}
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={isAdded ? "added" : "add"}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-center"
            >
              {isAdded ? (
                <><CheckCircle className="mr-3 h-6 w-6" /> Přidáno!</>
              ) : (
                <>
                  <ShoppingCart className="mr-3 h-6 w-6" />
                  {isOutOfStock ? 'Vyprodáno' : (purchaseType === 'one-time' ? 'Přidat do košíku' : 'Předplatit')}
                </>
              )}
            </motion.span>
          </AnimatePresence>
        </Button>
        {selectedVariant?.manage_inventory && !isOutOfStock && <p className="text-sm text-green-600 flex items-center justify-center gap-2 mt-2"><CheckCircle size={16} /> Skladem {selectedVariant.inventory_quantity} kusů</p>}
        {!product.purchasable && !isOutOfStock && <p className="text-sm text-red-500 flex items-center justify-center gap-2 mt-2"><XCircle size={16} /> Momentálně nedostupné</p>}
      </div>
    </div>
  );
};

// A simple checkbox component to be used internally
const Checkbox = ({ id, checked, onCheckedChange }) => (
  <button
    id={id}
    role="checkbox"
    aria-checked={checked}
    onClick={() => onCheckedChange(!checked)}
    className={cn(
      "w-5 h-5 rounded border-2 transition-all flex items-center justify-center flex-shrink-0",
      checked ? "bg-burgundy border-burgundy" : "bg-white border-gray-300"
    )}
  >
    <AnimatePresence>
      {checked && (
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
          <Check className="w-4 h-4 text-white" />
        </motion.div>
      )}
    </AnimatePresence>
  </button>
);


export default SubscriptionOptions;