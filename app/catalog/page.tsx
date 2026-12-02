'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { 
  Search, 
  Filter, 
  ShoppingBag, 
  Check, 
  X, 
  Plus, 
  Minus, 
  ArrowRight, 
  Clock, 
  Sparkles,
  AlertCircle,
  ClipboardList
} from 'lucide-react';
import { INITIAL_PRODUCTS, INITIAL_CATEGORIES, Product, OrderItem, Order, UserSession } from '@/lib/mock-data';
import { formatINR } from '@/lib/utils';
import { getActiveUser, getCart, getOrders, getProducts, saveCart, saveOrders } from '@/lib/portal-store';

export default function CatalogPage() {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [currentUser, setCurrentUser] = useState<UserSession | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<number>(6000);
  
  // Requisition Cart State
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [justSubmitted, setJustSubmitted] = useState<boolean>(false);
  const [notesToHR, setNotesToHR] = useState<string>('');
  const [orderSuccessId, setOrderSuccessId] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  // Sync products from Supabase API, active user, and saved cart
  React.useEffect(() => {
    setCurrentUser(getActiveUser());
    setCart(getCart());
    fetch('/api/products')
      .then((r) => r.json())
      .then((data) => {
        if (data.products && data.products.length > 0) setProducts(data.products);
        if (data.categories && data.categories.length > 0) setCategories(data.categories);
      })
      .catch(console.error);
  }, []);

  // Filtering products
  const filteredProducts = useMemo(() => {
    return products.filter((prod) => {
      const matchCat = selectedCategory === 'all' || prod.category === selectedCategory;
      const matchSearch = 
        prod.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        prod.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prod.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchPrice = prod.price <= maxPrice;
      return matchCat && matchSearch && matchPrice;
    });
  }, [products, selectedCategory, searchQuery, maxPrice]);

  // Cart actions
  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === product.id);
      const next = existing
        ? prev.map((item) =>
            item.productId === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        : [
            ...prev,
            {
              productId: product.id,
              productTitle: product.title,
              quantity: 1,
              unitPrice: product.price,
              imageUrl: product.imageUrl,
            },
          ];
      saveCart(next);
      return next;
    });
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart((prev) => {
      const next = prev
        .map((item) => {
          if (item.productId === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as OrderItem[];
      saveCart(next);
      return next;
    });
  };

  const cartTotal = cart.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0);
  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleSubmitRequisition = async () => {
    if (cart.length === 0) return;
    if (!currentUser) {
      showToast('Please sign in first to send an order.');
      setTimeout(() => {
        window.location.href = '/login';
      }, 900);
      return;
    }
    if (!currentUser.companyId) {
      showToast('Only company employees can send orders for HR approval.');
      return;
    }

    setJustSubmitted(true);

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: currentUser.id,
          companyId: currentUser.companyId,
          items: cart,
          notes: notesToHR.trim() || undefined,
        }),
      });
      const data = await res.json();
      setJustSubmitted(false);

      if (!res.ok) {
        showToast(data.error || 'Could not send order. Please try again.');
        return;
      }

      setCart([]);
      saveCart([]);
      setNotesToHR('');
      setIsCartOpen(false);
      setOrderSuccessId(data.order.id);
    } catch {
      setJustSubmitted(false);
      showToast('Network error while sending order.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-2xl border border-slate-700 flex items-center gap-2 text-xs font-semibold">
          <AlertCircle className="w-4 h-4 text-amber-400" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Order Sent Success Popup Modal */}
      {orderSuccessId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-200 text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <Check className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-900">
              Order Sent for Approval!
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Your order <strong className="text-slate-900 font-mono">#{orderSuccessId}</strong> has been sent to your Company HR. Once HR approves it, Smart Dolfin will prepare your delivery.
            </p>
            <div className="flex justify-center gap-3 pt-2">
              <button
                onClick={() => setOrderSuccessId(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Continue Browsing
              </button>
              <Link
                href="/orders"
                className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold shadow-sm"
              >
                Track My Order →
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Header & Subtitle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Browse Products</h1>
          <p className="text-xs text-slate-500">
            Select safety gear and products for your team. Orders are sent to your Company HR for approval.
          </p>
        </div>

        {/* Action Buttons: Order History & View Cart */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Link
            href="/orders"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-xs shadow-2xs transition-all"
          >
            <ClipboardList className="w-4 h-4 text-sky-600" />
            <span>My Orders</span>
          </Link>

          <button
            onClick={() => setIsCartOpen(true)}
            className="relative inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#EABF56] hover:bg-[#0F0F30] text-[#48370E] hover:text-white font-bold text-xs shadow-md transition-all"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Order Cart</span>
            {cartItemCount > 0 && (
              <span className="bg-[#0F0F30] text-[#EABF56] font-bold text-[10px] px-2 py-0.5 rounded-full">
                {cartItemCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Main Layout: Sidebar Filters + Products Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <div className="space-y-6 bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs h-fit">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2 font-bold text-slate-800 text-sm">
              <Filter className="w-4 h-4 text-sky-600" />
              <span>Catalog Filters</span>
            </div>
            {(selectedCategory !== 'all' || searchQuery !== '' || maxPrice < 6000) && (
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                  setMaxPrice(6000);
                }}
                className="text-[11px] font-semibold text-sky-600 hover:text-sky-800"
              >
                Reset
              </button>
            )}
          </div>

          {/* Search Bar */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-700">Search Products</label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by title, SKU..."
                className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-700">Category</label>
            <div className="space-y-1">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`w-full text-left px-2.5 py-1.5 rounded-md text-xs font-medium flex items-center justify-between transition-colors ${
                  selectedCategory === 'all'
                    ? 'bg-sky-50 text-sky-700 font-bold'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span>All Categories</span>
                <span className="text-[10px] text-slate-400">({products.length})</span>
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`w-full text-left px-2.5 py-1.5 rounded-md text-xs font-medium flex items-center justify-between transition-colors ${
                    selectedCategory === cat.name
                      ? 'bg-sky-50 text-sky-700 font-bold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span className="truncate">{cat.name}</span>
                  <span className="text-[10px] text-slate-400">({cat.count})</span>
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-700">Max Budget</label>
              <span className="text-xs font-bold text-sky-600">{formatINR(maxPrice)}</span>
            </div>
            <input
              type="range"
              min="800"
              max="6000"
              step="200"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-sky-600 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>{formatINR(800)}</span>
              <span>{formatINR(6000)}</span>
            </div>
          </div>
        </div>

        {/* Product Grid Area */}
        <div className="lg:col-span-3 space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Showing <strong className="text-slate-800">{filteredProducts.length}</strong> verified products</span>
            <span>All items eligible for corporate requisition</span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 p-8 space-y-3">
              <AlertCircle className="w-8 h-8 text-slate-400 mx-auto" />
              <h3 className="text-sm font-bold text-slate-800">No products match your criteria</h3>
              <p className="text-xs text-slate-500">Try adjusting your category filter, price limit, or search keyword.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredProducts.map((product) => {
                const cartItem = cart.find((item) => item.productId === product.id);
                return (
                <div
                  key={product.id}
                  className={`group bg-white rounded-2xl border overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col justify-between ${
                    cartItem ? 'border-sky-500 ring-2 ring-sky-500/15' : 'border-slate-200'
                  }`}
                >
                  <div>
                    {/* Product Image */}
                    <div className="relative aspect-4/3 w-full bg-slate-100 overflow-hidden">
                      <img
                        src={product.imageUrl}
                        alt={product.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {product.isPopular && (
                        <div className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 bg-amber-500 text-slate-950 font-extrabold text-[10px] px-2 py-0.5 rounded-full shadow-xs">
                          <Sparkles className="w-3 h-3" />
                          <span>Popular</span>
                        </div>
                      )}
                      {cartItem && (
                        <div className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 bg-emerald-600 text-white font-extrabold text-[10px] px-2.5 py-0.5 rounded-full shadow-md">
                          <Check className="w-3 h-3" />
                          <span>In Cart: {cartItem.quantity}</span>
                        </div>
                      )}
                      <div className="absolute bottom-2.5 right-2.5 bg-black/60 backdrop-blur-xs text-white text-[10px] font-mono px-2 py-0.5 rounded">
                        {product.sku}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-4 space-y-2">
                      <span className="text-[10px] font-semibold text-sky-600 uppercase tracking-wider">
                        {product.category}
                      </span>
                      <h3 className="font-bold text-sm text-slate-900 group-hover:text-sky-600 transition-colors line-clamp-1">
                        {product.title}
                      </h3>
                      <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                        {product.description}
                      </p>
                    </div>
                  </div>

                  {/* Pricing and Action */}
                  <div className="p-4 pt-0 border-t border-slate-100 mt-3 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-slate-400 font-medium">B2B Corporate Rate</p>
                      <p className="text-sm font-extrabold text-slate-900">{formatINR(product.price)}</p>
                    </div>

                    {cartItem ? (
                      <div className="flex items-center gap-1 bg-sky-50 border border-sky-200 rounded-lg p-1">
                        <button
                          onClick={() => updateQuantity(product.id, -1)}
                          className="w-6 h-6 rounded-md bg-white hover:bg-slate-100 text-slate-700 flex items-center justify-center border border-slate-200 transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-extrabold text-sky-900 min-w-[24px] text-center">
                          {cartItem.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(product.id, 1)}
                          className="w-6 h-6 rounded-md bg-sky-600 hover:bg-sky-500 text-white flex items-center justify-center transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => addToCart(product)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#EABF56] hover:bg-[#0F0F30] text-[#48370E] hover:text-white font-bold text-xs transition-colors shadow-2xs"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add to Cart</span>
                      </button>
                    )}
                  </div>
                </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Slide-over Requisition Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div 
            onClick={() => setIsCartOpen(false)} 
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity" 
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between">
              {/* Cart Header */}
              <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-sky-600" />
                  <h2 className="font-bold text-base text-slate-900">Requisition Cart</h2>
                  <span className="text-xs font-semibold bg-sky-100 text-sky-800 px-2 py-0.5 rounded-full">
                    {cartItemCount} items
                  </span>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/50 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Cart Items List */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {cart.length === 0 ? (
                  <div className="text-center py-12 space-y-3">
                    <ShoppingBag className="w-8 h-8 text-slate-300 mx-auto" />
                    <p className="text-sm font-semibold text-slate-700">Your requisition cart is empty</p>
                    <p className="text-xs text-slate-400">Select products from the catalog to submit an approval request.</p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.productId} className="flex gap-3 p-3 rounded-xl border border-slate-100 bg-slate-50/50">
                      <img
                        src={item.imageUrl}
                        alt={item.productTitle}
                        className="w-16 h-16 rounded-lg object-cover bg-slate-200 shrink-0"
                      />
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <h4 className="font-semibold text-xs text-slate-900 line-clamp-1">{item.productTitle}</h4>
                          <p className="text-xs font-bold text-sky-600">{formatINR(item.unitPrice)}</p>
                        </div>

                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center border border-slate-200 rounded-md bg-white">
                            <button
                              onClick={() => updateQuantity(item.productId, -1)}
                              className="px-2 py-0.5 text-slate-500 hover:text-slate-800"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2 text-xs font-bold text-slate-800">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.productId, 1)}
                              className="px-2 py-0.5 text-slate-500 hover:text-slate-800"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="text-xs font-extrabold text-slate-800">
                            {formatINR(item.unitPrice * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                )}

                {/* Justification / Note to HR */}
                {cart.length > 0 && (
                  <div className="pt-4 border-t border-slate-200 space-y-2">
                    <label className="text-xs font-bold text-slate-800">
                      Business Justification / Note to HR (Optional)
                    </label>
                    <textarea
                      rows={2}
                      value={notesToHR}
                      onChange={(e) => setNotesToHR(e.target.value)}
                      placeholder="e.g. Q4 developer onboarding kit, marketing conference materials..."
                      className="w-full text-xs p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                    />
                  </div>
                )}
              </div>

              {/* Cart Footer & Submit */}
              {cart.length > 0 && (
                <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-600 font-medium">Estimated Requisition Total</span>
                    <span className="text-base font-black text-slate-900">{formatINR(cartTotal)}</span>
                  </div>

                  <button
                    disabled={justSubmitted}
                    onClick={handleSubmitRequisition}
                    className="w-full py-3 px-4 rounded-xl bg-sky-600 hover:bg-sky-500 disabled:bg-sky-400 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    {justSubmitted ? (
                      <>
                        <Clock className="w-4 h-4 animate-spin" />
                        <span>Sending Request to HR...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit for HR Approval</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                  <p className="text-[10px] text-center text-slate-400">
                    No charge is made now. Order routes to your company admin for authorization first.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
