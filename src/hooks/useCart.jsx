import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { formatCurrency } from '@/api/EcommerceApi';

const CartContext = createContext();

const CART_STORAGE_KEY = 'e-commerce-cart';

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    try {
      const storedCart = localStorage.getItem(CART_STORAGE_KEY);
      return storedCart ? JSON.parse(storedCart) : [];
    } catch (error) {
      console.error("Failed to parse cart from localStorage", error);
      return [];
    }
  });
  
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if(isClient) {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    }
  }, [items, isClient]);

  const addToCart = useCallback((product, variant, quantity, availableQuantity) => {
    return new Promise((resolve, reject) => {
      if (variant.manage_inventory) {
        const existingItem = items.find(item => item.variant.id === variant.id && item.product.purchaseType === product.purchaseType);
        const currentCartQuantity = existingItem ? existingItem.quantity : 0;
        if ((currentCartQuantity + quantity) > availableQuantity) {
          const error = new Error(`Not enough stock for ${product.title} (${variant.title}). Only ${availableQuantity} left.`);
          reject(error);
          return;
        }
      }

      setItems(prevItems => {
        // Unique identifier for an item is a combination of variant ID and purchase type (and subscription details)
        const existingItemIndex = prevItems.findIndex(item => 
            item.variant.id === variant.id && 
            item.product.purchaseType === product.purchaseType &&
            JSON.stringify(item.product.subscriptionDetails) === JSON.stringify(product.subscriptionDetails)
        );

        if (existingItemIndex > -1) {
          const newItems = [...prevItems];
          newItems[existingItemIndex].quantity += quantity;
          return newItems;
        }
        return [...prevItems, { product, variant, quantity }];
      });
      resolve();
    });
  }, [items]);

  const removeItem = useCallback((variantId, purchaseType, subscriptionDetails) => {
    setItems(prevItems => prevItems.filter(item => 
        !(item.variant.id === variantId && 
          item.product.purchaseType === purchaseType &&
          JSON.stringify(item.product.subscriptionDetails) === JSON.stringify(subscriptionDetails))
    ));
  }, []);

  const updateItemQuantity = useCallback((variantId, purchaseType, subscriptionDetails, newQuantity) => {
      setItems(prevItems => {
          const itemToUpdateIndex = prevItems.findIndex(item => 
              item.variant.id === variantId && 
              item.product.purchaseType === purchaseType &&
              JSON.stringify(item.product.subscriptionDetails) === JSON.stringify(subscriptionDetails)
          );

          if (itemToUpdateIndex === -1) return prevItems;

          const itemToUpdate = prevItems[itemToUpdateIndex];

          if (itemToUpdate.variant.manage_inventory) {
              if (newQuantity > itemToUpdate.variant.inventory_quantity) {
                  console.warn("Attempted to set quantity higher than available stock.");
                  newQuantity = itemToUpdate.variant.inventory_quantity;
              }
          }
          
          if (newQuantity < 1) {
              return prevItems.filter((_, index) => index !== itemToUpdateIndex);
          }

          const newItems = [...prevItems];
          newItems[itemToUpdateIndex] = { ...itemToUpdate, quantity: newQuantity };
          return newItems;
      });
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const getCartTotal = useCallback(() => {
    if (items.length === 0) return formatCurrency(0, { code: 'CZK', symbol: 'Kč', template: '$1 Kč' });
    
    return formatCurrency(items.reduce((total, item) => {
      let price = item.variant.sale_price_in_cents ?? item.variant.price_in_cents;
      if (item.product.purchaseType === 'subscription' && item.product.subscriptionDetails?.discount) {
        price = price * (1 - item.product.subscriptionDetails.discount / 100);
      }
      return total + price * item.quantity;
    }, 0), items[0]?.variant.currency_info || { code: 'CZK', symbol: 'Kč', template: '$1 Kč' });
  }, [items]);

  const getTotalItems = useCallback(() => {
    return items.reduce((sum, item) => sum + item.quantity, 0);
  }, [items]);

  const value = useMemo(() => ({
    items,
    addToCart,
    removeItem,
    updateItemQuantity,
    clearCart,
    getCartTotal,
    getTotalItems,
  }), [items, addToCart, removeItem, updateItemQuantity, clearCart, getCartTotal, getTotalItems]);

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
};