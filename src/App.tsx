import React, { useState, useEffect } from 'react';
import { PRODUCTS, INITIAL_USER } from './data';
import { Product, CartItem, UserProfile, Order, TabType } from './types';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CatalogPage } from './components/CatalogPage';
import { CartPage } from './components/CartPage';
import { ProfilePage } from './components/ProfilePage';
import { 
  Menu, 
  Search, 
  Camera, 
  Home as HomeIcon, 
  Grid, 
  ShoppingCart, 
  User, 
  Heart, 
  Tag, 
  Sparkles,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  // State variables
  const [activeTab, setActiveTab] = useState<TabType>('Home');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [orders, setOrders] = useState<Order[]>([
    {
      id: 'WB-849102',
      date: '28 июня 2026 г., 11:24',
      items: [
        {
          productName: 'Гель для душа с кислотами против воспалений 240мл',
          price: 890,
          quantity: 1,
          image: 'https://lh3.googleusercontent.com/aida/AP1WRLvFiybVuRnwe3pl_Z63nFWJDg9MrbZgz92g_G1Ezfhd8BiUfAn_G0zGzaU5RKXgbWqMqEXMtp70R3Ljajwgi-CS83x66_goZzXZE8GuH0-rZwxEAA-ESyIa7lcQXs9bnEGyH8w3kuH_nd_UjmiXqAxYWDydleXRm0bi7G2rKtXMq_KjP2mlZ68ZZfCh14JaQn_EaWad32d5KTsnj1p42rye8o0WhAlCFlldG9TNrfKebxD3SpD-cBoQMPo'
        }
      ],
      total: 890,
      status: 'Delivered'
    }
  ]);

  // Read state from localStorage on first mount
  useEffect(() => {
    const savedCart = localStorage.getItem('wb_cart');
    const savedFavs = localStorage.getItem('wb_favorites');
    const savedOrders = localStorage.getItem('wb_orders');
    const savedUser = localStorage.getItem('wb_user');

    if (savedCart) setCartItems(JSON.parse(savedCart));
    if (savedFavs) setFavorites(JSON.parse(savedFavs));
    if (savedOrders) setOrders(JSON.parse(savedOrders));
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  // Save changes to localStorage
  const saveCartToStorage = (newCart: CartItem[]) => {
    setCartItems(newCart);
    localStorage.setItem('wb_cart', JSON.stringify(newCart));
  };

  const handleToggleFavorite = (id: string) => {
    let updated;
    if (favorites.includes(id)) {
      updated = favorites.filter(favId => favId !== id);
    } else {
      updated = [...favorites, id];
    }
    setFavorites(updated);
    localStorage.setItem('wb_favorites', JSON.stringify(updated));
  };

  const handleAddToCart = (product: Product, quantityToAdding = 1) => {
    const existingIndex = cartItems.findIndex(item => item.product.id === product.id);
    let updatedCart: CartItem[] = [];

    if (existingIndex >= 0) {
      updatedCart = [...cartItems];
      updatedCart[existingIndex].quantity += quantityToAdding;
    } else {
      updatedCart = [...cartItems, { product, quantity: quantityToAdding }];
    }

    saveCartToStorage(updatedCart);
  };

  const handleUpdateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveCartItem(productId);
      return;
    }
    const updatedCart = cartItems.map(item => 
      item.product.id === productId ? { ...item, quantity } : item
    );
    saveCartToStorage(updatedCart);
  };

  const handleRemoveCartItem = (productId: string) => {
    const updatedCart = cartItems.filter(item => item.product.id !== productId);
    saveCartToStorage(updatedCart);
  };

  const handleCheckout = (total: number, items: CartItem[]) => {
    const orderItems = items.map(i => ({
      productName: i.product.name,
      price: i.product.price,
      quantity: i.quantity,
      image: i.product.image
    }));

    const newOrder: Order = {
      id: 'WB-' + Math.floor(100000 + Math.random() * 900000),
      date: new Date().toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      items: orderItems,
      total: total,
      status: 'Processing'
    };

    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    localStorage.setItem('wb_orders', JSON.stringify(updatedOrders));

    // Deduct from profile balance
    const updatedUser = {
      ...user,
      balance: Math.max(0, user.balance - total),
      bonuses: user.bonuses + Math.floor(total * 0.05) // 5% cashback in bonuses!
    };
    setUser(updatedUser);
    localStorage.setItem('wb_user', JSON.stringify(updatedUser));

    // Clear cart
    saveCartToStorage([]);
  };

  const handleUpdateAddress = (newAddress: string) => {
    const updatedUser = { ...user, address: newAddress };
    setUser(updatedUser);
    localStorage.setItem('wb_user', JSON.stringify(updatedUser));
  };

  // Switch to catalog pre-filtered by category
  const handleCategoryClick = (categoryName: string) => {
    setSelectedCategory(categoryName);
    setSearchQuery('');
    setActiveTab('Catalog');
  };

  // Header Search form handler
  const handleHeaderSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setActiveTab('Catalog');
    }
  };

  // Fetch unique item counts for cart badge
  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  // Best Sellers list (first 5 core products)
  const hitsProducts = PRODUCTS.slice(0, 5);

  return (
    <div className="min-h-screen bg-background text-text-main pb-[85px] md:pb-8 flex flex-col justify-between">
      <div>
        {/* TopAppBar Header (Responsive) */}
        <header className="bg-primary dark:bg-primary-fixed-dim top-0 sticky z-50 flex flex-col w-full px-margin-mobile md:px-margin-desktop pt-4 pb-3 shadow-md">
          <div className="max-w-7xl w-full mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button 
                  aria-label="Menu" 
                  className="text-on-primary hover:opacity-90 active:opacity-80 active:scale-95 transition-transform"
                >
                  <Menu className="w-8 h-8" />
                </button>
                <h1 
                  onClick={() => setActiveTab('Home')}
                  className="text-2xl font-black tracking-tighter text-on-primary cursor-pointer select-none font-display-lg"
                >
                  WILDBERRIES
                </h1>
              </div>

              {/* Mobile Profile quick access */}
              <div className="flex md:hidden items-center gap-3">
                <button 
                  onClick={() => setActiveTab('Profile')} 
                  className="text-on-primary hover:scale-105 transition-all"
                >
                  <img src={user.avatar} className="w-8 h-8 rounded-full border border-white/20" alt="Avatar" />
                </button>
              </div>
            </div>

            {/* Functional Search Bar */}
            <form onSubmit={handleHeaderSearchSubmit} className="relative w-full md:max-w-lg">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-outline">
                <Search className="w-5 h-5" />
              </div>
              <input 
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full p-2 pl-10 text-body-sm text-text-main border border-outline-variant rounded-lg bg-surface-white focus:ring-2 focus:ring-brand-purple focus:border-brand-purple h-10 outline-none placeholder:text-text-muted/70 text-sm font-semibold shadow-inner" 
                placeholder="Я ищу..." 
                required
              />
              <button 
                type="button"
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-outline hover:text-brand-purple"
              >
                <Camera className="w-5 h-5" />
              </button>
            </form>

            {/* Desktop Navigation Header */}
            <div className="hidden md:flex items-center gap-6 text-on-primary font-label-lg text-label-lg">
              <button 
                onClick={() => { setActiveTab('Home'); }}
                className={`flex items-center gap-1.5 transition-all hover:opacity-80 ${activeTab === 'Home' ? 'underline decoration-2 underline-offset-4 text-white' : 'opacity-85'}`}
              >
                <HomeIcon className="w-4 h-4" /> Главная
              </button>
              <button 
                onClick={() => { setActiveTab('Catalog'); setSelectedCategory('All'); setSearchQuery(''); }}
                className={`flex items-center gap-1.5 transition-all hover:opacity-80 ${activeTab === 'Catalog' ? 'underline decoration-2 underline-offset-4 text-white' : 'opacity-85'}`}
              >
                <Grid className="w-4 h-4" /> Каталог
              </button>
              <button 
                onClick={() => { setActiveTab('Cart'); }}
                className={`flex items-center gap-1.5 transition-all hover:opacity-80 relative ${activeTab === 'Cart' ? 'underline decoration-2 underline-offset-4 text-white' : 'opacity-85'}`}
              >
                <ShoppingCart className="w-4 h-4" /> Корзина
                {totalCartCount > 0 && (
                  <span className="absolute -top-2.5 -right-3.5 bg-sale-magenta text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full shadow-md animate-pulse">
                    {totalCartCount}
                  </span>
                )}
              </button>
              <button 
                onClick={() => { setActiveTab('Profile'); }}
                className={`flex items-center gap-1.5 transition-all hover:opacity-80 ${activeTab === 'Profile' ? 'underline decoration-2 underline-offset-4 text-white' : 'opacity-85'}`}
              >
                <User className="w-4 h-4" /> Кабинет
              </button>
            </div>
          </div>
        </header>

        {/* Dynamic Canvas Container */}
        <main className="w-full max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-4">
          <AnimatePresence mode="wait">
            {activeTab === 'Home' && (
              <motion.div 
                key="home"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                {/* Horizontal Scrolling Promo Banners */}
                <section className="px-margin-mobile md:px-0 mt-2">
                  <div className="flex gap-4 overflow-x-auto hide-scrollbar snap-x snap-mandatory">
                    <div 
                      onClick={() => handleCategoryClick('Fashion')}
                      className="snap-center shrink-0 w-[85vw] md:w-[600px] h-32 md:h-48 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 flex items-center justify-center relative overflow-hidden shadow-md cursor-pointer hover:scale-[1.01] transition-transform"
                    >
                      <div className="absolute inset-0 bg-black/20"></div>
                      <div className="absolute -right-12 -bottom-12 opacity-15 rotate-12">
                        <Tag className="w-48 h-48 text-white" />
                      </div>
                      <div className="relative z-10 text-white text-center px-4">
                        <h2 className="font-headline-lg text-xl md:text-2xl font-black text-on-primary leading-tight">СКИДКИ ДО 80%</h2>
                        <p className="font-body-sm text-xs md:text-sm mt-1 text-on-primary/90">На летнюю коллекцию одежды и обуви</p>
                        <span className="inline-block mt-2.5 bg-sale-magenta px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider animate-pulse">
                          Промокод: SUMMER80
                        </span>
                      </div>
                    </div>

                    <div 
                      onClick={() => handleCategoryClick('Tech')}
                      className="snap-center shrink-0 w-[85vw] md:w-[600px] h-32 md:h-48 rounded-xl bg-gradient-to-r from-pink-600 to-rose-600 flex items-center justify-center relative overflow-hidden shadow-md cursor-pointer hover:scale-[1.01] transition-transform"
                    >
                      <div className="absolute inset-0 bg-black/20"></div>
                      <div className="absolute -right-8 -bottom-8 opacity-20 rotate-45">
                        <Sparkles className="w-36 h-36 text-white" />
                      </div>
                      <div className="relative z-10 text-white text-center px-4">
                        <h2 className="font-headline-lg text-xl md:text-2xl font-black text-on-primary leading-tight">НОВИНКИ ЭЛЕКТРОНИКИ</h2>
                        <p className="font-body-sm text-xs md:text-sm mt-1 text-on-primary/90">Смарт-часы, наушники и инструменты уже в продаже</p>
                        <span className="inline-block mt-2.5 bg-white text-pink-600 font-bold px-3 py-1 rounded-full text-[10px] uppercase tracking-wider">
                          Смотреть каталог
                        </span>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Categories circle grid */}
                <section className="px-margin-mobile md:px-0">
                  <div className="grid grid-cols-4 md:grid-cols-8 gap-4 justify-items-center bg-surface-white p-4 rounded-xl border border-outline-variant/60 shadow-sm">
                    {[
                      { name: 'Fashion', icon: 'checkroom', color: 'text-rose-500 bg-rose-50' },
                      { name: 'Tech', icon: 'devices', color: 'text-cyan-500 bg-cyan-50' },
                      { name: 'Home', icon: 'home', color: 'text-amber-500 bg-amber-50' },
                      { name: 'Kids', icon: 'toys', color: 'text-indigo-500 bg-indigo-50' }
                    ].map((cat) => (
                      <div 
                        key={cat.name}
                        onClick={() => handleCategoryClick(cat.name)}
                        className="flex flex-col items-center gap-1.5 cursor-pointer hover:scale-105 transition-all group"
                      >
                        <div className={`w-14 h-14 rounded-full flex items-center justify-center shadow-inner group-hover:shadow-md transition-shadow ${cat.color}`}>
                          <span className="material-symbols-outlined text-2xl">{cat.icon}</span>
                        </div>
                        <span className="font-label-md text-label-md text-text-main text-center leading-tight">
                          {cat.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Info Tip alert block */}
                <section className="px-margin-mobile md:px-0 bg-primary-fixed/20 p-4 rounded-xl border border-outline-variant/40 flex items-start gap-3">
                  <Info className="w-5 h-5 text-brand-purple shrink-0 mt-0.5" />
                  <div className="text-xs text-on-primary-fixed-variant leading-relaxed">
                    <strong className="font-bold">Летний фестиваль скидок!</strong> Получите скидку 80% на весь заказ, используя эксклюзивный промокод <strong className="text-brand-purple font-mono">SUMMER80</strong> в корзине. Спешите, предложение ограничено!
                  </div>
                </section>

                {/* Hits of the sales grid */}
                <section className="px-margin-mobile md:px-0">
                  <div className="flex justify-between items-baseline mb-4">
                    <h2 className="font-headline-md text-headline-md font-bold text-text-main">
                      Хиты продаж
                    </h2>
                    <button 
                      onClick={() => handleCategoryClick('All')}
                      className="text-xs font-bold text-brand-purple hover:underline"
                    >
                      Смотреть все
                    </button>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
                    {hitsProducts.map((product) => {
                      const isFavorite = favorites.includes(product.id);
                      const cartQty = cartItems.find(item => item.product.id === product.id)?.quantity || 0;
                      return (
                        <ProductCard 
                          key={product.id}
                          product={product}
                          isFavorite={isFavorite}
                          onToggleFavorite={handleToggleFavorite}
                          onAddToCart={(p) => handleAddToCart(p, 1)}
                          onSelect={setSelectedProduct}
                          cartQuantity={cartQty}
                        />
                      );
                    })}
                  </div>
                </section>
              </motion.div>
            )}

            {activeTab === 'Catalog' && (
              <motion.div 
                key="catalog"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <CatalogPage 
                  products={PRODUCTS}
                  favorites={favorites}
                  onToggleFavorite={handleToggleFavorite}
                  onAddToCart={(p) => handleAddToCart(p, 1)}
                  onSelect={setSelectedProduct}
                  cartItems={cartItems}
                  selectedCategory={selectedCategory}
                  setSelectedCategory={setSelectedCategory}
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                />
              </motion.div>
            )}

            {activeTab === 'Cart' && (
              <motion.div 
                key="cart"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <CartPage 
                  cartItems={cartItems}
                  onUpdateQuantity={handleUpdateCartQuantity}
                  onRemoveItem={handleRemoveCartItem}
                  onCheckout={handleCheckout}
                  user={user}
                />
              </motion.div>
            )}

            {activeTab === 'Profile' && (
              <motion.div 
                key="profile"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <ProfilePage 
                  user={user}
                  onUpdateAddress={handleUpdateAddress}
                  orders={orders}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Product details bottom sheet / modal */}
      <ProductDetailModal 
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        isFavorite={selectedProduct ? favorites.includes(selectedProduct.id) : false}
        onToggleFavorite={handleToggleFavorite}
        onAddToCart={(product, qty) => {
          handleAddToCart(product, qty);
          setSelectedProduct(null);
        }}
        cartQuantity={selectedProduct ? cartItems.find(item => item.product.id === selectedProduct.id)?.quantity || 0 : 0}
      />

      {/* BottomNavBar (Mobile only) */}
      <nav className="bg-surface-white dark:bg-surface-container-lowest border-t border-outline-variant shadow-lg fixed bottom-0 left-0 right-0 z-50 flex justify-around items-center py-2 px-margin-mobile md:hidden">
        <button 
          onClick={() => { setActiveTab('Home'); }}
          className={`flex flex-col items-center justify-center transition-all w-16 h-14 rounded-lg active:scale-95 ${
            activeTab === 'Home' 
              ? 'text-brand-purple bg-primary-fixed/20' 
              : 'text-on-surface-variant hover:bg-surface-container-low'
          }`}
        >
          <HomeIcon className="w-5 h-5 mb-1" />
          <span className="font-label-md text-[10px] font-bold">Home</span>
        </button>

        <button 
          onClick={() => { setActiveTab('Catalog'); setSelectedCategory('All'); setSearchQuery(''); }}
          className={`flex flex-col items-center justify-center transition-all w-16 h-14 rounded-lg active:scale-95 ${
            activeTab === 'Catalog' 
              ? 'text-brand-purple bg-primary-fixed/20' 
              : 'text-on-surface-variant hover:bg-surface-container-low'
          }`}
        >
          <Grid className="w-5 h-5 mb-1" />
          <span className="font-label-md text-[10px] font-bold">Catalog</span>
        </button>

        <button 
          onClick={() => { setActiveTab('Cart'); }}
          className={`flex flex-col items-center justify-center transition-all w-16 h-14 rounded-lg active:scale-95 relative ${
            activeTab === 'Cart' 
              ? 'text-brand-purple bg-primary-fixed/20' 
              : 'text-on-surface-variant hover:bg-surface-container-low'
          }`}
        >
          <ShoppingCart className="w-5 h-5 mb-1" />
          <span className="font-label-md text-[10px] font-bold">Cart</span>
          {totalCartCount > 0 && (
            <span className="absolute top-1 right-2.5 bg-sale-magenta text-white text-[10px] font-extrabold w-4.5 h-4.5 rounded-full flex items-center justify-center shadow-md border border-white/40">
              {totalCartCount}
            </span>
          )}
        </button>

        <button 
          onClick={() => { setActiveTab('Profile'); }}
          className={`flex flex-col items-center justify-center transition-all w-16 h-14 rounded-lg active:scale-95 ${
            activeTab === 'Profile' 
              ? 'text-brand-purple bg-primary-fixed/20' 
              : 'text-on-surface-variant hover:bg-surface-container-low'
          }`}
        >
          <User className="w-5 h-5 mb-1" />
          <span className="font-label-md text-[10px] font-bold">Profile</span>
        </button>
      </nav>
    </div>
  );
}

