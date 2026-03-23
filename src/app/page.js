"use client"
import React, { useState, useEffect ,} from 'react';
import { 
  ShoppingCart, 
  Search, 
  Menu, 
  X, 
  User, 
  Heart, 
  Star, 
  ChevronRight, 
  Truck, 
  Shield, 
  RotateCcw,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Filter,
  Grid,
  List,
  Minus,
  Plus,
  Trash2
} from 'lucide-react';

// Product Data
const products = [
  {
    id: 1,
    name: "Samsung Galaxy S24 Ultra 5G - 512GB - Titanium Gray",
    price: 129999,
    originalPrice: 145000,
    rating: 4.8,
    reviews: 234,
    image: "https://images.unsplash.com/photo-1610945265078-3858a0828671?w=500&auto=format&fit=crop&q=60",
    category: "Phones & Tablets",
    brand: "Samsung",
    discount: 10,
    inStock: true,
    badge: "Best Seller"
  },
  {
    id: 2,
    name: "Apple iPhone 15 Pro Max 256GB - Natural Titanium",
    price: 189999,
    originalPrice: 199999,
    rating: 4.9,
    reviews: 512,
    image: "https://images.unsplash.com/photo-1696446701796-da61225697cc?w=500&auto=format&fit=crop&q=60",
    category: "Phones & Tablets",
    brand: "Apple",
    discount: 5,
    inStock: true,
    badge: "Official Store"
  },
  {
    id: 3,
    name: "Sony WH-1000XM5 Wireless Noise Canceling Headphones",
    price: 45999,
    originalPrice: 59999,
    rating: 4.7,
    reviews: 189,
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&auto=format&fit=crop&q=60",
    category: "Electronics",
    brand: "Sony",
    discount: 23,
    inStock: true,
    badge: "Flash Sale"
  },
  {
    id: 4,
    name: "MacBook Pro 14-inch M3 Pro Chip 18GB RAM 512GB SSD",
    price: 349999,
    originalPrice: 389999,
    rating: 4.9,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&auto=format&fit=crop&q=60",
    category: "Computing",
    brand: "Apple",
    discount: 10,
    inStock: true,
    badge: "New Arrival"
  },
  {
    id: 5,
    name: "Nike Air Force 1 '07 White Sneakers",
    price: 12999,
    originalPrice: 15999,
    rating: 4.6,
    reviews: 342,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&auto=format&fit=crop&q=60",
    category: "Fashion",
    brand: "Nike",
    discount: 18,
    inStock: true,
    badge: null
  },
  {
    id: 6,
    name: "Samsung 55\" Crystal UHD 4K Smart TV UA55CU8000",
    price: 84999,
    originalPrice: 99999,
    rating: 4.5,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500&auto=format&fit=crop&q=60",
    category: "Electronics",
    brand: "Samsung",
    discount: 15,
    inStock: true,
    badge: "Top Deal"
  },
  {
    id: 7,
    name: "PlayStation 5 Console - Standard Edition",
    price: 79999,
    originalPrice: 89999,
    rating: 4.9,
    reviews: 892,
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=500&auto=format&fit=crop&q=60",
    category: "Gaming",
    brand: "Sony",
    discount: 11,
    inStock: false,
    badge: "Out of Stock"
  },
  {
    id: 8,
    name: "Dyson V15 Detect Absolute Cordless Vacuum",
    price: 89999,
    originalPrice: 109999,
    rating: 4.8,
    reviews: 67,
    image: "https://images.unsplash.com/photo-1558317374-067fb5f30001?w=500&auto=format&fit=crop&q=60",
    category: "Home & Office",
    brand: "Dyson",
    discount: 18,
    inStock: true,
    badge: null
  },
  {
    id: 9,
    name: "Canon EOS R6 Mark II Mirrorless Camera Body",
    price: 279999,
    originalPrice: 299999,
    rating: 4.9,
    reviews: 45,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&auto=format&fit=crop&q=60",
    category: "Electronics",
    brand: "Canon",
    discount: 6,
    inStock: true,
    badge: "Limited Stock"
  },
  {
    id: 10,
    name: "Adidas Ultraboost Light Running Shoes",
    price: 18999,
    originalPrice: 24999,
    rating: 4.7,
    reviews: 234,
    image: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?w=500&auto=format&fit=crop&q=60",
    category: "Fashion",
    brand: "Adidas",
    discount: 24,
    inStock: true,
    badge: "Flash Sale"
  },
  {
    id: 11,
    name: "LG 650L Side by Side Refrigerator with InstaView",
    price: 189999,
    originalPrice: 219999,
    rating: 4.6,
    reviews: 78,
    image: "https://images.unsplash.com/photo-1571175443880-49e1d58b2c63?w=500&auto=format&fit=crop&q=60",
    category: "Home & Office",
    brand: "LG",
    discount: 13,
    inStock: true,
    badge: null
  },
  {
    id: 12,
    name: "iPad Pro 12.9-inch M2 Chip Wi-Fi 256GB",
    price: 149999,
    originalPrice: 169999,
    rating: 4.8,
    reviews: 123,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&auto=format&fit=crop&q=60",
    category: "Phones & Tablets",
    brand: "Apple",
    discount: 11,
    inStock: true,
    badge: "Official Store"
  }
];

const categories = [
  { name: "Phones & Tablets", icon: "📱", count: 1240 },
  { name: "Electronics", icon: "💻", count: 856 },
  { name: "Fashion", icon: "👕", count: 3420 },
  { name: "Home & Office", icon: "🏠", count: 980 },
  { name: "Gaming", icon: "🎮", count: 445 },
  { name: "Computing", icon: "💻", count: 670 },
  { name: "Health & Beauty", icon: "💄", count: 1120 },
  { name: "Sports", icon: "⚽", count: 560 }
];

const formatPrice = (price) => {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 0
  }).format(price);
};

const App = () => {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [wishlist, setWishlist] = useState([]);
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("featured");

  // Cart functions
  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === productId) {
        const newQuantity = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQuantity };
      }
      return item;
    }));
  };

  const toggleWishlist = (productId) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Filter and sort products
  const filteredProducts = products
    .filter(product => {
      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           product.brand.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      switch(sortBy) {
        case "price-low": return a.price - b.price;
        case "price-high": return b.price - a.price;
        case "rating": return b.rating - a.rating;
        default: return 0;
      }
    });

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Top Banner */}
      <div className="bg-orange-600 text-white text-center py-2 text-sm font-medium">
        🎉 Welcome to David Donald Store! Free delivery on orders above ₦10,000
      </div>

      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            {/* Logo */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
              >
                <Menu className="w-6 h-6 text-gray-700" />
              </button>
              <div className="flex items-center gap-2 cursor-pointer" onClick={() => setSelectedCategory("All")}>
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-xl">D</span>
                </div>
                <div className="hidden sm:block">
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-orange-500 bg-clip-text text-transparent">
                    David Donald
                  </h1>
                  <p className="text-xs text-gray-500 -mt-1">Smart Store</p>
                </div>
              </div>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-2xl hidden md:block">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search products, brands and categories..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-4 pr-12 py-3 border-2 border-gray-200 rounded-full focus:border-orange-500 focus:outline-none transition-colors"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-orange-600 text-white p-2 rounded-full hover:bg-orange-700 transition-colors">
                  <Search className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 sm:gap-4">
              <button className="hidden sm:flex items-center gap-2 hover:bg-gray-100 px-3 py-2 rounded-lg transition-colors">
                <User className="w-5 h-5 text-gray-700" />
                <span className="text-sm font-medium text-gray-700">Account</span>
              </button>
              
              <button 
                onClick={() => setIsCartOpen(true)}
                className="relative flex items-center gap-2 hover:bg-gray-100 px-3 py-2 rounded-lg transition-colors"
              >
                <ShoppingCart className="w-5 h-5 text-gray-700" />
                <span className="hidden sm:block text-sm font-medium text-gray-700">Cart</span>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-orange-600 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Mobile Search */}
          <div className="md:hidden pb-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-4 pr-12 py-2 border-2 border-gray-200 rounded-full focus:border-orange-500 focus:outline-none"
              />
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden lg:block bg-gray-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-8 h-12 text-sm">
              <button className="flex items-center gap-2 font-semibold hover:text-orange-400 transition-colors">
                <Menu className="w-4 h-4" />
                All Categories
              </button>
              {categories.slice(0, 6).map(cat => (
                <button 
                  key={cat.name}
                  onClick={() => setSelectedCategory(cat.name)}
                  className="hover:text-orange-400 transition-colors whitespace-nowrap"
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsMobileMenuOpen(false)} />
          <div className="absolute left-0 top-0 h-full w-80 bg-white shadow-2xl overflow-y-auto">
            <div className="p-4 border-b flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">Categories</h2>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-4 space-y-2">
              {categories.map(cat => (
                <button
                  key={cat.name}
                  onClick={() => {
                    setSelectedCategory(cat.name);
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors text-left"
                >
                  <span className="text-2xl">{cat.icon}</span>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{cat.name}</p>
                    <p className="text-sm text-gray-500">{cat.count} items</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-orange-600 via-orange-500 to-orange-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 relative">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                Live Shopping Festival
              </div>
              <h2 className="text-4xl lg:text-6xl font-bold leading-tight">
                Mega Deals Up to <span className="text-yellow-300">50% OFF</span>
              </h2>
              <p className="text-lg text-orange-100 max-w-lg">
                Discover premium electronics, fashion, and home essentials at unbeatable prices. 
                Free delivery on your first order!
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-white text-orange-600 px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition-colors shadow-lg">
                  Shop Now
                </button>
                <button className="bg-orange-700/50 backdrop-blur-sm text-white px-8 py-4 rounded-full font-bold hover:bg-orange-700/70 transition-colors border border-white/30">
                  View Deals
                </button>
              </div>
            </div>
            <div className="hidden lg:block relative">
              <div className="relative z-10 bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <img 
                  src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&auto=format&fit=crop&q=80" 
                  alt="Shopping"
                  className="rounded-2xl w-full object-cover h-80"
                />
                <div className="absolute -bottom-4 -right-4 bg-white text-gray-900 p-4 rounded-2xl shadow-xl">
                  <p className="text-sm font-medium text-gray-500">Starting from</p>
                  <p className="text-2xl font-bold text-orange-600">₦5,999</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Truck, title: "Free Delivery", desc: "On orders above ₦10k" },
              { icon: Shield, title: "Secure Payment", desc: "100% secure checkout" },
              { icon: RotateCcw, title: "Easy Returns", desc: "15 days return policy" },
              { icon: Star, title: "Best Quality", desc: "Genuine products only" }
            ].map((feature, idx) => (
              <div key={idx} className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{feature.title}</h3>
                  <p className="text-sm text-gray-500">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setSelectedCategory(cat.name)}
              className={`group p-4 rounded-2xl border-2 transition-all duration-300 ${
                selectedCategory === cat.name 
                  ? 'border-orange-500 bg-orange-50' 
                  : 'border-gray-100 hover:border-orange-200 hover:shadow-md bg-white'
              }`}
            >
              <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">{cat.icon}</div>
              <p className="text-sm font-medium text-gray-900 line-clamp-1">{cat.name}</p>
              <p className="text-xs text-gray-500">{cat.count} items</p>
            </button>
          ))}
        </div>
      </section>

      {/* Products Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {selectedCategory === "All" ? "All Products" : selectedCategory}
            </h2>
            <p className="text-gray-500 mt-1">Showing {filteredProducts.length} results</p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-white border rounded-lg p-1">
              <button 
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded ${viewMode === "grid" ? 'bg-orange-100 text-orange-600' : 'text-gray-400'}`}
              >
                <Grid className="w-5 h-5" />
                <button 
  onClick={() => setViewMode("grid")}
  className={`p-2 rounded ${
    viewMode === "grid"
      ? "bg-orange-100 text-orange-600"
      : "text-gray-400"
  }`}
>
  <Grid className="w-5 h-5" />
</button>

<button
  onClick={() => setViewMode("list")}
  className={`p-2 rounded ${
    viewMode === "list"
      ? "bg-orange-100 text-orange-600"
      : "text-gray-400"
  }`}
>
  <List className="w-5 h-5" />
</button>
</button>

              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded ${
                  viewMode === "list"
                    ? "bg-orange-100 text-orange-600"
                    : "text-gray-400"
                }`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border rounded-lg px-3 py-2 text-sm"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low → High</option>
              <option value="price-high">Price: High → Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        <div
          className={`grid gap-6 ${
            viewMode === "grid"
              ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
              : "grid-cols-1"
          }`}
        >
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden"
            >
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-56 w-full object-cover"
                />

                {product.discount && (
                  <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                    -{product.discount}%
                  </span>
                )}

                <button
                  onClick={() => toggleWishlist(product.id)}
                  className="absolute top-2 right-2 bg-white p-2 rounded-full shadow"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      wishlist.includes(product.id)
                        ? "text-red-500"
                        : "text-gray-400"
                    }`}
                  />
                </button>
              </div>

              <div className="p-4 space-y-2">
                <h3 className="font-semibold text-gray-900 line-clamp-2">
                  {product.name}
                </h3>

                <div className="flex items-center gap-1 text-sm text-yellow-500">
                  <Star className="w-4 h-4 fill-yellow-400" />
                  {product.rating}
                  <span className="text-gray-500">
                    ({product.reviews})
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-gray-900">
                    {formatPrice(product.price)}
                  </span>

                  {product.originalPrice && (
                    <span className="text-sm line-through text-gray-400">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                </div>

                <button
                  onClick={() => addToCart(product)}
                  disabled={!product.inStock}
                  className={`w-full py-2 rounded-lg font-medium transition ${
                    product.inStock
                      ? "bg-orange-600 text-white hover:bg-orange-700"
                      : "bg-gray-200 text-gray-400 cursor-not-allowed"
                  }`}
                >
                  {product.inStock ? "Add to Cart" : "Out of Stock"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setIsCartOpen(false)}
          />

          <div className="relative w-full max-w-md bg-white h-full shadow-xl p-6 overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">
              Shopping Cart ({cartCount})
            </h2>

            {cart.length === 0 ? (
              <p className="text-gray-500">Your cart is empty.</p>
            ) : (
              <>
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-4 items-center border-b pb-4"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded object-cover"
                      />

                      <div className="flex-1">
                        <h4 className="text-sm font-medium">
                          {item.name}
                        </h4>
                        <p className="text-orange-600 font-bold">
                          {formatPrice(item.price)}
                        </p>

                        <div className="flex items-center gap-2 mt-1">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, -1)
                            }
                          >
                            <Minus className="w-4 h-4" />
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            onClick={() =>
                              updateQuantity(item.id, 1)
                            }
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                      >
                        <Trash2 className="w-5 h-5 text-red-500" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="mt-6 border-t pt-4">
                  <p className="text-lg font-bold">
                    Total: {formatPrice(cartTotal)}
                  </p>

                  <button className="w-full mt-4 bg-orange-600 text-white py-3 rounded-lg font-bold hover:bg-orange-700">
                    Checkout
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default App;