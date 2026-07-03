import React, { useState } from 'react';
import { Product } from '../types';
import { X, Star, Heart, ShoppingCart, Check, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onAddToCart: (product: Product, quantity: number) => void;
  cartQuantity: number;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  isFavorite,
  onToggleFavorite,
  onAddToCart,
  cartQuantity,
}) => {
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'desc' | 'specs'>('desc');

  if (!product) return null;

  const savings = product.originalPrice ? product.originalPrice - product.price : 0;
  const discountPercent = product.originalPrice
    ? Math.round((savings / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
    // show brief visual feedback or close
  };

  return (
    <AnimatePresence>
      <div 
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto"
        onClick={onClose}
      >
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 30 }}
          transition={{ type: 'spring', damping: 25, stiffness: 350 }}
          className="relative w-full max-w-4xl bg-surface-white rounded-xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col md:flex-row text-text-main"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 text-outline hover:text-text-main bg-white/80 rounded-full shadow-md backdrop-blur-md transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Side: Images */}
          <div className="w-full md:w-1/2 bg-surface-container-low p-6 flex items-center justify-center relative">
            <div className="aspect-[3/4] w-full max-w-sm rounded-lg overflow-hidden shadow-inner relative">
              <img 
                src={product.image} 
                alt={product.name} 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              
              {discountPercent > 0 && (
                <span className="absolute bottom-4 left-4 bg-sale-magenta text-white font-headline-md text-headline-md px-3 py-1 rounded-full shadow-lg">
                  -{discountPercent}%
                </span>
              )}
            </div>
          </div>

          {/* Right Side: Product Details info */}
          <div className="w-full md:w-1/2 p-6 md:p-8 overflow-y-auto flex flex-col justify-between max-h-[90vh] md:max-h-none">
            <div>
              {/* Category Breadcrumb */}
              <span className="text-xs font-bold text-brand-purple tracking-wider uppercase bg-primary-fixed/30 px-2.5 py-1 rounded-full mb-3 inline-block">
                {product.category}
              </span>

              {/* Title */}
              <h2 className="font-headline-md text-headline-md text-text-main leading-tight mb-3">
                {product.name}
              </h2>

              {/* Rating and Reviews */}
              <div className="flex items-center gap-3 mb-5 border-b border-outline-variant pb-4">
                <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-label-lg text-label-lg text-yellow-700">
                    {product.rating.toFixed(1)}
                  </span>
                </div>
                <span className="font-body-sm text-body-sm text-text-muted">
                  {product.reviewsCount} отзывов в Wildberries
                </span>
              </div>

              {/* Pricing section */}
              <div className="bg-surface-container-low p-4 rounded-xl mb-6">
                <div className="flex items-baseline gap-3 mb-1">
                  <span className="font-display-lg text-3xl text-brand-purple font-black">
                    {product.price.toLocaleString('ru-RU')} ₽
                  </span>
                  {product.originalPrice && (
                    <span className="font-body-lg text-body-lg text-text-muted line-through">
                      {product.originalPrice.toLocaleString('ru-RU')} ₽
                    </span>
                  )}
                </div>
                {savings > 0 && (
                  <div className="text-xs font-bold text-emerald-600 flex items-center gap-1 mt-1">
                    <Check className="w-3.5 h-3.5" /> Вы экономите {savings.toLocaleString('ru-RU')} ₽!
                  </div>
                )}
              </div>

              {/* Tabs for specifications and description */}
              <div className="flex border-b border-outline-variant mb-4">
                <button 
                  onClick={() => setActiveTab('desc')}
                  className={`py-2 px-4 font-label-lg text-label-lg border-b-2 transition-all ${
                    activeTab === 'desc' 
                      ? 'border-brand-purple text-brand-purple' 
                      : 'border-transparent text-text-muted hover:text-text-main'
                  }`}
                >
                  Описание
                </button>
                <button 
                  onClick={() => setActiveTab('specs')}
                  className={`py-2 px-4 font-label-lg text-label-lg border-b-2 transition-all ${
                    activeTab === 'specs' 
                      ? 'border-brand-purple text-brand-purple' 
                      : 'border-transparent text-text-muted hover:text-text-main'
                  }`}
                >
                  Характеристики
                </button>
              </div>

              {/* Tab Content */}
              <div className="min-h-[120px] font-body-sm text-body-sm text-on-surface-variant leading-relaxed mb-6">
                {activeTab === 'desc' ? (
                  <p>{product.description}</p>
                ) : (
                  <div className="space-y-2">
                    {product.specs && Object.keys(product.specs).length > 0 ? (
                      Object.entries(product.specs).map(([key, val]) => (
                        <div key={key} className="flex justify-between border-b border-outline-variant/30 py-1.5">
                          <span className="text-text-muted font-medium">{key}</span>
                          <span className="text-text-main font-semibold text-right">{val}</span>
                        </div>
                      ))
                    ) : (
                      <div className="flex justify-between border-b border-outline-variant/30 py-1.5">
                        <span className="text-text-muted">Категория</span>
                        <span className="text-text-main font-semibold">{product.category}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Security and delivery seals */}
              <div className="grid grid-cols-3 gap-3 border-t border-outline-variant/40 pt-4 mb-6">
                <div className="flex flex-col items-center text-center p-2 rounded-lg bg-surface-container-low/50">
                  <Truck className="w-5 h-5 text-brand-purple mb-1" />
                  <span className="text-[10px] font-bold text-text-main">Быстрая доставка</span>
                  <span className="text-[9px] text-text-muted">Завтра от 0 ₽</span>
                </div>
                <div className="flex flex-col items-center text-center p-2 rounded-lg bg-surface-container-low/50">
                  <ShieldCheck className="w-5 h-5 text-brand-purple mb-1" />
                  <span className="text-[10px] font-bold text-text-main">100% Оригинал</span>
                  <span className="text-[9px] text-text-muted">Проверен маркой</span>
                </div>
                <div className="flex flex-col items-center text-center p-2 rounded-lg bg-surface-container-low/50">
                  <RotateCcw className="w-5 h-5 text-brand-purple mb-1" />
                  <span className="text-[10px] font-bold text-text-main">Простой возврат</span>
                  <span className="text-[9px] text-text-muted">До 21 дня без забот</span>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex items-center gap-4 mt-auto border-t border-outline-variant/40 pt-4">
              {/* Quantity Selector */}
              <div className="flex items-center border border-outline-variant rounded-lg overflow-hidden bg-surface-white">
                <button 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="px-3 py-2 hover:bg-surface-container-low active:bg-surface-container text-text-main font-bold transition-colors"
                >
                  -
                </button>
                <span className="px-3 font-semibold text-body-md text-text-main w-10 text-center">
                  {quantity}
                </span>
                <button 
                  onClick={() => setQuantity(q => q + 1)}
                  className="px-3 py-2 hover:bg-surface-container-low active:bg-surface-container text-text-main font-bold transition-colors"
                >
                  +
                </button>
              </div>

              {/* Add to Cart / Fav buttons */}
              <div className="flex-1 flex gap-2">
                <button 
                  onClick={handleAddToCart}
                  className="flex-1 py-3 bg-brand-purple hover:bg-primary text-white font-label-lg text-label-lg rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Добавить за {(product.price * quantity).toLocaleString('ru-RU')} ₽
                </button>

                <button 
                  onClick={() => onToggleFavorite(product.id)}
                  className="p-3 border border-outline-variant hover:border-sale-magenta rounded-lg transition-colors flex items-center justify-center"
                  aria-label="Add to favorites"
                >
                  <Heart 
                    className={`w-5 h-5 transition-colors ${
                      isFavorite ? 'fill-sale-magenta text-sale-magenta' : 'text-outline hover:text-sale-magenta'
                    }`} 
                  />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
