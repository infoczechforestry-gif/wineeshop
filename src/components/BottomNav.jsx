import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Wine, Package, ShoppingCart, User } from 'lucide-react';

const BottomNav = () => {
  const navItems = [
    { icon: Home, label: 'Domů', path: '/' },
    { icon: Wine, label: 'Obchod', path: '/obchod' },
    { icon: Package, label: 'Předplatné', path: '/predplatne' },
    { icon: ShoppingCart, label: 'Košík', path: '/kosik' },
    { icon: User, label: 'Účet', path: '/ucet' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-[0_-2px_10px_rgba(0,0,0,0.05)] h-20 flex md:hidden z-40">
      <div className="flex justify-around w-full">
        {navItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center text-center px-2 pt-2 transition-colors duration-300 w-full ${
                isActive ? 'text-burgundy' : 'text-gray-500 hover:text-burgundy'
              }`
            }
          >
            <item.icon className="w-6 h-6 mb-1" />
            <span className="text-xs font-medium">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;