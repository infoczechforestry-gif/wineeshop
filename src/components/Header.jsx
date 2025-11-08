import React, { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, User, Menu, Wine, Search, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose
} from "@/components/ui/sheet";
import { toast } from "@/components/ui/use-toast";
import { useCart } from '@/hooks/useCart';

const handleFeatureClick = (feature) => {
  toast({
    title: `🚧 ${feature} zatím není implementováno`,
    description: "Tuto funkci můžeš požadovat v dalším promptu! 🚀",
  });
};

const NavLinkStyled = ({ to, children, ...props }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `group relative text-[#2C2C2C] text-[15px] font-medium transition-colors duration-300 hover:text-burgundy ${isActive ? 'text-burgundy' : ''}`
    }
    {...props}
  >
    {children}
    <span className="absolute bottom-[-4px] left-0 h-[2px] w-full origin-left scale-x-0 bg-burgundy transition-transform duration-300 ease-out group-hover:scale-x-100"></span>
  </NavLink>
);

const NavLinks = ({ inSheet, onLinkClick }) => {
  const baseClasses = "text-gray-600 hover:text-burgundy";
  const sheetClasses = "text-xl font-semibold";
  
  return (
    <>
      <NavLinkStyled as={inSheet ? "div" : NavLink} to="/obchod" onClick={onLinkClick} className={`${inSheet ? sheetClasses : ''} ${baseClasses}`}>Obchod</NavLinkStyled>
      <NavLinkStyled as={inSheet ? "div" : NavLink} to="/balicky" onClick={onLinkClick} className={`${inSheet ? sheetClasses : ''} ${baseClasses}`}>Balíčky</NavLinkStyled>
      <NavLink to="/predplatne" onClick={onLinkClick}>
        <Button
          className="bg-burgundy text-white rounded-md px-5 py-2.5 text-sm font-semibold leading-tight hover:bg-burgundy/90 transition-colors"
          size="sm"
        >
          Předplatné
        </Button>
      </NavLink>
      <NavLinkStyled as={inSheet ? "div" : NavLink} to="/o-nas" onClick={onLinkClick} className={`${inSheet ? sheetClasses : ''} ${baseClasses}`}>O nás</NavLinkStyled>
    </>
  );
};

const Header = ({ setIsCartOpen }) => {
  const { getTotalItems } = useCart();
  const [isClient, setIsClient] = useState(false);
  const [isBouncing, setIsBouncing] = useState(false);
  
  useEffect(() => {
    setIsClient(true);
  }, []);

  const totalItems = isClient ? getTotalItems() : 0;
  const [prevCartCount, setPrevCartCount] = useState(totalItems);

  useEffect(() => {
    if (totalItems > prevCartCount) {
      setIsBouncing(true);
      const timer = setTimeout(() => setIsBouncing(false), 500);
      return () => clearTimeout(timer);
    }
    setPrevCartCount(totalItems);
  }, [totalItems, prevCartCount]);
  
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
      className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg shadow-sm"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-2 text-burgundy transition-opacity hover:opacity-80" aria-label="Veselý koštýř - domovská stránka">
            <Wine className="w-8 h-8" />
            <span className="text-xl sm:text-2xl font-bold font-serif uppercase tracking-wider">
              Veselý koštýř
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-x-8">
            <NavLinks />
          </nav>

          <div className="flex items-center gap-2 sm:gap-4">
            <button onClick={() => handleFeatureClick('Vyhledávání')} className="text-gray-600 hover:text-burgundy transition-colors duration-300 p-2" aria-label="Hledat">
              <Search className="w-6 h-6" />
            </button>
            <Link to="/ucet" className="text-gray-600 hover:text-burgundy transition-colors duration-300 p-2 flex items-center gap-2" aria-label="Můj účet">
              <User className="w-6 h-6" />
              <span className="hidden xl:inline text-sm font-semibold">Přihlásit se</span>
            </Link>
            <button onClick={() => setIsCartOpen(true)} className="relative text-gray-600 hover:text-burgundy transition-colors duration-300 p-2 flex items-center gap-2" aria-label="Nákupní košík">
              <ShoppingCart className="w-6 h-6" />
              <span className="hidden xl:inline text-sm font-semibold">Košík</span>
              <AnimatePresence>
                {totalItems > 0 && (
                   <motion.span
                    key={totalItems}
                    initial={{ scale: 0 }}
                    animate={{ scale: isBouncing ? [1, 1.4, 1] : 1 }}
                    exit={{ scale: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 20 }}
                    className="absolute top-0 right-0 block h-5 w-5 rounded-full bg-burgundy text-white text-xs flex items-center justify-center transform translate-x-1/2 -translate-y-1/2 font-sans font-semibold"
                    aria-label={`${totalItems} položek v košíku`}
                  >
                    {totalItems}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <div className="lg:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" aria-label="Otevřít menu">
                    <Menu className="w-6 h-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                  <div className="flex flex-col h-full">
                     <div className="p-6 flex justify-between items-center border-b">
                      <Link to="/" className="flex items-center gap-2 text-burgundy">
                        <Wine className="w-8 h-8" />
                        <span className="text-xl font-bold font-serif uppercase">Veselý koštýř</span>
                      </Link>
                      <SheetClose asChild>
                         <Button variant="ghost" size="icon">
                            <X className="w-6 h-6" />
                            <span className="sr-only">Zavřít menu</span>
                          </Button>
                      </SheetClose>
                    </div>
                    <nav className="flex flex-col gap-6 p-6 flex-grow">
                      <SheetClose asChild>
                        <NavLink to="/obchod" className="text-xl font-semibold text-gray-600 hover:text-burgundy">Obchod</NavLink>
                      </SheetClose>
                      <SheetClose asChild>
                        <NavLink to="/balicky" className="text-xl font-semibold text-gray-600 hover:text-burgundy">Balíčky</NavLink>
                      </SheetClose>
                      <SheetClose asChild>
                        <NavLink to="/predplatne" className="text-xl font-semibold text-gray-600 hover:text-burgundy">Předplatné</NavLink>
                      </SheetClose>
                      <SheetClose asChild>
                        <NavLink to="/o-nas" className="text-xl font-semibold text-gray-600 hover:text-burgundy">O nás</NavLink>
                      </SheetClose>
                    </nav>
                    <div className="p-6 border-t">
                       <SheetClose asChild>
                          <Link to="/ucet" className="flex items-center gap-3 text-gray-600 hover:text-burgundy transition-colors duration-300 w-full text-left text-lg font-sans font-semibold">
                            <User className="w-6 h-6" />
                            <span>Můj účet</span>
                          </Link>
                       </SheetClose>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;