import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Search, ChevronDown, SlidersHorizontal, X, Wine, LayoutGrid, List, SearchX } from 'lucide-react';
import ShopFilters from '@/components/ShopFilters';
import ShopProductCard from '@/components/ShopProductCard';
import ProductCardSkeleton from '@/components/ProductCardSkeleton';
import TrustBar from '@/components/TrustBar';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";
import { cn } from '@/lib/utils';
import { getProducts, getProductQuantities } from '@/api/EcommerceApi';
import { useToast } from '@/components/ui/use-toast';

const quickLinks = [
  { label: 'Červená', emoji: '🍷', filter: { color: ['Červené'] } },
  { label: 'Bílá', emoji: '🥂', filter: { color: ['Bílé'] } },
  { label: 'Růžová', emoji: '🌸', filter: { color: ['Růžové'] } },
  { label: 'Šumivá', emoji: '✨', filter: { color: ['Šumivé'] } },
  { label: 'Moravská', emoji: '🇨🇿', filter: { country: ['Česká republika'] } },
  { label: 'Zahraniční', emoji: '🌍', filter: { country: ['Moldávie', 'Bulharsko', 'Maďarsko', 'Španělsko', 'Itálie'] } },
  { label: 'Premium', emoji: '💎', filter: { price: [300, 5000] } },
];

const ShopPage = () => {
  const [allProducts, setAllProducts] = useState([]);
  const [filters, setFilters] = useState({ price: [0, 5000], country: [], color: [], type: [], variety: [], searchTerm: '' });
  const [sort, setSort] = useState('Doporučené');
  const [view, setView] = useState('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  const productsPerPage = view === 'list' ? 6 : 9;

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      try {
        const { products } = await getProducts();
        const productIds = products.map(p => p.id);
        
        let productsWithQuantities = products;
        if(productIds.length > 0) {
            const quantitiesResponse = await getProductQuantities({ fields: 'inventory_quantity', product_ids: productIds });
            const variantQuantityMap = new Map();
            quantitiesResponse.variants.forEach(variant => {
              variantQuantityMap.set(variant.id, variant.inventory_quantity);
            });
            productsWithQuantities = products.map(product => ({
              ...product,
              variants: product.variants.map(variant => ({
                ...variant,
                inventory_quantity: variantQuantityMap.get(variant.id) ?? variant.inventory_quantity
              }))
            }));
        }

        const productsWithFilterData = productsWithQuantities.map((p, index) => {
          const mockData = {
              'Vína z Francie': { country: 'Francie', color: 'Červené', type: 'Suché', variety: 'Cabernet Sauvignon', rating: 4.8, sales: 150 },
              'Vína z Itálie': { country: 'Itálie', color: 'Bílé', type: 'Suché', variety: 'Pinot Grigio', rating: 4.5, sales: 120 },
          }[p.title] || { country: 'Česká republika', color: 'Bílé', type: 'Suché', variety: 'Ryzlink', rating: 4.2 + (index % 5)/10, sales: 50 + (index * 5) };
          
          return { ...p, ...mockData, price: p.variants[0].price_in_cents / 100, createdAt: new Date(2025, 9, 24 - index).toISOString() };
        });

        setAllProducts(productsWithFilterData);
      } catch (error) {
        toast({
          variant: "destructive",
          title: "Chyba při načítání produktů",
          description: "Nepodařilo se načíst produkty z obchodu. Zkuste to prosím znovu.",
        });
        console.error("Failed to fetch products:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, [toast]);
  

  const filteredProducts = useMemo(() => {
    let products = allProducts.filter(p => {
      if (filters.searchTerm && !p.title.toLowerCase().includes(filters.searchTerm.toLowerCase())) return false;
      if (p.price < filters.price[0] || p.price > filters.price[1]) return false;
      if (filters.country.length > 0 && !filters.country.includes(p.country)) return false;
      if (filters.color.length > 0 && !filters.color.includes(p.color)) return false;
      if (filters.type.length > 0 && !filters.type.includes(p.type)) return false;
      if (filters.variety.length > 0 && !filters.variety.includes(p.variety)) return false;
      return true;
    });

    switch (sort) {
      case 'Nejlevnější':
        products.sort((a, b) => a.price - b.price);
        break;
      case 'Nejdražší':
        products.sort((a, b) => b.price - a.price);
        break;
      case 'Nejlépe hodnocené':
        products.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case 'Nejnovější':
        products.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case 'Nejprodávanější':
        products.sort((a, b) => (b.sales || 0) - (a.sales || 0));
        break;
      default: // Doporučené
        break;
    }
    return products;
  }, [filters, sort, allProducts]);

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const paginatedProducts = filteredProducts.slice((currentPage - 1) * productsPerPage, currentPage * productsPerPage);

  const handleQuickLink = (filter) => {
    setFilters(prev => ({ ...prev, ...filter, price: filter.price || [0, 5000] }));
    setCurrentPage(1);
  };
  
  const handleClearFilters = () => {
    setFilters({ price: [0, 5000], country: [], color: [], type: [], variety: [], searchTerm: '' });
    setCurrentPage(1);
  };

  const handleSearchChange = (e) => {
    setFilters(prev => ({ ...prev, searchTerm: e.target.value }));
    setCurrentPage(1);
  };

  const handleWishlistClick = () => {
    toast({
      title: '❤️ Přidáno do seznamu přání!',
      description: "Tato funkce ještě není plně implementována.",
    });
  };

  const renderPagination = () => {
    if (isLoading || totalPages <= 1) return null;
    const pageNumbers = [];
    const maxPagesToShow = 5;
    if (totalPages <= maxPagesToShow) {
      for (let i = 1; i <= totalPages; i++) pageNumbers.push(i);
    } else {
      pageNumbers.push(1);
      if (currentPage > 3) pageNumbers.push('...');
      if (currentPage > 2) pageNumbers.push(currentPage - 1);
      if (currentPage !== 1 && currentPage !== totalPages) pageNumbers.push(currentPage);
      if (currentPage < totalPages - 1) pageNumbers.push(currentPage + 1);
      if (currentPage < totalPages - 2) pageNumbers.push('...');
      pageNumbers.push(totalPages);
    }
    const uniquePageNumbers = [...new Set(pageNumbers)];
    const firstItem = (currentPage - 1) * productsPerPage + 1;
    const lastItem = Math.min(currentPage * productsPerPage, filteredProducts.length);
    return (
      <div className="flex flex-col items-center gap-4 py-10 md:py-16">
        <p className="text-gray-600 text-sm">
          Zobrazeno {firstItem}-{lastItem} z {filteredProducts.length} produktů
        </p>
        <div className="flex items-center gap-2" role="navigation" aria-label="Stránkování">
          <Button variant="outline" size="icon" className="h-11 w-11 rounded-lg border border-gray-300 text-gray-700 font-bold text-base hover:bg-burgundy/10 hover:text-burgundy disabled:opacity-50" onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} aria-label="Předchozí stránka">&larr;</Button>
          {uniquePageNumbers.map((page, index) => (
            page === '...' ? (
              <span key={`ellipsis-${index}`} className="flex items-center justify-center h-11 w-11 text-gray-500">...</span>
            ) : (
              <Button key={page} variant={currentPage === page ? 'default' : 'outline'} size="icon" className={cn("rounded-lg font-bold text-base", currentPage === page ? "bg-burgundy text-white shadow-md h-12 w-12" : "h-11 w-11 border border-gray-300 text-gray-700 hover:bg-burgundy/10 hover:text-burgundy")} onClick={() => setCurrentPage(page)} aria-current={currentPage === page} aria-label={`Stránka ${page}`}>{page}</Button>
            )
          ))}
          <Button variant="outline" size="icon" className="h-11 w-11 rounded-lg border border-gray-300 text-gray-700 font-bold text-base hover:bg-burgundy/10 hover:text-burgundy disabled:opacity-50" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} aria-label="Další stránka">&rarr;</Button>
        </div>
      </div>
    );
  };

  return (
    <>
      <Helmet>
        <title>Obchod - Objevte Naše Vína | Veselý Koštýř</title>
        <meta name="description" content="Prozkoumejte širokou nabídku nejlepších moravských a zahraničních vín. Filtrujte podle regionu, barvy, ceny a dalších kritérií." />
        <meta property="og:title" content="Obchod s víny | Veselý Koštýř" />
        <meta property="og:description" content="Široká nabídka moravských a zahraničních vín. Filtrujte a najděte si to své." />
      </Helmet>
      <div className="bg-white">
        <div className="bg-gradient-to-br from-burgundy to-burgundy-dark text-white pt-10 pb-16 rounded-b-3xl">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-5xl md:text-6xl font-serif">Objevte Naše Vína</motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="mt-4 text-xl text-white/80">Nejlepší moravská a zahraniční vína na jednom místě</motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="mt-8 max-w-xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" aria-hidden="true" />
                <Input
                  type="search"
                  placeholder="Hledat víno (např. Pálava)..."
                  value={filters.searchTerm}
                  onChange={handleSearchChange}
                  className="w-full h-14 pl-12 pr-4 rounded-full bg-white/20 text-white placeholder:text-white/60 border-2 border-transparent focus:bg-white/30 focus:border-white/50 focus:ring-0 transition-all"
                  aria-label="Vyhledat produkt"
                />
              </div>
            </motion.div>
          </div>
        </div>

        <div className="py-10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8"><div className="flex justify-center"><div className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4 scrollbar-hide">
            {quickLinks.map(link => (
              <motion.button key={link.label} onClick={() => handleQuickLink(link.filter)} whileHover={{ y: -4, scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-shrink-0 flex items-center gap-3 px-7 py-3.5 rounded-[28px] border-2 border-burgundy bg-white text-burgundy hover:bg-burgundy hover:text-white transition-all duration-300 shadow-sm">
                <span className="text-2xl" aria-hidden="true">{link.emoji}</span>
                <span className="font-bold text-[15px] whitespace-nowrap">{link.label}</span>
              </motion.button>
            ))}
          </div></div></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-8 relative">
          <div className="lg:grid lg:grid-cols-[280px_1fr] xl:grid-cols-[320px_1fr] lg:gap-10">
            <ShopFilters filters={filters} setFilters={setFilters} onClear={handleClearFilters} className="hidden lg:block sticky top-24 self-start" />
            <div className="lg:col-start-2">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 p-4 bg-white/80 backdrop-blur-sm sticky top-16 z-20 border-b border-gray-200 min-h-[80px]">
                <div className="flex flex-col gap-4 w-full md:w-auto">
                    <div className="flex justify-between items-center w-full">
                        <p className="text-lg md:text-xl font-bold text-burgundy flex items-center gap-2" aria-live="polite">
                            <Wine className="w-6 h-6" aria-hidden="true" />
                            {!isLoading && `${filteredProducts.length} produktů`}
                            {isLoading && <span className="h-6 w-24 bg-gray-200 rounded animate-pulse"></span>}
                        </p>
                        <div className="flex items-center gap-2 md:hidden">
                            <button onClick={() => setView('grid')} className={cn('p-2 rounded-lg transition-colors', view === 'grid' ? 'bg-burgundy text-white' : 'text-gray-400 hover:bg-gray-100')} aria-label="Zobrazit v mřížce"><LayoutGrid className="w-5 h-5" /></button>
                            <button onClick={() => setView('list')} className={cn('p-2 rounded-lg transition-colors', view === 'list' ? 'bg-burgundy text-white' : 'text-gray-400 hover:bg-gray-100')} aria-label="Zobrazit v seznamu"><List className="w-5 h-5" /></button>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-gray-600 text-sm" id="sort-label">Řadit podle:</span>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild><Button variant="outline" className="w-[200px] h-12 justify-between border-2 border-burgundy text-burgundy font-bold hover:bg-burgundy/5 text-sm" aria-labelledby="sort-label">{sort}<ChevronDown className="w-5 h-5 text-burgundy" /></Button></DropdownMenuTrigger>
                            <DropdownMenuContent align="start" className="w-[200px]">
                                <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
                                    <DropdownMenuRadioItem value="Doporučené">Doporučené</DropdownMenuRadioItem>
                                    <DropdownMenuRadioItem value="Nejprodávanější">Nejprodávanější</DropdownMenuRadioItem>
                                    <DropdownMenuRadioItem value="Nejnovější">Nejnovější</DropdownMenuRadioItem>
                                    <DropdownMenuRadioItem value="Nejlépe hodnocené">Nejlépe hodnocené</DropdownMenuRadioItem>
                                    <DropdownMenuRadioItem value="Nejlevnější">Cena: od nejlevnějšího</DropdownMenuRadioItem>
                                    <DropdownMenuRadioItem value="Nejdražší">Cena: od nejdražšího</DropdownMenuRadioItem>
                                </DropdownMenuRadioGroup>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>
                <div className="hidden md:flex items-center gap-2">
                    <button onClick={() => setView('grid')} className={cn('p-2 rounded-lg transition-colors', view === 'grid' ? 'bg-burgundy text-white' : 'text-gray-400 hover:bg-gray-100')} aria-label="Zobrazit v mřížce"><LayoutGrid className="w-7 h-7" /></button>
                    <button onClick={() => setView('list')} className={cn('p-2 rounded-lg transition-colors', view === 'list' ? 'bg-burgundy text-white' : 'text-gray-400 hover:bg-gray-100')} aria-label="Zobrazit v seznamu"><List className="w-7 h-7" /></button>
                </div>
              </div>

              <AnimatePresence mode="wait"><motion.div key={isLoading ? 'loading' : 'loaded'} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                  {isLoading ? (
                    <div className={cn("grid gap-x-8 gap-y-12", view === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1 gap-y-6')}>
                      {Array.from({ length: productsPerPage }).map((_, index) => <ProductCardSkeleton key={index} view={view} />)}
                    </div>
                  ) : paginatedProducts.length === 0 ? (
                    <div className="flex flex-col items-center justify-center text-center py-20 min-h-[400px]">
                      <SearchX className="w-20 h-20 text-gray-300 mb-6" strokeWidth={1} />
                      <h3 className="text-2xl font-bold text-gray-800">Žádné produkty nenalezeny</h3>
                      <p className="text-gray-500 mt-2 text-lg max-w-sm">Zkuste změnit filtry nebo vyhledat jiný produkt.</p>
                      <Button onClick={handleClearFilters} className="mt-8" size="lg">Vymazat všechny filtry</Button>
                    </div>
                  ) : (
                    <motion.div layout className={cn("grid gap-y-12", view === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-x-10' : 'grid-cols-1 gap-y-6')}>
                      {paginatedProducts.map((product, i) => <ShopProductCard key={product.id} product={product} view={view} index={i} onWishlistClick={handleWishlistClick} />)}
                    </motion.div>
                  )}
              </motion.div></AnimatePresence>
              {renderPagination()}
            </div>
          </div>
        </div>

        <Sheet>
            <SheetTrigger asChild>
                <Button className="lg:hidden fixed bottom-20 left-1/2 -translate-x-1/2 w-auto px-6 z-40 shadow-xl flex items-center gap-2 h-14 text-base">
                    <SlidersHorizontal className="w-5 h-5" /><span>Filtrovat & Řadit</span>
                </Button>
            </SheetTrigger>
            <SheetContent side="bottom" className="w-full h-[90vh] flex flex-col rounded-t-2xl">
              <SheetHeader><SheetTitle className="flex justify-between items-center text-xl">Filtry a řazení<SheetClose asChild><Button variant="ghost" size="icon"><X className="w-5 h-5" /></Button></SheetClose></SheetTitle></SheetHeader>
              <div className="flex-grow overflow-y-auto -mx-6 px-6"><ShopFilters filters={filters} setFilters={setFilters} onClear={handleClearFilters} /></div>
              <SheetClose asChild><Button size="lg" className="w-full mt-4 h-14">Zobrazit {filteredProducts.length} produktů</Button></SheetClose>
            </SheetContent>
        </Sheet>
        <TrustBar />
      </div>
    </>
  );
};
export default ShopPage;