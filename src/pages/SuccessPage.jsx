import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/useCart';
import { CheckCircle, ShoppingBag } from 'lucide-react';

const SuccessPage = () => {
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <>
      <Helmet>
        <title>Objednávka úspěšná! | Veselý Koštýř</title>
        <meta name="description" content="Děkujeme za vaši objednávku. Brzy ji zpracujeme a odešleme." />
      </Helmet>
      <div className="container mx-auto px-4 py-16 sm:py-24 text-center flex flex-col items-center justify-center min-h-[calc(100vh-160px)]">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.2 }}
          className="relative inline-block"
        >
          <div className="absolute -inset-2 bg-gradient-to-r from-green-400 to-blue-500 rounded-full blur opacity-50"></div>
          <CheckCircle className="relative h-24 w-24 text-white bg-green-500 rounded-full p-4" />
        </motion.div>

        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-8 text-4xl sm:text-5xl font-bold font-serif text-gray-900"
        >
          Děkujeme za objednávku!
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="mt-4 max-w-xl text-lg text-gray-600"
        >
          Vaše platba byla úspěšně zpracována. Potvrzení objednávky jsme vám zaslali na email. Brzy začneme vaši objednávku připravovat k odeslání.
        </motion.p>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.5 }}
          className="mt-10"
        >
          <Button asChild size="lg" className="h-14 text-lg">
            <Link to="/obchod">
              <ShoppingBag className="mr-2 h-5 w-5" />
              Pokračovat v nákupu
            </Link>
          </Button>
        </motion.div>
      </div>
    </>
  );
};

export default SuccessPage;