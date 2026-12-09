import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { PRODUCTS } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { dark } = useTheme();
  const { add } = useCart();
  const { toggle, has } = useWishlist();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [tab, setTab] = useState("description");

  const product = PRODUCTS.find(p => p.id === Number(id));
  if (!product) return (
    <div className={`min-h-screen flex items-center justify-center ${dark ? "bg-slate-950" : "bg-slate-50"}`}>
      <div className="text-center">
        <div className="text-5xl mb-4">😕</div>
        <h2 className={`text-xl font-bold mb-2 ${dark ? "text-white" : "text-slate-900"}`}>Product not found</h2>
        <button onClick={() => navigate("/shop")} className="mt-3 px-6 py-2.5 rounded-xl font-semibold text-white" style={{ background: "linear-gradient(135deg,#6366F1,#8B5CF6)" }}>Back to Shop</button>
      </div>
    </div>
  );

  const discount = Math.round((1 - product.price / product.originalPrice) * 100);
  const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) add(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const REVIEWS = [
    { user: "Rahul M.", rating: 5, date: "July 2025", text: "Excellent product! Exactly as described. Very happy with the quality and fast delivery." },
    { user: "Priya S.", rating: 4, date: "June 2025", text: "Good product for the price. Works well, build quality is solid. Recommended." },
    { user: "Arjun K.", rating: 5, date: "June 2025", text: "Absolutely love it! Best purchase this year. Will definitely buy again from ShopX." },
  ];

  return (
    <div className={`min-h-screen ${dark ? "bg-slate-950" : "bg-slate-50"}`}>
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm mb-6">
          <button onClick={() => navigate("/")} className={`hover:text-indigo-400 transition-colors ${dark ? "text-slate-500" : "text-slate-400"}`}>Home</button>
          <span className={dark ? "text-slate-700" : "text-slate-300"}>/</span>
          <button onClick={() => navigate("/shop")} className={`hover:text-indigo-400 transition-colors ${dark ? "text-slate-500" : "text-slate-400"}`}>Shop</button>
          <span className={dark ? "text-slate-700" : "text-slate-300"}>/</span>
          <span className={`truncate max-w-xs ${dark ? "text-slate-300" : "text-slate-700"}`}>{product.name}</span>
        </div>

        <div className="grid md:grid-cols-2 gap-10 mb-12">
          {/* Product image */}
          <div className={`rounded-2xl border flex items-center justify-center h-80 md:h-96 relative overflow-hidden ${dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
            <span className="text-8xl select-none">{product.image}</span>
            {product.stock <= 10 && (
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold bg-red-500/20 text-red-400 border border-red-500/30">
                Only {product.stock} left in stock!
              </div>
            )}
            <button onClick={() => toggle(product)}
              className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center text-lg transition-all hover:scale-110 ${has(product.id) ? "bg-red-500 text-white" : dark ? "bg-slate-800 text-slate-400 hover:text-red-400" : "bg-slate-100 text-slate-400 hover:text-red-400"}`}>
              ♥
            </button>
          </div>

          {/* Product info */}
          <div className="flex flex-col">
            <div className={`text-xs font-bold uppercase tracking-widest mb-2 ${dark ? "text-indigo-400" : "text-indigo-600"}`}>{product.category}</div>
            <h1 className={`text-2xl md:text-3xl font-bold mb-3 leading-tight ${dark ? "text-white" : "text-slate-900"}`} style={{ fontFamily: "Space Grotesk,sans-serif" }}>{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-4">
              <div className="flex gap-1">
                {[1,2,3,4,5].map(i => <span key={i} className="text-lg" style={{ color: i <= product.rating ? "#F59E0B" : "#CBD5E1" }}>★</span>)}
              </div>
              <span className={`text-sm font-semibold ${dark ? "text-white" : "text-slate-900"}`}>{product.rating}</span>
              <span className={`text-sm ${dark ? "text-slate-500" : "text-slate-400"}`}>({product.reviews} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mb-4">
              <span className={`text-3xl font-bold ${dark ? "text-white" : "text-slate-900"}`}>₹{product.price.toLocaleString()}</span>
              <span className={`text-xl line-through ${dark ? "text-slate-500" : "text-slate-400"}`}>₹{product.originalPrice.toLocaleString()}</span>
              <span className="px-2.5 py-1 rounded-lg bg-green-500/20 text-green-400 font-bold text-sm">{discount}% OFF</span>
            </div>

            <p className={`text-sm leading-relaxed mb-5 ${dark ? "text-slate-400" : "text-slate-600"}`}>{product.description}</p>

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-5">
              <span className={`text-sm font-medium ${dark ? "text-slate-400" : "text-slate-600"}`}>Quantity:</span>
              <div className={`flex items-center rounded-xl border overflow-hidden ${dark ? "border-slate-700" : "border-slate-200"}`}>
                <button onClick={() => setQty(q => Math.max(1, q - 1))} className={`px-4 py-2.5 text-lg font-bold transition-colors ${dark ? "text-slate-300 hover:bg-white/10" : "text-slate-700 hover:bg-slate-100"}`}>−</button>
                <span className={`px-4 py-2.5 font-bold min-w-[3rem] text-center ${dark ? "text-white" : "text-slate-900"}`}>{qty}</span>
                <button onClick={() => setQty(q => Math.min(product.stock, q + 1))} className={`px-4 py-2.5 text-lg font-bold transition-colors ${dark ? "text-slate-300 hover:bg-white/10" : "text-slate-700 hover:bg-slate-100"}`}>+</button>
              </div>
              <span className={`text-sm ${dark ? "text-slate-500" : "text-slate-400"}`}>{product.stock} available</span>
            </div>

            {/* Action buttons */}
            <div className="flex gap-3 mb-6">
              <button onClick={handleAdd}
                className={`flex-1 py-3 rounded-xl font-semibold text-white transition-all hover:scale-[1.02] hover:shadow-lg ${added ? "bg-green-500" : "hover:shadow-indigo-500/25"}`}
                style={!added ? { background: "linear-gradient(135deg,#6366F1,#8B5CF6)" } : {}}>
                {added ? "✓ Added to Cart!" : "Add to Cart"}
              </button>
              <button onClick={() => { add(product); navigate("/cart"); }}
                className={`px-6 py-3 rounded-xl font-semibold border transition-all hover:scale-[1.02] ${dark ? "border-indigo-500/50 text-indigo-400 hover:bg-indigo-500/10" : "border-indigo-300 text-indigo-600 hover:bg-indigo-50"}`}>
                Buy Now
              </button>
            </div>

            {/* Guarantees */}
            <div className={`p-4 rounded-xl grid grid-cols-3 gap-4 ${dark ? "bg-slate-900" : "bg-slate-50"}`}>
              {[["🚚","Free Delivery","Above ₹999"],["↩️","Easy Returns","7 days"],["🔒","Secure","100% Safe"]].map(([icon, title, sub]) => (
                <div key={title} className="text-center">
                  <div className="text-xl mb-1">{icon}</div>
                  <div className={`text-xs font-bold ${dark ? "text-white" : "text-slate-800"}`}>{title}</div>
                  <div className={`text-xs ${dark ? "text-slate-500" : "text-slate-400"}`}>{sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs: Description & Reviews */}
        <div className="mb-12">
          <div className="flex gap-2 mb-5">
            {["description","reviews"].map(t => (
              <button key={t} onClick={() => setTab(t)} className={`px-5 py-2 rounded-xl text-sm font-semibold capitalize transition-all ${tab === t ? "text-white" : dark ? "text-slate-400 hover:bg-slate-800" : "text-slate-500 hover:bg-slate-100"}`}
                style={tab === t ? { background: "linear-gradient(135deg,#6366F1,#8B5CF6)" } : {}}>{t}</button>
            ))}
          </div>

          {tab === "description" && (
            <div className={`p-6 rounded-2xl border ${dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
              <p className={`text-sm leading-relaxed ${dark ? "text-slate-400" : "text-slate-600"}`}>{product.description}</p>
              <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                {[["📦","In Stock",`${product.stock} units`],["⭐","Rating",`${product.rating}/5`],["💬","Reviews",`${product.reviews}+`],["🏷️","Category",product.category]].map(([icon, label, val]) => (
                  <div key={label} className={`p-3 rounded-xl text-center ${dark ? "bg-slate-800" : "bg-slate-50"}`}>
                    <div className="text-xl mb-1">{icon}</div>
                    <div className={`text-xs ${dark ? "text-slate-500" : "text-slate-400"}`}>{label}</div>
                    <div className={`text-sm font-semibold ${dark ? "text-white" : "text-slate-900"}`}>{val}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "reviews" && (
            <div className="space-y-4">
              {REVIEWS.map((r, i) => (
                <div key={i} className={`p-5 rounded-2xl border ${dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-indigo-500 text-white flex items-center justify-center text-sm font-bold">{r.user[0]}</div>
                      <div>
                        <div className={`text-sm font-semibold ${dark ? "text-white" : "text-slate-900"}`}>{r.user}</div>
                        <div className={`text-xs ${dark ? "text-slate-500" : "text-slate-400"}`}>{r.date}</div>
                      </div>
                    </div>
                    <div className="flex gap-0.5">{[1,2,3,4,5].map(s => <span key={s} className="text-sm" style={{ color: s <= r.rating ? "#F59E0B" : "#CBD5E1" }}>★</span>)}</div>
                  </div>
                  <p className={`text-sm leading-relaxed ${dark ? "text-slate-400" : "text-slate-600"}`}>{r.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div>
            <h2 className={`text-xl font-bold mb-5 ${dark ? "text-white" : "text-slate-900"}`} style={{ fontFamily: "Space Grotesk,sans-serif" }}>Related Products</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
