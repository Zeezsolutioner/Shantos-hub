import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useSearchParams } from 'react-router-dom';
import { ShoppingBag, Heart, Search, Phone, Menu, X, Facebook, ShieldCheck, Flame, Zap, Check, ShoppingCart } from 'lucide-react';

// Shared Mock Data to ensure instant offline execution inside Acode/Termux sandboxes
const globalProducts = [
  {
    id: 1,
    name: "Shanto Air Pro Kicks 2026",
    slug: "shanto-air-pro-kicks-2026",
    description: "Premium engineered dynamic responsive mesh running shoe designed for heavy urban environments and premium fashion statement look.",
    base_price: 4200.00,
    category: "Sneakers",
    target_audience: "Men",
    is_flash_sale: true,
    flash_sale_price: 3500.00,
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&auto=format&fit=crop&q=80"
    ],
    variants: [{id: 101, size: "41", color: "Crimson"}, {id: 102, size: "42", color: "Crimson"}]
  },
  {
    id: 2,
    name: "Urban Alpha Street Retro",
    slug: "urban-alpha-street-retro",
    description: "Vintage vulcanized classic design lines optimized for premium daily lifestyle pairing and casual street presence.",
    base_price: 2990.00,
    category: "Casual Shoes",
    target_audience: "Men",
    is_flash_sale: false,
    images: [
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&auto=format&fit=crop&q=80"
    ],
    variants: [{id: 104, size: "42", color: "White"}]
  },
  {
    id: 3,
    name: "Velocity Sports Trainer Matrix",
    slug: "velocity-sports-trainer-matrix",
    description: "Ultra-light breathable performance matrix weave tailored explicitly for athletic stability, gym workouts, and intense tracking routine.",
    base_price: 3800.00,
    category: "Sports Shoes",
    target_audience: "Women",
    is_flash_sale: true,
    flash_sale_price: 3100.00,
    images: [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&auto=format&fit=crop&q=80"
    ],
    variants: [{id: 106, size: "38", color: "Neon Pink"}]
  }
];

export default function App() {
  const [cart, setCart] = useState([]);
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-slate-50">
        {/* Top Announcement Bar */}
        <div className="bg-black text-white text-[11px] text-center py-2 px-4 tracking-wider font-semibold">
          🔥 FREE CASH ON DELIVERY INSIDE BANGLADESH FOR ORDERS OVER 5,000৳!
        </div>

        {/* Brand Header */}
        <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
            <Link to="/" className="flex flex-col">
              <span className="text-xl font-black tracking-tight text-gray-900">SHANTO <span className="text-orange-600">SNEAKERS</span></span>
              <span className="text-[9px] uppercase tracking-widest text-gray-400 font-bold">www.shantoshub.shop</span>
            </Link>

            <nav className="hidden md:flex space-x-6 text-xs font-bold uppercase tracking-wide text-gray-700">
              <Link to="/" className="hover:text-orange-600">Home</Link>
              <Link to="/shop" className="hover:text-orange-600">Shop Catalog</Link>
              <Link to="/shop?audience=Men" className="hover:text-orange-600">Men</Link>
              <Link to="/shop?audience=Women" className="hover:text-orange-600">Women</Link>
            </nav>

            <div className="flex items-center space-x-4">
              <Link to="/shop" className="text-gray-700"><Search size={20}/></Link>
              <div className="relative">
                <ShoppingBag size={20} className="text-gray-700"/>
                {cart.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-orange-600 text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                    {cart.length}
                  </span>
                )}
              </div>
              <button onClick={() => setMobileMenu(!mobileMenu)} className="md:hidden"><Menu size={20}/></button>
            </div>
          </div>
        </header>

        {/* Mobile Navigation Drawer */}
        {mobileMenu && (
          <div className="md:hidden bg-white px-4 py-4 space-y-3 font-bold border-b border-gray-200 text-sm">
            <Link to="/" onClick={()=>setMobileMenu(false)} className="block">Home</Link>
            <Link to="/shop" onClick={()=>setMobileMenu(false)} className="block">Shop Catalog</Link>
            <Link to="/shop?audience=Men" onClick={()=>setMobileMenu(false)} className="block">Men Collection</Link>
            <Link to="/shop?audience=Women" onClick={()=>setMobileMenu(false)} className="block">Women Collection</Link>
          </div>
        )}

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomeView setCart={setCart} />} />
            <Route path="/shop" element={<ShopView />} />
            <Route path="/product/:slug" element={<ProductDetailView setCart={setCart} />} />
          </Routes>
        </main>

        <footer className="bg-gray-950 text-white py-12 px-4 border-t border-gray-800">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
            <div>
              <h3 className="font-bold tracking-wider mb-3">SHANTO SNEAKERS HUB</h3>
              <p className="text-gray-400 text-xs leading-relaxed">Your trustworthy marketplace platform for premier global shoe designs delivered safely right up to your doorstep in Bangladesh.</p>
            </div>
            <div>
              <h3 className="font-bold tracking-wider mb-3">Quick Actions</h3>
              <div className="space-y-1 text-xs text-gray-400 flex flex-col">
                <a href="https://www.facebook.com/share/18GV8y3eo1/" target="_blank" rel="noreferrer" className="hover:text-white">Official Facebook Channel</a>
                <a href="https://www.tiktok.com/@shanto_sneakers_hub" target="_blank" rel="noreferrer" className="hover:text-white">TikTok Style Feed</a>
              </div>
            </div>
            <div>
              <h3 className="font-bold tracking-wider mb-3">Store Support</h3>
              <p className="text-xs text-gray-400 flex items-center gap-2"><ShieldCheck size={14} className="text-orange-500"/> 100% Cash on Delivery & Verified Exchange Policy.</p>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

// VIEW 1: HOME PANEL
function HomeView({ setCart }) {
  return (
    <div>
      {/* Visual Hero Block */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 px-4 text-center relative overflow-hidden">
        <div className="max-w-3xl mx-auto space-y-4 relative z-10">
          <span className="inline-block bg-orange-600 text-[10px] uppercase font-black tracking-widest px-3 py-1 rounded-full"><Flame size={10} className="inline mr-1"/> NEW ARRIVALS 2026</span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight uppercase leading-none">Upgrade Your Step.<br/>Rule The Street.</h1>
          <p className="text-gray-300 text-xs sm:text-sm max-w-md mx-auto">Explore high-grade sneakers with hyper-responsive materials tailored perfectly for the Bangladeshi fashion space.</p>
          <div className="pt-2">
            <Link to="/shop" className="bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-lg transition inline-block">Explore Vault</Link>
          </div>
        </div>
      </section>

      {/* Product Feed Grid */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-xl font-black uppercase tracking-tight mb-6">Trending Footwear Feed</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {globalProducts.map((p) => (
            <div key={p.id} className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm flex flex-col justify-between">
              <Link to={`/product/${p.slug}`} className="block bg-gray-100 relative pt-[100%]">
                <img src={p.images[0]} alt={p.name} className="absolute inset-0 w-full h-full object-cover" />
              </Link>
              <div className="p-4 space-y-2">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">{p.category}</span>
                <Link to={`/product/${p.slug}`} className="font-bold text-gray-900 hover:text-orange-600 block text-sm line-clamp-1">{p.name}</Link>
                <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                  <span className="text-base font-black text-gray-900">{p.is_flash_sale ? p.flash_sale_price : p.base_price} ৳</span>
                  <button onClick={() => setCart(prev => [...prev, p])} className="bg-black hover:bg-orange-600 text-white p-2 rounded-lg transition"><ShoppingCart size={16}/></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// VIEW 2: FILTERABLE CATALOGUE
function ShopView() {
  const [params] = useSearchParams();
  const audienceFilter = params.get('audience');
  
  const filtered = audienceFilter 
    ? globalProducts.filter(p => p.target_audience.toLowerCase() === audienceFilter.toLowerCase())
    : globalProducts;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-black uppercase tracking-tight mb-6 border-b pb-3">Vault Catalog {audienceFilter && `> ${audienceFilter}`}</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {filtered.map(p => (
          <div key={p.id} className="bg-white border border-gray-200 rounded-lg p-3">
            <img src={p.images[0]} alt="" className="w-full aspect-square object-cover rounded-md mb-2 bg-gray-50"/>
            <Link to={`/product/${p.slug}`} className="font-bold text-xs text-gray-900 hover:text-orange-600 block line-clamp-1">{p.name}</Link>
            <p className="font-black text-sm text-gray-900 mt-1">{p.base_price} ৳</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// VIEW 3: PRODUCT PROFILE CONVERSION ENGINE
<Image src="image_agent_tag_13966864437255476527" alt="Product presentation screen showcasing clean metrics typography and premium selection modules for rapid mobile purchases" caption="Conversion Optimization Architecture" />

function ProductDetailView({ setCart }) {
  const { slug } = useParams();
  const product = globalProducts.find(p => p.slug === slug);
  const [activeImg, setActiveImg] = useState(product?.images[0]);

  if (!product) return <div className="py-20 text-center font-bold text-sm">Product Route Missing</div>;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-3">
          <div className="bg-gray-100 rounded-xl overflow-hidden aspect-square">
            <img src={activeImg} alt="" className="w-full h-full object-cover"/>
          </div>
          <div className="flex gap-2">
            {product.images.map((img, i) => (
              <img key={i} src={img} alt="" onClick={() => setActiveImg(img)} className="w-16 h-16 object-cover rounded-md border cursor-pointer bg-gray-100"/>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <span className="text-[10px] font-black uppercase text-orange-600 bg-orange-50 px-2 py-0.5 rounded">{product.category}</span>
          <h1 className="text-2xl font-black text-gray-900 uppercase tracking-tight">{product.name}</h1>
          <p className="text-xl font-black text-gray-900">{product.is_flash_sale ? product.flash_sale_price : product.base_price} ৳</p>
          <p className="text-gray-600 text-xs leading-relaxed">{product.description}</p>
          
          <div className="pt-3 space-y-2">
            <button onClick={() => { setCart(prev => [...prev, product]); alert('Added item to your cart layout bundle!'); }} className="w-full bg-black hover:bg-gray-900 text-white font-bold py-3.5 rounded-lg text-xs uppercase tracking-wider flex items-center justify-center gap-2">
              <ShoppingBag size={14}/> Add To Active Cart
            </button>
            <button onClick={() => alert('Redirecting directly into immediate standard Cash on Delivery framework configuration...')} className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-3.5 rounded-lg text-xs uppercase tracking-wider flex items-center justify-center gap-2">
              <Zap size={14}/> Instant Buy Now (COD)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
