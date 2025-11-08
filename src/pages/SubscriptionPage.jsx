import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Check, Star, Wine, Box, Send, FileText, PauseCircle } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { ToastAction } from "@/components/ui/toast"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useCartStore } from '@/hooks/useCartStore';
import { useNavigate } from 'react-router-dom';

const SubscriptionHero = () => (
  <section className="bg-burgundy text-white py-16 md:py-20 h-[40vh] md:h-[400px] flex items-center justify-center">
    <div className="container mx-auto px-4 text-center">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl md:text-6xl lg:text-[56px] font-serif font-bold"
      >
        Vinné Předplatné
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mt-4 text-lg md:text-xl max-w-2xl mx-auto text-white/90"
      >
        Objevujte každý měsíc to nejlepší z Moravy, doručeno až k vám domů.
      </motion.p>
    </div>
  </section>
);

const HowItWorks = () => {
    const steps = [
        { icon: Wine, title: 'Vyberte si balíček', description: 'Zvolte si velikost předplatného, která vám nejvíce vyhovuje.' },
        { icon: Box, title: 'Těšte se na balíček', description: 'Každý měsíc pro vás sestavíme unikátní selekci vín.' },
        { icon: Send, title: 'Užívejte si víno', description: 'Doručíme vám vína až domů, připravená k ochutnání.' },
    ];
    return(
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <h2 className="text-center text-4xl font-serif text-burgundy mb-12">Jak to funguje?</h2>
                <div className="grid md:grid-cols-3 gap-12 text-center">
                    {steps.map((step, index) => (
                         <motion.div 
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                        >
                            <div className="flex justify-center mb-4">
                                <div className="bg-gold/10 p-5 rounded-full">
                                    <step.icon className="w-12 h-12 text-gold" aria-hidden="true" />
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-2">{step.title}</h3>
                            <p className="text-gray-600">{step.description}</p>
                         </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};


const PricingSection = () => {
    const plans = [
        { id: 'sub-small', name: 'Malý Koštýř', price: 399, features: ['2 lahve měsíčně', '5% sleva na e-shop'], popular: false },
        { id: 'sub-classic', name: 'Klasický Koštýř', price: 749, features: ['4 lahve měsíčně', '10% sleva na e-shop', 'Doprava zdarma'], popular: true },
        { id: 'sub-large', name: 'Velký Koštýř', price: 1099, features: ['6 lahví měsíčně', '15% sleva na e-shop', 'Doprava zdarma'], popular: false },
    ];
    
    return (
        <section className="py-20 sm:py-24 bg-gray-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-center text-4xl font-serif text-burgundy mb-16">Vyberte si svůj balíček</h2>
                <div className="flex flex-wrap justify-center items-center lg:items-end gap-10">
                    {plans.map((plan) => (
                        <motion.div
                            key={plan.id}
                            className={`relative flex flex-col rounded-2xl transition-all duration-300 w-full max-w-[350px]
                                ${plan.popular ? 'bg-[#FFE5E5] shadow-2xl scale-105 z-10' : 'bg-white shadow-lg'}`}
                        >
                             {plan.popular && (
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gold text-burgundy px-5 py-1.5 rounded-full text-sm font-bold shadow-lg tracking-wider">
                                    NEJOBLÍBENĚJŠÍ
                                </div>
                             )}
                             <div className={`p-10 flex-grow flex flex-col`}>
                                <h3 className="text-2xl font-bold text-burgundy mb-4 text-center">{plan.name}</h3>
                                <div className="text-center mb-8">
                                    <p className="text-5xl font-extrabold text-burgundy">{plan.price} Kč</p>
                                    <p className="text-sm text-gray-500 mt-1">/měsíc</p>
                                </div>
                                <ul className="space-y-4 mb-10 flex-grow">
                                    {plan.features.map((feature, i) => (
                                        <li key={i} className="flex items-center gap-3">
                                            <Check className="w-5 h-5 text-green-500 flex-shrink-0" aria-hidden="true" />
                                            <span className="text-gray-700">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                                <AddToCartButton plan={plan} popular={plan.popular} />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const AddToCartButton = ({ plan, popular }) => {
    const addItemToCart = useCartStore((state) => state.addItem);
    const [isAdded, setIsAdded] = useState(false);
    const { toast } = useToast();
    const navigate = useNavigate();

    const handleAddToCart = () => {
        const product = {
            id: plan.id,
            name: plan.name,
            price: plan.price,
            type: "Předplatné",
        };
        addItemToCart(product);
        setIsAdded(true);

        toast({
            variant: "success",
            title: "✓ Přidáno do košíku!",
            description: `${plan.name} - ${plan.price} Kč/měsíc`,
            action: <ToastAction altText="Zobrazit košík" onClick={() => navigate('/kosik')}>Zobrazit košík</ToastAction>,
        });
        
        setTimeout(() => setIsAdded(false), 1000);
    };

    return (
        <Button
            variant={isAdded ? 'success' : (popular ? 'default' : 'secondary')}
            className="w-full font-bold mt-auto h-14 text-lg"
            onClick={handleAddToCart}
            disabled={isAdded}
        >
            {isAdded ? "✓ Přidáno!" : "Objednat"}
        </Button>
    );
};

const BenefitsSection = () => {
    const benefits = [
        { icon: Box, title: "Pečlivě zabalené", description: "Každá láhev je bezpečně zabalena, aby k vám dorazila v pořádku." },
        { icon: Wine, title: "Různá vinařství", description: "Každý měsíc objevujte nové chutě od jiného moravského vinaře." },
        { icon: FileText, title: "Degustační karta", description: "V každém balíčku najdete info o víně a tipy na food pairing." },
        { icon: PauseCircle, title: "Flexibilní pauza", description: "Předplatné můžete kdykoliv pozastavit nebo přeskočit měsíc." },
    ];

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <h2 className="text-center text-4xl font-serif text-burgundy mb-12">Co je součástí?</h2>
                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {benefits.map((benefit, index) => (
                        <motion.div 
                            key={index}
                            className="bg-white rounded-xl shadow-premium p-10 text-center border-2 border-transparent transition-all duration-300"
                            whileHover={{ scale: 1.05, borderColor: '#D4AF37' }}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <div className="flex justify-center mb-6">
                                <benefit.icon className="w-20 h-20 text-gold" aria-hidden="true"/>
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-2">{benefit.title}</h3>
                            <p className="text-gray-600 text-base">{benefit.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const FAQSection = () => {
    const faqs = [
        { q: "Jak to funguje s doručením?", a: "Balíčky odesíláme vždy první týden v měsíci. Doručení probíhá přes našeho partnera a o přesném termínu vás budeme informovat e-mailem." },
        { q: "Mohu změnit nebo zrušit předplatné?", a: "Ano, předplatné je naprosto flexibilní. Můžete ho kdykoliv změnit, pozastavit nebo zrušit ve svém zákaznickém účtu, a to bez jakýchkoliv poplatků." },
        { q: "Co když jsem na dovolené?", a: "Žádný problém! Stačí se přihlásit do svého účtu a jednoduše přeskočit měsíc, kdy nebudete doma. Platba za tento měsíc vám nebude účtována." },
        { q: "Dostanu vždy jiná vína?", a: "Ano, kouzlo našeho předplatného spočívá v objevování. Každý měsíc pro vás pečlivě vybíráme unikátní vína od různých moravských vinařů." },
        { q: "Mohu si vybrat konkrétní vína?", a: "Výběr vín je překvapením sestaveným našimi someliéry. Můžete si ale zvolit preferenci (bílá, červená, nebo mix), kterou se budeme snažit co nejvíce zohlednit." },
        { q: "Jak probíhá platba?", a: "Platba probíhá automaticky každý měsíc z vaší platební karty. Vše je zabezpečené a transparentní. První platba se provede při objednávce." },
    ];
    return (
         <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-4 max-w-3xl">
                <h2 className="text-center text-4xl font-serif text-burgundy mb-12">Často kladené otázky</h2>
                 <Accordion type="single" collapsible className="w-full space-y-4">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <AccordionItem 
                                value={`item-${index}`} 
                                className="bg-white rounded-xl shadow-md border-none transition-all duration-300 hover:scale-[1.02]"
                            >
                                <AccordionTrigger className="text-lg font-bold text-burgundy text-left p-6 hover:no-underline">
                                    {faq.q}
                                </AccordionTrigger>
                                <AccordionContent className="text-base text-gray-700 px-6">
                                    {faq.a}
                                </AccordionContent>
                            </AccordionItem>
                        </motion.div>
                    ))}
                </Accordion>
            </div>
        </section>
    );
};

const ReviewsSection = () => {
    const reviews = [
      { name: 'Jana Nováková', city: 'Praha', duration: 8, quote: 'Skvělý nápad! Každý měsíc se těším na nové lahve. Kvalita vín je vždy perfektní.'},
      { name: 'Martin Procházka', city: 'Brno', duration: 12, quote: 'Nejlepší způsob, jak objevovat moravské vinaře. Vždy perfektní výběr a bezproblémové doručení. Jsem nadšený!' },
      { name: 'Lucie Černá', city: 'Ostrava', duration: 4, quote: 'Skvělý poměr cena/výkon. Vína jsou vždy kvalitní a zajímavá. Už jsem díky předplatnému objevila několik svých oblíbenců.' },
    ];

    return (
        <section className="bg-white py-20">
            <div className="container mx-auto px-4">
                <h2 className="text-center text-4xl font-serif text-burgundy mb-16">Co říkají naši předplatitelé</h2>
                <div className="grid md:grid-cols-3 gap-8">
                     {reviews.map((review, index) => (
                        <motion.div 
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            className="bg-white rounded-xl shadow-lg p-8 flex flex-col text-center transition-transform duration-300 hover:scale-105"
                        >
                            <div className="flex justify-center mb-4" aria-label="Hodnocení 5 z 5 hvězdiček">
                                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 text-gold fill-current" />)}
                            </div>
                            <blockquote className="text-base italic text-gray-700 mb-6 flex-grow">“{review.quote}”</blockquote>
                            <div className="mt-auto">
                                <p className="font-bold text-gray-800">{review.name}</p>
                                <p className="text-sm text-gray-500">{review.city}</p>
                                <p className="text-xs text-gray-400 mt-1">Předplatitel {review.duration} měsíců</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const FinalCTA = () => (
    <section className="py-20 bg-burgundy text-white">
        <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-serif mb-4">Připraveni ochutnat?</h2>
            <p className="text-lg text-white/90 max-w-xl mx-auto mb-8">Staňte se součástí našeho vinného klubu a nechte se hýčkat tím nejlepším z Moravy.</p>
            <Button size="lg" className="bg-gold text-burgundy font-bold hover:bg-gold/90" onClick={() => {
                const pricingSection = document.getElementById('pricing');
                if (pricingSection) {
                    pricingSection.scrollIntoView({ behavior: 'smooth' });
                }
            }}>Vybrat si předplatné</Button>
        </div>
    </section>
);


function SubscriptionPage() {
  return (
    <>
      <Helmet>
        <title>Vinné předplatné - Víno každý měsíc | Veselý Koštýř</title>
        <meta name="description" content="Staňte se členem našeho vinného klubu a objevujte každý měsíc nová vína z Moravy. Vyberte si svůj plán předplatného a nechte se překvapit." />
        <meta property="og:title" content="Vinné předplatné - Víno každý měsíc | Veselý Koštýř" />
        <meta property="og:description" content="Objevujte každý měsíc nová vína z Moravy. Doručeno až k vám domů." />
      </Helmet>
      <SubscriptionHero />
      <HowItWorks />
      <div id="pricing"><PricingSection /></div>
      <BenefitsSection />
      <FAQSection />
      <ReviewsSection />
      <FinalCTA />
    </>
  );
}

export default SubscriptionPage;