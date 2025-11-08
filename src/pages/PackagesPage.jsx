import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import { Link } from 'react-router-dom';

const packagesData = [
  { id: 1, name: 'Znojemská Klasika', price: '1250 Kč', info: '6 lahví | Regionální moravský mix', category: 'Moravské', image: 'assortment-of-red-and-white-wine-bottles' },
  { id: 2, name: 'Cesta po Evropě', price: '1290 Kč', info: '6 lahví | Mezinárodní mix - UNIKÁT!', category: 'Mix', image: 'collection-of-various-wine-bottles-on-a-shelf' },
  { id: 3, name: 'Východní Poklad', price: '790 Kč', info: '6 lahví | Levné zahraniční', category: 'Zahraniční', image: 'six-bottles-of-white-wine-in-a-row' },
  { id: 4, name: 'Jen Bílá - Moravská', price: '1090 Kč', info: '6 lahví | Bílé moravské', category: 'Barevné', image: 'six-bottles-of-red-wine-with-dark-labels' },
  { id: 5, name: 'Jen Červená - Mezinárodní', price: '1190 Kč', info: '6 lahví | Červené mezinárodní', category: 'Barevné', image: 'four-wine-bottles-in-a-wooden-gift-box' },
  { id: 6, name: 'Ochutnávka', price: '990 Kč', info: '4 lahve | Startovací mix', category: 'Mix', image: 'high-end-wine-bottles-with-elegant-design' },
  { id: 7, name: 'Vinařský Výběr', price: '1790 Kč', info: '6 lahví | Prémiová selekce', category: 'Premium', image: 'selection-of-international-wine-bottles' },
  { id: 8, name: 'Dárkový Box', price: '890 Kč', info: '3 lahve | Střední dárek', category: 'Dárkové', image: 'wine-bottle-in-gift-box' },
  { id: 9, name: 'Vánoční Set', price: '1490 Kč', info: '5 lahví | Sezónní nabídka', category: 'Dárkové', image: 'christmas-wine-bottles' },
  { id: 10, name: 'Komparace Odrůd', price: '1150 Kč', info: '4 lahve | Unikátní srovnání', category: 'Speciální', image: 'wine-glass-with-different-wine-varieties' },
];

const filters = ['Všechny', 'Moravské', 'Mix', 'Zahraniční', 'Barevné', 'Premium', 'Dárkové', 'Speciální'];

const PackageCard = ({ aPackage }) => {
  const handleDetailClick = () => {
    toast({
      title: `🚧 Detail balíčku ${aPackage.name} zatím není implementován`,
      description: "Tuto funkci můžeš požadovat v dalším promptu! 🚀",
    });
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.4 }}
      className="group relative aspect-w-4 aspect-h-5 rounded-lg overflow-hidden cursor-pointer shadow-premium"
    >
      <div className="absolute inset-0">
        <img
          loading="lazy"
          class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          alt={aPackage.name}
          src={`https://images.unsplash.com/photo-1625496784769-5b5f18456f7e?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D`} 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
      </div>
      
      <div className="absolute top-4 right-4 bg-white text-burgundy font-bold px-4 py-1.5 rounded-full text-sm shadow-md z-10">
        {aPackage.price}
      </div>

      <div className="absolute bottom-0 left-0 p-6 text-white w-full z-10">
        <h3 className="text-2xl font-bold shadow-text">{aPackage.name}</h3>
        <p className="text-sm opacity-90 shadow-text">{aPackage.info}</p>
      </div>
      
      <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
        <Button onClick={handleDetailClick} variant="outline" className="bg-transparent border-gold text-gold hover:bg-gold hover:text-burgundy">
          Zobrazit detail
        </Button>
      </div>

      <div className="absolute inset-0 border-2 border-transparent group-hover:border-gold rounded-lg transition-colors duration-300 pointer-events-none z-10"></div>
    </motion.div>
  );
};

const PackagesPage = () => {
  const [activeFilter, setActiveFilter] = useState('Všechny');

  const filteredPackages = activeFilter === 'Všechny'
    ? packagesData
    : packagesData.filter(p => p.category === activeFilter);

  return (
    <>
      <Helmet>
        <title>Dárkové a degustační balíčky vín - Veselý Koštýř</title>
        <meta name="description" content="Prozkoumejte naše pečlivě sestavené balíčky vín. Ideální jako dárek nebo pro vlastní degustaci. Najděte perfektní kolekci pro každou příležitost." />
        <meta property="og:title" content="Dárkové a degustační balíčky vín - Veselý Koštýř" />
        <meta property="og:description" content="Pečlivě sestavené balíčky vín pro každou příležitost." />
      </Helmet>
      <div className="bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl sm:text-5xl font-bold text-burgundy">
              Balíčky
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mt-4">
              Pečlivě vybrané kolekce vín pro každou příležitost. Objevte chutě Moravy v jednom balení.
            </p>
          </motion.div>

          <div className="flex justify-center mb-12">
            <div className="flex flex-wrap justify-center gap-2 sm:gap-4 bg-gray-100 p-2 rounded-lg">
              {filters.map(filter => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 sm:px-6 py-2 text-sm sm:text-base font-medium rounded-lg transition-all duration-300 ${
                    activeFilter === filter
                      ? 'bg-burgundy text-white shadow'
                      : 'text-gray-600 hover:bg-gray-200'
                  }`}
                  aria-pressed={activeFilter === filter}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
          
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredPackages.map(p => (
                <PackageCard key={p.id} aPackage={p} />
              ))}
            </AnimatePresence>
          </motion.div>

        </div>
      </div>
    </>
  );
};

export default PackagesPage;