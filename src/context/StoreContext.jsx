import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { DEFAULT_SITE_CONFIG } from '../config/siteConfig';
import { PRODUCT_CATEGORIES, SEED_PRODUCTS } from '../data/products';
import { SEED_GALLERY } from '../data/gallery';
import { apiRequest } from '../utils/api';

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_SITE_CONFIG);
  const [categories, setCategories] = useState(PRODUCT_CATEGORIES);
  const [products, setProducts] = useState(SEED_PRODUCTS);
  const [gallery, setGallery] = useState(SEED_GALLERY);
  const [backendConnected, setBackendConnected] = useState(false);

  const refreshStore = useCallback(async () => {
    try {
      const data = await apiRequest('/api/bootstrap');
      setBackendConnected(true);
      if (data.settings) {
        setSettings((prev) => ({ ...prev, ...data.settings }));
      }
      if (Array.isArray(data.categories) && data.categories.length > 0) {
        setCategories(data.categories);
      }
      // Merge backend-added custom products/gallery with seed catalogue so catalogue is never empty
      if (Array.isArray(data.products) && data.products.length > 0) {
        setProducts(data.products);
      } else {
        setProducts(SEED_PRODUCTS);
      }
      if (Array.isArray(data.gallery) && data.gallery.length > 0) {
        const customCompleted = data.gallery;
        setGallery([...customCompleted, ...SEED_GALLERY]);
      } else {
        setGallery(SEED_GALLERY);
      }
    } catch {
      // Backend API not running (e.g. pure static preview). Keep rich seed data gracefully.
      setBackendConnected(false);
    }
  }, []);

  useEffect(() => {
    refreshStore();
  }, [refreshStore]);

  return (
    <StoreContext.Provider
      value={{
        settings,
        categories,
        products,
        gallery,
        backendConnected,
        refreshStore,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
