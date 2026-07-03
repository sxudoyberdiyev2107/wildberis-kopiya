import React from 'react';
import { Product } from '../types';
import { Heart, Star, ShoppingCart } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onAddToCart: (product: Product) => void;
  onSelect: (product: Product) => void;
  cartQuantity: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isFavorite,
  onToggleFavorite,
  onAddToCart,
  onSelect,
  cartQuantity,
}) => {
  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <motion.article 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      id={`product-card-${product.id}`}
      className="bg-surface-white rounded-lg border border-outline-variant overflow-hidden flex flex-col relative group cursor-pointer shadow-sm hover:shadow-md transition-shadow"
    >
      {/* Product Image Stage */}
      <div 
        onClick={() => onSelect(product)}
        className="aspect-[3/4] relative overflow-hidden bg-surface-container-low"
      >
        <img 
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" 
          referrerPolicy="no-referrer"
          loading="lazy" 
          src={product.image} 
          alt={product.name}
        />
        
        {/* Badges */}
        {discountPercent > 0 && (
          <div id={`badge-sale-${product.id}`} className="absolute bottom-2 left-2 bg-sale-magenta text-white font-label-md text-label-md px-2 py-0.5 rounded-full z-10 animate-pulse">
            -{discountPercent}%
          </div>
        )}
        {!product.originalPrice && product.badge && (
          <div id={`badge-${product.badge}-${product.id}`} className="absolute bottom-2 left-2 bg-surface-tint text-white font-label-md text-label-md px-2 py-0.5 rounded-full z-10">
            {product.badge}
          </div>
        )}

        {/* Favorite Button */}
        <button 
          id={`favorite-btn-${product.id}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(product.id);
          }}
          className="absolute top-2 right-2 p-1.5 bg-white/80 rounded-full backdrop-blur-sm text-outline hover:text-brand-purple hover:scale-110 active:scale-90 transition-all z-10"
          aria-label="Add to favorites"
        >
          <Heart 
            className={`w-5 h-5 transition-colors ${
              isFavorite ? 'fill-sale-magenta text-sale-magenta' : 'text-outline hover:text-sale-magenta'
            }`} 
          />
        </button>
      </div>

      {/* Content details */}
      <div className="p-3 flex flex-col flex-grow">
        <div onClick={() => onSelect(product)} className="flex items-baseline gap-2 mb-1">
          <span className="font-price-lg text-price-lg text-brand-purple">
            {product.price.toLocaleString('ru-RU')} ₽
          </span>
          {product.originalPrice && (
            <span className="font-body-sm text-body-sm text-text-muted line-through">
              {product.originalPrice.toLocaleString('ru-RU')} ₽
            </span>
          )}
        </div>
        
        <h3 
          onClick={() => onSelect(product)}
          className="font-body-sm text-body-sm text-text-main line-clamp-2 leading-tight mb-2 flex-grow hover:text-brand-purple transition-colors"
        >
          {product.name}
        </h3>

        {/* Stars / Reviews */}
        <div 
          onClick={() => onSelect(product)}
          className="flex items-center gap-1 mb-3"
        >
          <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
          <span className="font-label-md text-label-md text-text-muted">
            {product.rating.toFixed(1)} ({product.reviewsCount >= 1000 ? `${(product.reviewsCount / 1000).toFixed(0)}k` : product.reviewsCount})
          </span>
        </div>

        {/* Add to Cart Button */}
        <button 
          id={`add-to-cart-${product.id}`}
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart(product);
          }}
          className={`w-full py-2 font-label-lg text-label-lg rounded-lg transition-all duration-300 flex items-center justify-center gap-1.5 ${
            cartQuantity > 0 
              ? 'bg-primary-fixed text-primary-fixed-dim hover:bg-brand-purple hover:text-white border border-brand-purple/20' 
              : 'bg-brand-purple hover:bg-primary-container text-white active:scale-95'
          }`}
        >
          <ShoppingCart className="w-4 h-4" />
          {cartQuantity > 0 ? `В корзине (${cartQuantity})` : 'В корзину'}
        </button>
      </div>
    </motion.article>
  );
};
