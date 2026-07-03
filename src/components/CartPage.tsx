import React, { useState } from 'react';
import { CartItem, Product, UserProfile } from '../types';
import { Trash2, ShoppingBag, Plus, Minus, ArrowRight, CheckCircle2, Ticket } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CartPageProps {
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: (total: number, items: CartItem[]) => void;
  user: UserProfile;
}

export const CartPage: React.FC<CartPageProps> = ({
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  user,
}) => {
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');
  const [checkoutComplete, setCheckoutComplete] = useState(false);
  const [receiptOrder, setReceiptOrder] = useState<{ id: string; total: number; date: string } | null>(null);

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const originalSubtotal = cartItems.reduce((acc, item) => {
    const originalPrice = item.product.originalPrice || item.product.price;
    return acc + originalPrice * item.quantity;
  }, 0);

  const discountAmount = subtotal * (discountPercent / 100);
  const deliveryCost = subtotal > 1500 ? 0 : 250;
  const total = subtotal - discountAmount + deliveryCost;
  const totalSavings = (originalSubtotal - subtotal) + discountAmount;

  const handleApplyPromo = () => {
    setPromoError('');
    setPromoSuccess('');
    const code = promoCode.trim().toUpperCase();

    if (code === 'SUMMER80') {
      setDiscountPercent(80);
      setPromoSuccess('Промокод SUMMER80 применен! Скидка 80%!');
    } else if (code === 'WILD10') {
      setDiscountPercent(10);
      setPromoSuccess('Промокод WILD10 применен! Скидка 10%!');
    } else if (code === 'FREE250') {
      setDiscountPercent(15);
      setPromoSuccess('Промокод FREE250 применен! Скидка 15%!');
    } else {
      setPromoError('Неверный промокод. Попробуйте "SUMMER80"');
    }
  };

  const handleCompleteCheckout = () => {
    if (cartItems.length === 0) return;
    const orderId = 'WB-' + Math.floor(100000 + Math.random() * 900000);
    const dateStr = new Date().toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    setReceiptOrder({
      id: orderId,
      total: total,
      date: dateStr,
    });
    setCheckoutComplete(true);
    onCheckout(total, cartItems);
  };

  if (checkoutComplete && receiptOrder) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl mx-auto my-8 p-6 bg-surface-white rounded-xl border border-outline-variant text-center shadow-lg"
      >
        <div className="flex justify-center mb-4">
          <CheckCircle2 className="w-16 h-16 text-emerald-500 animate-bounce" />
        </div>
        <h2 className="font-headline-md text-headline-md font-bold text-text-main mb-2">
          Заказ успешно оформлен!
        </h2>
        <p className="font-body-sm text-body-sm text-text-muted mb-6">
          Спасибо за покупку в Wildberries. Наш курьер свяжется с вами в ближайшее время.
        </p>

        {/* Receipt Box */}
        <div className="bg-surface-container-low p-6 rounded-lg text-left border border-outline-variant/50 max-w-md mx-auto mb-6 font-mono text-sm">
          <div className="text-center font-bold pb-4 border-b border-dashed border-outline-variant/60 mb-4 text-brand-purple">
            WILDBERRIES ЧЕК
          </div>
          <div className="flex justify-between mb-2">
            <span>Номер заказа:</span>
            <span className="font-bold text-text-main">{receiptOrder.id}</span>
          </div>
          <div className="flex justify-between mb-2">
            <span>Дата заказа:</span>
            <span>{receiptOrder.date}</span>
          </div>
          <div className="flex justify-between mb-4 pb-2 border-b border-dashed border-outline-variant/60">
            <span>Адрес доставки:</span>
            <span className="text-right truncate max-w-[200px]">{user.address}</span>
          </div>

          <div className="space-y-1 mb-4">
            {cartItems.map((item) => (
              <div key={item.product.id} className="flex justify-between text-xs text-on-surface-variant">
                <span className="truncate max-w-[220px]">{item.product.name}</span>
                <span>{item.quantity} x {item.product.price} ₽</span>
              </div>
            ))}
          </div>

          <div className="flex justify-between font-bold text-text-main text-base pt-2 border-t border-dashed border-outline-variant/60">
            <span>ИТОГО К ОПЛАТЕ:</span>
            <span>{receiptOrder.total.toLocaleString('ru-RU')} ₽</span>
          </div>
        </div>

        <button 
          onClick={() => {
            setCheckoutComplete(false);
            setReceiptOrder(null);
            setPromoCode('');
            setDiscountPercent(0);
            setPromoSuccess('');
          }}
          className="px-6 py-2 bg-brand-purple text-white font-label-lg rounded-lg hover:bg-primary transition-colors inline-flex items-center gap-2"
        >
          <ShoppingBag className="w-4 h-4" /> Вернуться на главную
        </button>
      </motion.div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <h1 className="font-headline-lg text-2xl md:text-3xl font-black text-text-main mb-6 flex items-center gap-3">
        <ShoppingBag className="text-brand-purple w-8 h-8" /> Корзина 
        {cartItems.length > 0 && (
          <span className="text-sm font-semibold bg-brand-purple text-white px-2.5 py-0.5 rounded-full">
            {cartItems.reduce((acc, i) => acc + i.quantity, 0)} товаров
          </span>
        )}
      </h1>

      {cartItems.length === 0 ? (
        <div className="text-center py-16 bg-surface-white rounded-xl border border-outline-variant">
          <ShoppingBag className="w-16 h-16 mx-auto text-outline/40 mb-4" />
          <p className="font-headline-md text-headline-md text-text-muted mb-2">Ваша корзина пуста</p>
          <p className="font-body-sm text-body-sm text-text-muted/80 mb-6">Добавьте товары из каталога, чтобы начать покупки</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main items panel */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence>
              {cartItems.map((item) => (
                <motion.div 
                  key={item.product.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 50 }}
                  className="bg-surface-white p-4 rounded-xl border border-outline-variant flex items-center gap-4 relative group hover:border-brand-purple/40 transition-colors"
                >
                  <img 
                    src={item.product.image} 
                    alt={item.product.name} 
                    referrerPolicy="no-referrer"
                    className="w-20 h-24 object-cover rounded-lg bg-surface-container-low"
                  />
                  <div className="flex-1 min-w-0 pr-8">
                    <span className="text-[10px] font-bold text-brand-purple uppercase bg-primary-fixed/20 px-2 py-0.5 rounded-full inline-block mb-1">
                      {item.product.category}
                    </span>
                    <h3 className="font-body-sm text-body-sm font-semibold text-text-main truncate">
                      {item.product.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="font-price-lg text-price-lg text-brand-purple">
                        {item.product.price} ₽
                      </span>
                      {item.product.originalPrice && (
                        <span className="font-body-sm text-body-sm text-text-muted line-through">
                          {item.product.originalPrice} ₽
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Quantity Actions */}
                  <div className="flex items-center gap-2 border border-outline-variant rounded-lg overflow-hidden bg-surface-white shrink-0">
                    <button 
                      onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                      className="px-2.5 py-1.5 hover:bg-surface-container-low text-text-main font-bold text-xs"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-1 text-xs font-bold text-text-main w-6 text-center">
                      {item.quantity}
                    </span>
                    <button 
                      onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                      className="px-2.5 py-1.5 hover:bg-surface-container-low text-text-main font-bold text-xs"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Delete Trigger */}
                  <button 
                    onClick={() => onRemoveItem(item.product.id)}
                    className="absolute top-4 right-4 text-outline/50 hover:text-sale-magenta p-1 hover:bg-surface-container-low rounded transition-colors"
                    aria-label="Delete item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Checkout & Summary Panel */}
          <div className="space-y-6">
            {/* Promo Code section */}
            <div className="bg-surface-white p-4 rounded-xl border border-outline-variant shadow-sm">
              <h3 className="font-label-lg text-label-lg text-text-main mb-3 flex items-center gap-2">
                <Ticket className="w-4 h-4 text-brand-purple" /> Промокод на скидку
              </h3>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Например, SUMMER80"
                  className="flex-1 p-2 border border-outline-variant rounded-lg text-sm bg-surface-white focus:outline-none focus:border-brand-purple font-mono uppercase text-center"
                />
                <button 
                  onClick={handleApplyPromo}
                  className="px-4 py-2 bg-brand-purple hover:bg-primary text-white font-label-lg rounded-lg transition-colors"
                >
                  Ввод
                </button>
              </div>
              {promoError && <p className="text-xs font-bold text-rose-600 mt-2">{promoError}</p>}
              {promoSuccess && <p className="text-xs font-bold text-emerald-600 mt-2">{promoSuccess}</p>}
              <div className="mt-3 text-[11px] text-text-muted/90 bg-primary-fixed/20 p-2 rounded leading-tight">
                💡 Промокод <strong className="text-brand-purple font-mono">SUMMER80</strong> дает скидку 80% на всю сумму!
              </div>
            </div>

            {/* Calculations Box */}
            <div className="bg-surface-white p-5 rounded-xl border border-outline-variant shadow-sm space-y-4">
              <h3 className="font-label-lg text-label-lg text-text-main border-b border-outline-variant/40 pb-3">
                Детали заказа
              </h3>

              <div className="space-y-2 text-sm text-on-surface-variant">
                <div className="flex justify-between">
                  <span>Стоимость товаров</span>
                  <span>{subtotal.toLocaleString('ru-RU')} ₽</span>
                </div>
                {discountPercent > 0 && (
                  <div className="flex justify-between text-emerald-600 font-semibold">
                    <span>Скидка по промокоду ({discountPercent}%)</span>
                    <span>-{discountAmount.toLocaleString('ru-RU')} ₽</span>
                  </div>
                )}
                {totalSavings > (discountPercent > 0 ? discountAmount : 0) && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Скидки от бренда</span>
                    <span>-{(originalSubtotal - subtotal).toLocaleString('ru-RU')} ₽</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Доставка курьером</span>
                  <span>{deliveryCost === 0 ? 'Бесплатно' : `${deliveryCost} ₽`}</span>
                </div>
                {deliveryCost > 0 && (
                  <p className="text-[10px] text-text-muted text-right">
                    Сделайте заказ от 1 500 ₽ для бесплатной доставки!
                  </p>
                )}
              </div>

              <div className="border-t border-outline-variant/40 pt-4 flex justify-between items-baseline">
                <span className="font-label-lg text-label-lg text-text-main">Итого:</span>
                <span className="font-display-lg text-2xl text-brand-purple font-black">
                  {total.toLocaleString('ru-RU')} ₽
                </span>
              </div>

              {totalSavings > 0 && (
                <div className="bg-emerald-50 text-emerald-800 text-xs font-bold p-3 rounded-lg text-center">
                  🎉 Вы сохранили {totalSavings.toLocaleString('ru-RU')} ₽ на этой покупке!
                </div>
              )}

              {/* Action Button */}
              <button 
                onClick={handleCompleteCheckout}
                className="w-full py-3 bg-sale-magenta hover:bg-secondary-container text-white font-label-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 text-base font-black uppercase tracking-wider"
              >
                Оформить заказ <ArrowRight className="w-5 h-5" />
              </button>

              <div className="text-[10px] text-text-muted text-center pt-2 leading-tight">
                Нажимая кнопку, вы соглашаетесь с условиями оферты и доставки маркетплейса Wildberries.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
