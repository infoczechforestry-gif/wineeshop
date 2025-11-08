import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Toaster } from '@/components/ui/toaster';
import HomePage from '@/pages/HomePage';
import ProductDetailPage from '@/pages/ProductDetailPage';
import PackagesPage from '@/pages/PackagesPage';
import CartPage from '@/pages/CartPage';
import SubscriptionPage from '@/pages/SubscriptionPage';
import ShopPage from '@/pages/ShopPage';
import AboutUsPage from '@/pages/AboutUsPage';
import AccountPage from '@/pages/AccountPage';
import BottomNav from '@/components/BottomNav';
import ShoppingCart from '@/components/ShoppingCart';
import SuccessPage from '@/pages/SuccessPage';
import ManageSubscriptionPage from '@/pages/ManageSubscriptionPage';

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header setIsCartOpen={setIsCartOpen} />
      <main className="flex-grow pb-24 md:pb-0">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/obchod" element={<ShopPage />} />
          <Route path="/o-nas" element={<AboutUsPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/balicky" element={<PackagesPage />} />
          <Route path="/kosik" element={<CartPage />} />
          <Route path="/predplatne" element={<SubscriptionPage />} />
          <Route path="/ucet" element={<AccountPage />} />
          <Route path="/ucet/predplatne/:id" element={<ManageSubscriptionPage />} />
          <Route path="/success" element={<SuccessPage />} />
        </Routes>
      </main>
      <ShoppingCart isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} />
      <Footer />
      <BottomNav />
      <Toaster />
    </div>
  );
}

export default App;