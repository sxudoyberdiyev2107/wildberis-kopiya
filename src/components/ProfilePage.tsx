import React, { useState } from 'react';
import { UserProfile, Order } from '../types';
import { User, MapPin, Phone, Mail, Award, Wallet, ShoppingBag, Edit3, Check } from 'lucide-react';
import { motion } from 'motion/react';

interface ProfilePageProps {
  user: UserProfile;
  onUpdateAddress: (newAddress: string) => void;
  orders: Order[];
}

export const ProfilePage: React.FC<ProfilePageProps> = ({
  user,
  onUpdateAddress,
  orders,
}) => {
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [addressInput, setAddressInput] = useState(user.address);

  const handleSaveAddress = () => {
    onUpdateAddress(addressInput);
    setIsEditingAddress(false);
  };

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'Delivered':
        return 'bg-emerald-100 text-emerald-800';
      case 'In Transit':
        return 'bg-amber-100 text-amber-800 animate-pulse';
      case 'Cancelled':
        return 'bg-rose-100 text-rose-800';
      case 'Processing':
        return 'bg-indigo-100 text-indigo-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusLabel = (status: Order['status']) => {
    switch (status) {
      case 'Delivered':
        return 'Доставлен';
      case 'In Transit':
        return 'В пути';
      case 'Cancelled':
        return 'Отменен';
      case 'Processing':
        return 'В обработке';
      default:
        return 'Новый';
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      {/* Profile Overview Card */}
      <div className="bg-surface-white p-6 rounded-xl border border-outline-variant shadow-sm flex flex-col md:flex-row items-center gap-6">
        <img 
          src={user.avatar} 
          alt={user.name} 
          className="w-24 h-24 rounded-full object-cover border-4 border-brand-purple/20 shadow-md shrink-0"
        />
        <div className="flex-1 text-center md:text-left space-y-2">
          <h1 className="font-headline-lg text-2xl font-black text-text-main flex items-center justify-center md:justify-start gap-2">
            {user.name}
            <span className="text-xs bg-brand-purple text-white px-2 py-0.5 rounded-full uppercase tracking-wider font-semibold">
              PRO
            </span>
          </h1>
          
          <div className="flex flex-col md:flex-row gap-3 md:gap-6 justify-center md:justify-start text-sm text-text-muted">
            <span className="flex items-center justify-center gap-1.5">
              <Phone className="w-4 h-4 text-brand-purple" /> {user.phone}
            </span>
            <span className="flex items-center justify-center gap-1.5">
              <Mail className="w-4 h-4 text-brand-purple" /> {user.email}
            </span>
          </div>
        </div>
      </div>

      {/* Metrics Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Balance card */}
        <div className="bg-surface-white p-5 rounded-xl border border-outline-variant shadow-sm flex items-center gap-4">
          <div className="p-3 bg-primary-fixed/20 rounded-xl text-brand-purple">
            <Wallet className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-text-muted block font-semibold uppercase tracking-wider">Баланс кошелька</span>
            <span className="text-xl font-bold text-text-main">{user.balance.toLocaleString('ru-RU')} ₽</span>
          </div>
        </div>

        {/* Loyalty Bonuses */}
        <div className="bg-surface-white p-5 rounded-xl border border-outline-variant shadow-sm flex items-center gap-4">
          <div className="p-3 bg-pink-100 rounded-xl text-sale-magenta">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-text-muted block font-semibold uppercase tracking-wider">Бонусные рубли</span>
            <span className="text-xl font-bold text-text-main">{user.bonuses} б.</span>
          </div>
        </div>

        {/* Loyalty Level */}
        <div className="bg-surface-white p-5 rounded-xl border border-outline-variant shadow-sm flex items-center gap-4">
          <div className="p-3 bg-amber-100 rounded-xl text-amber-600">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-text-muted block font-semibold uppercase tracking-wider">Ваша скидка WB</span>
            <span className="text-xl font-bold text-brand-purple">Постоянная 10%</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Shipping Address management */}
        <div className="lg:col-span-1 bg-surface-white p-5 rounded-xl border border-outline-variant shadow-sm h-fit">
          <h2 className="font-label-lg text-label-lg text-text-main mb-4 flex items-center gap-2 border-b border-outline-variant/40 pb-2">
            <MapPin className="w-4 h-4 text-brand-purple" /> Адрес доставки
          </h2>

          {isEditingAddress ? (
            <div className="space-y-3">
              <textarea 
                value={addressInput}
                onChange={(e) => setAddressInput(e.target.value)}
                className="w-full p-2.5 border border-outline-variant rounded-lg text-sm bg-surface-white focus:outline-none focus:border-brand-purple"
                rows={3}
              />
              <button 
                onClick={handleSaveAddress}
                className="w-full py-2 bg-brand-purple hover:bg-primary text-white font-label-md rounded-lg transition-colors flex items-center justify-center gap-1.5"
              >
                <Check className="w-4 h-4" /> Сохранить адрес
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-sm text-on-surface-variant leading-relaxed">
                {user.address}
              </p>
              <button 
                onClick={() => setIsEditingAddress(true)}
                className="w-full py-2 border border-outline-variant hover:border-brand-purple text-text-main hover:text-brand-purple font-label-md rounded-lg transition-all flex items-center justify-center gap-1.5"
              >
                <Edit3 className="w-4 h-4" /> Изменить адрес
              </button>
            </div>
          )}
        </div>

        {/* Orders list */}
        <div className="lg:col-span-2 bg-surface-white p-5 rounded-xl border border-outline-variant shadow-sm">
          <h2 className="font-label-lg text-label-lg text-text-main mb-4 flex items-center gap-2 border-b border-outline-variant/40 pb-2">
            <ShoppingBag className="w-4 h-4 text-brand-purple" /> История заказов
          </h2>

          {orders.length === 0 ? (
            <div className="text-center py-12 text-text-muted">
              У вас пока нет оформленных заказов.
            </div>
          ) : (
            <div className="space-y-4 max-h-[450px] overflow-y-auto pr-1">
              {orders.map((order) => (
                <div 
                  key={order.id}
                  className="p-4 border border-outline-variant rounded-xl space-y-3 bg-surface-container-low/40 hover:border-brand-purple/20 transition-colors"
                >
                  <div className="flex justify-between items-center flex-wrap gap-2">
                    <div>
                      <span className="font-bold text-sm text-text-main block">Заказ {order.id}</span>
                      <span className="text-[11px] text-text-muted">{order.date}</span>
                    </div>
                    <span className={`text-xs px-2.5 py-1 rounded-full font-bold ${getStatusColor(order.status)}`}>
                      {getStatusLabel(order.status)}
                    </span>
                  </div>

                  {/* Order items review */}
                  <div className="flex gap-2 overflow-x-auto py-1.5">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 bg-surface-white border border-outline-variant/50 p-1.5 rounded-lg shrink-0">
                        <img 
                          src={item.image} 
                          alt={item.productName} 
                          referrerPolicy="no-referrer"
                          className="w-8 h-10 object-cover rounded bg-surface-container-low"
                        />
                        <div className="text-[10px] max-w-[120px]">
                          <p className="truncate font-semibold text-text-main">{item.productName}</p>
                          <p className="text-text-muted">{item.quantity} шт. x {item.price} ₽</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center pt-2 border-t border-outline-variant/30">
                    <span className="text-xs text-text-muted">Сумма заказа:</span>
                    <span className="font-bold text-sm text-brand-purple">{order.total.toLocaleString('ru-RU')} ₽</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
