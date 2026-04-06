import { useState, useMemo } from 'react';
import { ENTREPRENEURS, type ENTREPRENEUR } from '@/data/entrepreneurs';

export function useDirectory() {
  const [items, setItems] = useState<ENTREPRENEUR[]>(ENTREPRENEURS);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const [city, setCity] = useState<string | "all">("all");

  const categories = useMemo(() => {
    const cats = new Set(items.map(item => item.category));
    return Array.from(cats).sort();
  }, [items]);

  const cities = useMemo(() => {
    const cts = new Set(items.map(item => item.city));
    return Array.from(cts).sort();
  }, [items]);

  const filtered = useMemo(() => {
    return items.filter(item => {
      // Category match
      if (category && item.category !== category) return false;
      
      // City match
      if (city && city !== "all" && item.city !== city) return false;
      
      // Search match
      if (search.trim()) {
        const query = search.toLowerCase();
        const searchableText = `
          ${item.name} 
          ${item.category} 
          ${item.city} 
          ${item.description} 
          ${item.tags.join(" ")}
        `.toLowerCase();
        
        if (!searchableText.includes(query)) return false;
      }
      
      return true;
    });
  }, [items, search, category, city]);

  const destaques = useMemo(() => {
    return items.filter(item => item.isFeatured);
  }, [items]);

  const recentes = useMemo(() => {
    return [...items]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 4);
  }, [items]);

  const isFiltering = search.trim().length > 0 || category !== null || (city !== null && city !== "all");

  const addBusiness = (newItem: Omit<ENTREPRENEUR, 'id' | 'dataCadastro'>) => {
    const business: ENTREPRENEUR = {
      ...newItem,
      id: Math.max(0, ...items.map(i => i.id)) + 1,
      createdAt: new Date().toISOString()
    };
    setItems([business, ...items]);
  };

  return {
    items,
    filtered,
    destaques,
    recentes,
    search,
    setSearch,
    category,
    setCategory,
    city,
    setCity,
    categories,
    cities,
    isFiltering,
    addBusiness
  };
}
