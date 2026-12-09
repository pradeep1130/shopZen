import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Product } from "../types";
import { useTheme } from "../context/ThemeContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const BADGE_COLORS: Record<string, string> = {
  "Best Seller": "#6366F1", "Hot": "#EF4444", "New": "#10B981", "Sale": "#F59E0B", "Top Rated": "#8B5CF6",
};

export default function ProductCard({ product }: { product: Product }) {
  const { dark } = useTheme();
  const { add } = useCart();
  const { toggle, has } = useWishlist();
  const [added, setAdded] = useState(false);
  const navigate = useNavigate();
  const discount = Math.round((1 - product.price / product.originalPrice) * 100);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    add(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div onClick={() => navigate(`/product/${product.id}`)}
      className={`group rounded-2xl border overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${dark ? "bg-slate-900 border-slate-800 hover:border-indigo-500/40 hover:shadow-indigo-500/10" : "bg-white border-slate-200 hover:border-indigo-200 hover:shadow-slate-200"}`}>

      {/* Image area */}
      <div className={`relative h-44 flex items-center justify-center transition-colors ${dark ? "bg-slate-800" : "bg-slate-50"}`}>
        <span className="text-6xl select-none transition-transform duration-300 group-hover:scale-110">{product.image}</span>

        {/* Badge */}
        <div className="absolute top-3 left-3">
          <span className="text-xs font-bold px-2 py-1 rounded-full text-white" style={{ background: BADGE_COLORS[product.badge] || "#6366F1" }}>
            {product.badge}
          </span>
        </div>

        {/* Wishlist */}
        <button onClick={(e) => { e.stopPropagation(); toggle(product); }}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all hover:scale-110 ${has(product.id) ? "bg-red-500 text-white" : dark ? "bg-slate-700 text-slate-400 hover:text-red-400" : "bg-white text-slate-400 hover:text-red-400 shadow-sm"}`}
          aria-label={has(product.id) ? "Remove from wishlist" : "Add to wishlist"}>
          ♥
        </button>

        {/* Discount */}
        <div className="absolute bottom-3 right-3">
          <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-green-500/20 text-green-400">{discount}% OFF</span>
        </div>

        {/* Stock warning */}
        {product.stock <= 10 && (
          <div className="absolute bottom-3 left-3">
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-red-500/20 text-red-400">Only {product.stock} left!</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <div className={`text-xs font-semibold mb-1 ${dark ? "text-indigo-400" : "text-indigo-600"}`}>{product.category}</div>
        <h3 className={`font-semibold text-sm mb-2 leading-snug line-clamp-2 ${dark ? "text-white" : "text-slate-900"}`}>{product.name}</h3>

        {/* Stars */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex gap-0.5">
            {[1,2,3,4,5].map(i => (
              <span key={i} className="text-xs" style={{ color: i <= product.rating ? "#F59E0B" : "#CBD5E1" }}>★</span>
            ))}
          </div>
          <span className={`text-xs ${dark ? "text-slate-500" : "text-slate-400"}`}>({product.reviews})</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mb-3">
          <span className={`font-bold text-base ${dark ? "text-white" : "text-slate-900"}`}>₹{product.price.toLocaleString()}</span>
          <span className={`text-xs line-through ${dark ? "text-slate-500" : "text-slate-400"}`}>₹{product.originalPrice.toLocaleString()}</span>
        </div>

        {/* Add to cart */}
        <button onClick={handleAdd}
          className={`w-full py-2 rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-105 ${added ? "bg-green-500 text-white" : "text-white hover:shadow-lg hover:shadow-indigo-500/25"}`}
          style={!added ? { background: "linear-gradient(135deg,#6366F1,#8B5CF6)" } : {}}>
          {added ? "✓ Added!" : "+ Add to Cart"}
        </button>
      </div>
    </div>
  );
}
