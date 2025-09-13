
/*import React, { useState } from 'react';
const Rejister = () => {
  const [count, setCount] = useState(0);
  return (
    <div>rejister
       <h2>You clicked {count} times</h2>
      <button onClick={() => setCount(count + 1)}>Click Me</button>
    </div>
  )
}

export default Rejister


import React, { useState } from 'react'
export const Rejister = () => {
  const [colour, setColor] = useState('red');
 function changeColor() {
  if (colour === 'red') {
    setColor('blue');
  } else {
    setColor('red');
  }
 }
  return (
    <>
    <h1>colour is {colour}</h1>
<button onClick={changeColor}>Change Colour</button>
    </>
  )
}
export default Rejister;
import { useState, useEffect } from "react";

function CandyCounter() {
  const [candies, setCandies] = useState(0);

  // 🍬 This will run every time "candies" changes
  useEffect(() => {
    document.title = `I have ${candies} candies 🍬`;
  }, [candies]); // 📝 The watch list

  return (
    <div>
      <h1>I have {candies} candies</h1>
      <button onClick={() => setCandies(candies + 1)}>Add Candy</button>
    </div>
  );
}

export default CandyCounter;
import { useRef } from "react";

function App() {
  const inputRef = useRef(); // Create a bookmark

  const focusInput = () => {
    inputRef.current.focus(); // Use the bookmark
  };

  return (
    <div>
      <input ref={inputRef} placeholder="Type here..." />
      <button onClick={focusInput}>Focus Input</button>
    </div>
  );
}

export default App;*/

import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, X, Plus, Minus, Search, SlidersHorizontal, Check, ChevronRight, Truck, ShieldCheck, CreditCard, Trash2 } from "lucide-react";

/**
 * Clothing Brand – Full E‑commerce Template
 * -------------------------------------------------
 * Tech: React + Tailwind CSS + Framer Motion + Lucide Icons
 * Features:
 *  - Responsive storefront with hero, categories, product grid, product modal
 *  - Search, category filter, price filter, sort
 *  - Cart drawer with quantity controls, remove, subtotal, shipping estimation
 *  - Checkout screen with form validation, order summary
 *  - Payment: Stripe Payment Link / PayPal link placeholder (open in new tab)
 *  - LocalStorage cart persistence
 *  - Clean design with soft shadows and rounded corners
 *
 * How to use:
 * 1) Create a new React project (Vite/CRA/Next). Paste this component and export default.
 * 2) Tailwind: If your project doesn't have it, you can still preview here. In your app, install Tailwind.
 * 3) Replace PAYMENT_LINK in products[] with your real Stripe Payment Link (or PayPal Buy Link).
 * 4) Deploy to Netlify/Vercel.
 */

// ---- SAMPLE DATA (replace with your real products) -------------------------
const PRODUCTS = [
  {
    id: "ts-001",
    title: "Classic Logo Tee",
    description: "Premium cotton t‑shirt with embroidered brand logo.",
    price: 1999, // cents
    compareAt: 2499,
    rating: 4.6,
    stock: 42,
    category: "T-Shirts",
    colors: ["Black", "White", "Sand"],
    sizes: ["S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1520975916090-3105956dac38?q=80&w=1200&auto=format&fit=crop",
    paymentLink: "https://buy.stripe.com/test_1234567890ABCDEFG" // TODO: replace
  },
  {
    id: "hd-002",
    title: "Oversized Hoodie",
    description: "Fleece-lined oversized hoodie for everyday comfort.",
    price: 4499,
    compareAt: 5299,
    rating: 4.8,
    stock: 15,
    category: "Hoodies",
    colors: ["Charcoal", "Olive"],
    sizes: ["M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1548883354-7622d03aca2a?q=80&w=1200&auto=format&fit=crop",
    paymentLink: "https://buy.stripe.com/test_ABCDEFG1234567890" // TODO: replace
  },
  {
    id: "jk-003",
    title: "Denim Jacket",
    description: "Washed denim with metal buttons and inside pocket.",
    price: 6999,
    compareAt: 7499,
    rating: 4.5,
    stock: 8,
    category: "Jackets",
    colors: ["Indigo"],
    sizes: ["S", "M", "L"],
    image: "https://images.unsplash.com/photo-1475178626620-a4d074967452?q=80&w=1200&auto=format&fit=crop",
    paymentLink: "https://buy.stripe.com/test_HIJKL9876543210" // TODO: replace
  },
  {
    id: "pt-004",
    title: "Slim Chino Pants",
    description: "Stretch chinos with tapered fit and 4-pocket design.",
    price: 3999,
    compareAt: 4599,
    rating: 4.2,
    stock: 28,
    category: "Pants",
    colors: ["Khaki", "Navy", "Stone"],
    sizes: ["30", "32", "34", "36"],
    image: "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1200&auto=format&fit=crop",
    paymentLink: "https://buy.stripe.com/test_MNOPQ24680" // TODO: replace
  },
  {
    id: "ts-005",
    title: "Heavyweight Tee",
    description: "Boxy fit, 260gsm heavyweight jersey.",
    price: 2499,
    compareAt: 0,
    rating: 4.7,
    stock: 21,
    category: "T-Shirts",
    colors: ["Grey", "Cocoa"],
    sizes: ["S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1520975922284-8b4569065a5a?q=80&w=1200&auto=format&fit=crop",
    paymentLink: "https://buy.stripe.com/test_RSTUV13579" // TODO: replace
  }
];

// Format price helper
const money = (cents) => new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" }).format(cents / 100);

// ---- STORAGE ----------------------------------------------------------------
const CART_KEY = "clothing_brand_cart_v1";
const saveCart = (items) => localStorage.setItem(CART_KEY, JSON.stringify(items));
const loadCart = () => {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

// ---- MAIN APP ---------------------------------------------------------------
export default function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [priceCap, setPriceCap] = useState(10000);
  const [sort, setSort] = useState("popularity");
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState(loadCart());
  const [productModal, setProductModal] = useState(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  useEffect(() => saveCart(cart), [cart]);

  const categories = useMemo(() => ["All", ...Array.from(new Set(PRODUCTS.map(p => p.category)))], []);

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter(p => p.price <= priceCap);
    if (category !== "All") list = list.filter(p => p.category === category);
    if (query.trim()) list = list.filter(p => p.title.toLowerCase().includes(query.toLowerCase()));
    switch (sort) {
      case "priceLow":
        list.sort((a, b) => a.price - b.price); break;
      case "priceHigh":
        list.sort((a, b) => b.price - a.price); break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating); break;
      default:
        // popularity -> pretend stock inverse as popularity
        list.sort((a, b) => a.stock - b.stock);
    }
    return list;
  }, [query, category, priceCap, sort]);

  const cartCount = cart.reduce((n, i) => n + i.qty, 0);
  const cartSubtotal = cart.reduce((sum, i) => sum + i.qty * i.price, 0);
  const shipping = cartSubtotal > 8000 ? 0 : 499; // free shipping over $80
  const tax = Math.round(cartSubtotal * 0.08);
  const grandTotal = cartSubtotal + shipping + tax;

  const addToCart = (product, chosen = {}) => {
    setCart(prev => {
      const idx = prev.findIndex(i => i.id === product.id && i.size === chosen.size && i.color === chosen.color);
      if (idx > -1) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], qty: copy[idx].qty + (chosen.qty || 1) };
        return copy;
      }
      return [
        ...prev,
        {
          id: product.id,
          title: product.title,
          image: product.image,
          price: product.price,
          paymentLink: product.paymentLink,
          size: chosen.size || product.sizes?.[0] || null,
          color: chosen.color || product.colors?.[0] || null,
          qty: chosen.qty || 1
        }
      ];
    });
    setCartOpen(true);
  };

  const setQty = (idx, nextQty) => {
    setCart(prev => prev.map((item, i) => i === idx ? { ...item, qty: Math.max(1, nextQty) } : item));
  };

  const removeItem = (idx) => setCart(prev => prev.filter((_, i) => i !== idx));
  const clearCart = () => setCart([]);

  const beginCheckout = () => {
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-4">
          <div className="font-extrabold text-xl tracking-tight">THREADS<span className="text-neutral-400">.co</span></div>
          <div className="hidden md:flex items-center gap-2 ml-6 flex-1">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products"
                className="w-full pl-9 pr-3 py-2 rounded-xl border focus:outline-none focus:ring-2 focus:ring-neutral-300"
              />
            </div>
            <div className="flex items-center gap-2">
              <select value={category} onChange={(e)=>setCategory(e.target.value)} className="py-2 px-3 rounded-xl border">
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <select value={sort} onChange={(e)=>setSort(e.target.value)} className="py-2 px-3 rounded-xl border">
                <option value="popularity">Popular</option>
                <option value="priceLow">Price: Low to High</option>
                <option value="priceHigh">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
              <div className="flex items-center gap-2 border rounded-xl px-3 py-2">
                <SlidersHorizontal className="w-4 h-4" />
                <input type="range" min={1000} max={10000} step={500} value={priceCap} onChange={(e)=>setPriceCap(+e.target.value)} />
                <span className="text-sm">Up to {money(priceCap)}</span>
              </div>
            </div>
          </div>
          <button onClick={() => setCartOpen(true)} className="ml-auto md:ml-0 inline-flex items-center gap-2 rounded-2xl border px-4 py-2 shadow-sm">
            <ShoppingCart className="w-5 h-5"/>
            <span className="font-medium">Cart</span>
            {cartCount > 0 && (
              <span className="ml-1 text-xs px-2 py-0.5 rounded-full bg-black text-white">{cartCount}</span>
            )}
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 items-center gap-8 py-12">
          <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:0.5}}>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">New Season, New Essentials</h1>
            <p className="mt-4 text-neutral-600 max-w-prose">Elevate your everyday look with premium basics—built to last, designed to move. Ethical fabrics, perfect fits.</p>
            <div className="mt-6 flex items-center gap-3">
              <a href="#shop" className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-black text-white shadow">Shop now <ChevronRight className="w-4 h-4"/></a>
              <a href="#about" className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl border">Learn more</a>
            </div>
            <div className="mt-6 flex items-center gap-6 text-sm text-neutral-600">
              <div className="flex items-center gap-2"><Truck className="w-4 h-4"/> Free shipping over $80</div>
              <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4"/> 30‑day returns</div>
              <div className="flex items-center gap-2"><CreditCard className="w-4 h-4"/> Secure checkout</div>
            </div>
          </motion.div>
          <motion.img initial={{opacity:0, scale:1.02}} animate={{opacity:1, scale:1}} transition={{duration:0.6}} src="https://images.unsplash.com/photo-1520975940400-37971356a14e?q=80&w=1600&auto=format&fit=crop" alt="Hero" className="rounded-3xl shadow-lg"/>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" id="shop">
        <h2 className="text-2xl font-bold mb-4">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.filter(c=>c!=="All").map((c) => (
            <button key={c} onClick={()=>setCategory(c)} className={`rounded-3xl p-4 border shadow-sm text-left hover:shadow-md transition ${category===c?"ring-2 ring-black":""}`}>
              <div className="text-lg font-semibold">{c}</div>
              <div className="text-sm text-neutral-600">Explore {c}</div>
            </button>
          ))}
        </div>
      </section>

      {/* Product Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xl font-semibold">Products</h3>
          <div className="md:hidden flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" />
              <input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search" className="pl-9 pr-3 py-2 rounded-xl border"/>
            </div>
            <button className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border"><SlidersHorizontal className="w-4 h-4"/>Filters</button>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {filtered.map(p => (
            <motion.div key={p.id} layout className="rounded-3xl border shadow-sm overflow-hidden bg-white">
              <button onClick={()=>setProductModal(p)} className="block relative">
                <img src={p.image} alt={p.title} className="h-56 w-full object-cover"/>
                {p.compareAt>p.price && (
                  <span className="absolute top-3 left-3 text-xs px-2 py-1 rounded-full bg-black text-white">Sale</span>
                )}
              </button>
              <div className="p-4">
                <div className="text-sm text-neutral-500">{p.category}</div>
                <div className="font-semibold line-clamp-1">{p.title}</div>
                <div className="mt-2 flex items-center gap-2">
                  <div className="font-bold">{money(p.price)}</div>
                  {p.compareAt>p.price && <div className="text-sm line-through text-neutral-500">{money(p.compareAt)}</div>}
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <button onClick={()=>addToCart(p)} className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-2xl bg-black text-white"><Plus className="w-4 h-4"/>Add</button>
                  <button onClick={()=>setProductModal(p)} className="px-4 py-2 rounded-2xl border">View</button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer id="about" className="border-t bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid md:grid-cols-4 gap-8">
          <div>
            <div className="font-extrabold text-xl">THREADS<span className="text-neutral-400">.co</span></div>
            <p className="text-sm text-neutral-600 mt-3">Minimal wardrobe essentials crafted with care. Sustainable, high‑quality, timeless.</p>
          </div>
          <div>
            <div className="font-semibold">Support</div>
            <ul className="mt-3 space-y-2 text-sm text-neutral-600">
              <li>Shipping & Returns</li>
              <li>Size Guide</li>
              <li>FAQs</li>
            </ul>
          </div>
          <div>
            <div className="font-semibold">Company</div>
            <ul className="mt-3 space-y-2 text-sm text-neutral-600">
              <li>About us</li>
              <li>Careers</li>
              <li>Contact</li>
            </ul>
          </div>
          <div>
            <div className="font-semibold">Newsletter</div>
            <form onSubmit={(e)=>e.preventDefault()} className="mt-3 flex gap-2">
              <input placeholder="Email address" className="flex-1 px-3 py-2 rounded-xl border"/>
              <button className="px-4 py-2 rounded-xl bg-black text-white">Join</button>
            </form>
          </div>
        </div>
      </footer>

      {/* Cart Drawer */}
      <AnimatePresence>
        {cartOpen && (
          <motion.aside initial={{x:400, opacity:0}} animate={{x:0, opacity:1}} exit={{x:400, opacity:0}} transition={{type:"spring", stiffness:240, damping:24}} className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col">
            <div className="p-4 border-b flex items-center justify-between">
              <div className="font-semibold text-lg flex items-center gap-2"><ShoppingCart className="w-5 h-5"/> Your Cart</div>
              <button onClick={()=>setCartOpen(false)} className="p-2 rounded-xl border"><X className="w-4 h-4"/></button>
            </div>
            <div className="flex-1 overflow-auto p-4 space-y-3">
              {cart.length===0 ? (
                <div className="text-center text-neutral-600 mt-10">Your cart is empty.</div>
              ) : cart.map((item, idx) => (
                <div key={idx} className="flex gap-3 p-3 rounded-2xl border">
                  <img src={item.image} alt={item.title} className="w-20 h-20 rounded-xl object-cover"/>
                  <div className="flex-1">
                    <div className="font-medium line-clamp-1">{item.title}</div>
                    <div className="text-sm text-neutral-600">{item.color} {item.size && `• ${item.size}`}</div>
                    <div className="mt-1 font-semibold">{money(item.price)}</div>
                    <div className="mt-2 inline-flex items-center gap-2">
                      <button onClick={()=>setQty(idx, item.qty-1)} className="p-2 rounded-lg border"><Minus className="w-4 h-4"/></button>
                      <span className="w-8 text-center">{item.qty}</span>
                      <button onClick={()=>setQty(idx, item.qty+1)} className="p-2 rounded-lg border"><Plus className="w-4 h-4"/></button>
                      <button onClick={()=>removeItem(idx)} className="ml-2 p-2 rounded-lg border"><Trash2 className="w-4 h-4"/></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t p-4 space-y-2">
              <div className="flex justify-between text-sm"><span>Subtotal</span><span>{money(cartSubtotal)}</span></div>
              <div className="flex justify-between text-sm"><span>Shipping</span><span>{shipping===0?"Free":money(shipping)}</span></div>
              <div className="flex justify-between text-sm"><span>Tax (8%)</span><span>{money(tax)}</span></div>
              <div className="flex justify-between font-bold text-lg pt-2"><span>Total</span><span>{money(grandTotal)}</span></div>
              <div className="flex gap-2 pt-2">
                <button disabled={cart.length===0} onClick={beginCheckout} className="flex-1 px-4 py-3 rounded-2xl bg-black text-white disabled:opacity-50">Checkout</button>
                <button onClick={clearCart} className="px-4 py-3 rounded-2xl border">Clear</button>
              </div>
              <p className="text-xs text-neutral-500">Orders over $80 ship free.</p>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Product Modal */}
      <AnimatePresence>
        {productModal && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <motion.div initial={{y:20, opacity:0}} animate={{y:0, opacity:1}} exit={{y:20, opacity:0}} className="bg-white w-full max-w-2xl rounded-3xl overflow-hidden">
              <div className="grid md:grid-cols-2">
                <img src={productModal.image} alt={productModal.title} className="h-72 md:h-full w-full object-cover"/>
                <div className="p-5">
                  <div className="text-sm text-neutral-500">{productModal.category}</div>
                  <h3 className="text-2xl font-bold">{productModal.title}</h3>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="font-bold text-xl">{money(productModal.price)}</div>
                    {productModal.compareAt>productModal.price && <div className="text-sm line-through text-neutral-500">{money(productModal.compareAt)}</div>}
                    <div className="ml-auto text-sm text-neutral-600">⭐ {productModal.rating}</div>
                  </div>
                  {productModal.colors?.length>0 && (
                    <div className="mt-4">
                      <div className="text-sm font-medium mb-1">Color</div>
                      <div className="flex gap-2 flex-wrap">
                        {productModal.colors.map(c => (
                          <span key={c} className="px-3 py-1 rounded-xl border text-sm">{c}</span>
                        ))}
                      </div>
                    </div>
                  )}
                  {productModal.sizes?.length>0 && (
                    <div className="mt-4">
                      <div className="text-sm font-medium mb-1">Size</div>
                      <div className="flex gap-2 flex-wrap">
                        {productModal.sizes.map(s => (
                          <span key={s} className="px-3 py-1 rounded-xl border text-sm">{s}</span>
                        ))}
                      </div>
                    </div>
                  )}
                  <p className="mt-4 text-sm text-neutral-600">{productModal.description}</p>
                  <div className="mt-5 flex gap-2">
                    <button onClick={()=>{ addToCart(productModal); setProductModal(null); }} className="flex-1 px-4 py-3 rounded-2xl bg-black text-white">Add to cart</button>
                    <button onClick={()=>setProductModal(null)} className="px-4 py-3 rounded-2xl border">Close</button>
                  </div>
                  <div className="mt-3 text-xs text-neutral-500 flex items-center gap-2"><Check className="w-4 h-4"/> In stock: {productModal.stock}</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Checkout */}
      <AnimatePresence>
        {checkoutOpen && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <motion.div initial={{y:24, opacity:0}} animate={{y:0, opacity:1}} exit={{y:24, opacity:0}} className="bg-white w-full max-w-4xl rounded-3xl overflow-hidden">
              <div className="flex items-center justify-between p-4 border-b">
                <h3 className="text-lg font-semibold">Checkout</h3>
                <button onClick={()=>setCheckoutOpen(false)} className="p-2 rounded-xl border"><X className="w-4 h-4"/></button>
              </div>
              <div className="grid md:grid-cols-2 gap-6 p-6">
                {/* Form */}
                <CheckoutForm />

                {/* Summary */}
                <div className="rounded-3xl border p-4 h-max">
                  <div className="font-semibold mb-3">Order Summary</div>
                  <div className="space-y-3 max-h-72 overflow-auto pr-2">
                    {cart.map((i, idx) => (
                      <div key={idx} className="flex gap-3">
                        <img src={i.image} alt={i.title} className="w-16 h-16 rounded-xl object-cover"/>
                        <div className="flex-1">
                          <div className="text-sm font-medium line-clamp-1">{i.title}</div>
                          <div className="text-xs text-neutral-600">{i.color} {i.size && `• ${i.size}`} × {i.qty}</div>
                        </div>
                        <div className="text-sm font-semibold">{money(i.price * i.qty)}</div>
                      </div>
                    ))}
                  </div>
                  <hr className="my-3"/>
                  <div className="flex justify-between text-sm"><span>Subtotal</span><span>{money(cartSubtotal)}</span></div>
                  <div className="flex justify-between text-sm"><span>Shipping</span><span>{shipping===0?"Free":money(shipping)}</span></div>
                  <div className="flex justify-between text-sm"><span>Tax</span><span>{money(tax)}</span></div>
                  <div className="flex justify-between font-bold text-lg pt-2"><span>Total</span><span>{money(grandTotal)}</span></div>

                  <div className="mt-4 space-y-2">
                    <PayButtons cart={cart} grandTotal={grandTotal} />
                    <p className="text-xs text-neutral-500">Tip: Replace the Stripe Payment Links in PRODUCTS with your real links so each item can be purchased directly.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ---- Checkout Form Component ------------------------------------------------
function CheckoutForm() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zip: "",
    note: "",
  });
  const [touched, setTouched] = useState({});

  const setVal = (k, v) => setForm(prev => ({...prev, [k]: v}));
  const onBlur = (k) => setTouched(prev => ({...prev, [k]: true}));

  const required = ["fullName", "email", "address", "city", "zip"];
  const errors = useMemo(() => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = "Required";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) e.email = "Invalid email";
    if (!form.address.trim()) e.address = "Required";
    if (!form.city.trim()) e.city = "Required";
    if (!form.zip.trim()) e.zip = "Required";
    return e;
  }, [form]);

  const hasError = (k) => touched[k] && errors[k];

  return (
    <form className="space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <Field label="Full name" value={form.fullName} onChange={(v)=>setVal("fullName", v)} onBlur={()=>onBlur("fullName")} error={hasError("fullName") && errors.fullName} />
        <Field label="Email" value={form.email} onChange={(v)=>setVal("email", v)} onBlur={()=>onBlur("email")} error={hasError("email") && errors.email} type="email" />
      </div>
      <Field label="Phone (optional)" value={form.phone} onChange={(v)=>setVal("phone", v)} />
      <Field label="Address" value={form.address} onChange={(v)=>setVal("address", v)} onBlur={()=>onBlur("address")} error={hasError("address") && errors.address} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <Field label="City" value={form.city} onChange={(v)=>setVal("city", v)} onBlur={()=>onBlur("city")} error={hasError("city") && errors.city} />
        <Field label="ZIP/Postal Code" value={form.zip} onChange={(v)=>setVal("zip", v)} onBlur={()=>onBlur("zip")} error={hasError("zip") && errors.zip} />
      </div>
      <Field label="Order note" value={form.note} onChange={(v)=>setVal("note", v)} textarea />

      <div className="flex items-center gap-2 text-xs text-neutral-600">
        <Check className="w-4 h-4"/> We will email your order confirmation.
      </div>
    </form>
  );
}

function Field({ label, value, onChange, onBlur, error, textarea=false, type="text" }) {
  return (
    <div>
      <label className="text-sm font-medium">{label}</label>
      {textarea ? (
        <textarea value={value} onChange={(e)=>onChange(e.target.value)} onBlur={onBlur} className={`mt-1 w-full px-3 py-2 rounded-xl border ${error?"border-red-400 ring-2 ring-red-100":""}`} rows={4} />
      ) : (
        <input type={type} value={value} onChange={(e)=>onChange(e.target.value)} onBlur={onBlur} className={`mt-1 w-full px-3 py-2 rounded-xl border ${error?"border-red-400 ring-2 ring-red-100":""}`} />
      )}
      {error && <div className="text-xs text-red-500 mt-1">{error}</div>}
    </div>
  );
}

// ---- Payment Buttons --------------------------------------------------------
function PayButtons({ cart, grandTotal }) {
  // Option A: One consolidated Stripe Payment Link (for entire order)
  //  - Create a Payment Link in Stripe Dashboard for a generic SKU or donation-style payment
  //  - Append amount via pre-defined variants, OR map each item to its own link below

  const consolidatedLink = null; // e.g., "https://buy.stripe.com/your_consolidated_link" (optional)

  const handlePay = () => {
    if (consolidatedLink) {
      window.open(consolidatedLink, "_blank");
      return;
    }
    // Fallback: open each product's Stripe link in new tabs (customer pays per item)
    // Replace product paymentLink with your real links for a smoother flow.
    cart.forEach(item => {
      if (item.paymentLink) window.open(item.paymentLink, "_blank");
    });
  };

  return (
    <div className="space-y-2">
      <button onClick={handlePay} className="w-full px-4 py-3 rounded-2xl bg-black text-white inline-flex items-center justify-center gap-2">
        <CreditCard className="w-4 h-4"/> Pay Now
      </button>
      <a href={`https://wa.me/`}
         target="_blank"
         rel="noreferrer"
         className="block w-full text-center px-4 py-3 rounded-2xl border">
        Or Order via WhatsApp
      </a>
      <p className="text-xs text-neutral-500 text-center">Total due: <span className="font-semibold">{money(grandTotal)}</span></p>
    </div>
  );
}
