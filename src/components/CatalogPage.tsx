import React, { useState, useMemo } from 'react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';
import { Search, SlidersHorizontal, ArrowUpDown } from 'lucide-react';

interface CatalogPageProps {
  products: Product[];
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onAddToCart: (product: Product) => void;
  onSelect: (product: Product) => void;
  cartItems: { product: Product; quantity: number }[];
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

type SortType = 'popular' | 'price_asc' | 'price_desc' | 'rating';

export const CatalogPage: React.FC<CatalogPageProps> = ({
  products,
  favorites,
  onToggleFavorite,
  onAddToCart,
  onSelect,
  cartItems,
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  setSearchQuery,
}) => {
  const [sortBy, setSortBy] = useState<SortType>('popular');

  // Categories list based on types
  const categories = ['All', 'Fashion', 'Tech', 'Home', 'Kids'];

  // Filter & Sort computation
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search query filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) => p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (selectedCategory && selectedCategory !== 'All') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Sort trigger
    if (sortBy === 'price_asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price_desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } // 'popular' maintains original array order (mock popularity)

    return result;
  }, [products, searchQuery, selectedCategory, sortBy]);

  const getCartQuantity = (productId: string): number => {
    const found = cartItems.find((item) => item.product.id === productId);
    return found ? found.quantity : 0;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Search Header and filters */}
      <div className="bg-surface-white p-4 rounded-xl border border-outline-variant shadow-sm mb-6 space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 text-outline w-5 h-5" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Поиск товаров в каталоге (например, швабра, костюм, каша)..."
              className="w-full pl-10 pr-4 py-2 border border-outline-variant rounded-lg text-sm bg-surface-white focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple"
            />
          </div>

          {/* Sort selector */}
          <div className="flex items-center gap-2">
            <ArrowUpDown className="text-brand-purple w-4 h-4 shrink-0" />
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortType)}
              className="p-2 border border-outline-variant rounded-lg text-sm bg-surface-white text-text-main font-semibold focus:outline-none focus:border-brand-purple cursor-pointer"
            >
              <option value="popular">По популярности</option>
              <option value="price_asc">Сначала дешевые</option>
              <option value="price_desc">Сначала дорогие</option>
              <option value="rating">Высокий рейтинг</option>
            </select>
          </div>
        </div>

        {/* Categories horizontal scroll pills */}
        <div className="flex gap-2 overflow-x-auto hide-scrollbar py-1">
          {categories.map((cat) => (
            <button 
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full font-label-md text-label-md shrink-0 transition-all ${
                selectedCategory === cat 
                  ? 'bg-brand-purple text-white shadow-sm scale-105' 
                  : 'bg-surface-container hover:bg-surface-container-high text-on-surface-variant'
              }`}
            >
              {cat === 'All' ? 'Все категории' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-headline-md text-xl font-bold text-text-main">
          {selectedCategory === 'All' ? 'Каталог товаров' : selectedCategory}
          <span className="text-sm font-normal text-text-muted ml-2">
            Найдено {filteredProducts.length} результатов
          </span>
        </h2>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-16 bg-surface-white rounded-xl border border-outline-variant">
          <SlidersHorizontal className="w-12 h-12 mx-auto text-outline/40 mb-4" />
          <p className="font-headline-md text-headline-md text-text-muted mb-1">Ничего не найдено</p>
          <p className="font-body-sm text-body-sm text-text-muted/80">Попробуйте изменить поисковый запрос или выбрать другую категорию</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filteredProducts.map((product) => (
            <ProductCard 
              key={product.id}
              product={product}
              isFavorite={favorites.includes(product.id)}
              onToggleFavorite={onToggleFavorite}
              onAddToCart={onAddToCart}
              onSelect={onSelect}
              cartQuantity={getCartQuantity(product.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};
