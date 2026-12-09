import { Link, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard";

export default function Wishlist() {
  const { dark } = useTheme();
  const { wishlist, toggle } = useWishlist();
  const { add } = useCart();
  const navigate = useNavigate();

  if (wishlist.length === 0) return (
    <div className={`min-h-screen flex items-center justify-center px-4 ${dark ? "bg-slate-950" : "bg-slate-50"}`}>
      <div className="text-center">
        <div className="text-7xl mb-5">♥</div>
        <h2 className={`text-xl font-bold mb-2 ${dark ? "text-white" : "text-slate-900"}`}>Your wishlist is empty</h2>
        <p className={`mb-6 text-sm ${dark ? "text-slate-400" : "text-slate-500"}`}>Save your favourite products here.</p>
        <Link to="/shop" className="px-6 py-2.5 rounded-xl font-semibold text-white inline-block" style={{ background: "linear-gradient(135deg,#6366F1,#8B5CF6)" }}>
          Explore Products
        </Link>
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen ${dark ? "bg-slate-950" : "bg-slate-50"}`}>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className={`text-2xl font-bold ${dark ? "text-white" : "text-slate-900"}`} style={{ fontFamily: "Space Grotesk,sans-serif" }}>
            My Wishlist <span className={`text-base font-normal ${dark ? "text-slate-400" : "text-slate-500"}`}>({wishlist.length})</span>
          </h1>
          <button
            onClick={() => { wishlist.forEach(p => add(p)); }}
            className="px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all hover:scale-105"
            style={{ background: "linear-gradient(135deg,#6366F1,#8B5CF6)" }}
          >
            Add All to Cart
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {wishlist.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
