import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { PRODUCTS } from "../data/products";
import ProductCard from "../components/ProductCard";

const CATEGORIES = [
  { icon: "📱", name: "Electronics" }, { icon: "👗", name: "Clothing" }, { icon: "📖", name: "Books" },
  { icon: "🏠", name: "Home" }, { icon: "⚽", name: "Sports" }, { icon: "🎁", name: "Gifts" },
];

export default function Home() {
  const { dark } = useTheme();
  const navigate = useNavigate();
  const featured = PRODUCTS.slice(0, 8);
  const bestSellers = PRODUCTS.filter(p => p.badge === "Best Seller" || p.badge === "Hot");

  return (
    <div>
      {/* Hero */}
      <section className={`relative py-24 px-4 overflow-hidden ${dark ? "bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950" : "bg-gradient-to-br from-indigo-50 via-white to-cyan-50"}`}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 20% 50%, rgba(99,102,241,0.12) 0%, transparent 60%), radial-gradient(ellipse at 80% 50%, rgba(34,211,238,0.08) 0%, transparent 60%)" }} />
        <div className="relative max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold mb-6 border" style={{ background: "rgba(99,102,241,0.1)", borderColor: "rgba(99,102,241,0.3)", color: "#818CF8" }}>
            🛍️ Free delivery on orders above ₹999
          </div>
          <h1 className={`text-5xl sm:text-6xl font-bold mb-5 leading-tight ${dark ? "text-white" : "text-slate-900"}`} style={{ fontFamily: "Space Grotesk,sans-serif" }}>
            Shop Smarter,<br />
            <span style={{ background: "linear-gradient(135deg,#6366F1,#22D3EE)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Live Better</span>
          </h1>
          <p className={`text-lg mb-8 max-w-xl mx-auto ${dark ? "text-slate-400" : "text-slate-600"}`}>
            Discover thousands of products at unbeatable prices. Quality guaranteed, delivered to your door.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button onClick={() => navigate("/shop")} className="px-8 py-3 rounded-xl font-semibold text-white transition-all hover:scale-105 hover:shadow-lg hover:shadow-indigo-500/25" style={{ background: "linear-gradient(135deg,#6366F1,#8B5CF6)" }}>
              Shop Now →
            </button>
            <button onClick={() => navigate("/shop")} className={`px-8 py-3 rounded-xl font-semibold border transition-all hover:scale-105 ${dark ? "border-slate-700 text-slate-300 hover:bg-white/10" : "border-slate-300 text-slate-700 hover:bg-slate-100"}`}>
              View Deals
            </button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className={`py-8 border-y ${dark ? "bg-slate-900 border-slate-800" : "bg-slate-50 border-slate-200"}`}>
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[["16+","Products"],["Happy","Customers"],["99.9%","Uptime"],["24/7","Support"]].map(([v,l]) => (
            <div key={l}>
              <div className="text-2xl font-bold" style={{ fontFamily: "Space Grotesk,sans-serif", background: "linear-gradient(135deg,#6366F1,#22D3EE)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{v}</div>
              <div className={`text-sm ${dark ? "text-slate-400" : "text-slate-500"}`}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className={`py-16 px-4 ${dark ? "bg-slate-950" : "bg-white"}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className={`text-3xl font-bold ${dark ? "text-white" : "text-slate-900"}`} style={{ fontFamily: "Space Grotesk,sans-serif" }}>Shop by Category</h2>
            <p className={`mt-2 ${dark ? "text-slate-400" : "text-slate-500"}`}>Find exactly what you're looking for</p>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {CATEGORIES.map(cat => (
              <button key={cat.name} onClick={() => navigate("/shop")}
                className={`p-4 rounded-2xl border text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${dark ? "bg-slate-900 border-slate-800 hover:border-indigo-500/40 hover:shadow-indigo-500/10" : "bg-slate-50 border-slate-200 hover:border-indigo-200 hover:bg-white hover:shadow-indigo-100"}`}>
                <div className="text-3xl mb-2">{cat.icon}</div>
                <div className={`text-xs font-semibold ${dark ? "text-slate-300" : "text-slate-700"}`}>{cat.name}</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className={`py-16 px-4 ${dark ? "bg-slate-900" : "bg-slate-50"}`}>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className={`text-3xl font-bold ${dark ? "text-white" : "text-slate-900"}`} style={{ fontFamily: "Space Grotesk,sans-serif" }}>Featured Products</h2>
              <p className={`mt-1 text-sm ${dark ? "text-slate-400" : "text-slate-500"}`}>Handpicked just for you</p>
            </div>
            <button onClick={() => navigate("/shop")} className="text-sm font-semibold text-indigo-500 hover:text-indigo-400 transition-colors">View All →</button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {featured.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="py-16 px-4" style={{ background: "linear-gradient(135deg,#4F46E5,#7C3AED,#0891B2)" }}>
        <div className="max-w-3xl mx-auto text-center text-white">
          <div className="text-4xl mb-4">🔥</div>
          <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: "Space Grotesk,sans-serif" }}>Summer Sale — Up to 60% Off!</h2>
          <p className="mb-6 opacity-90 text-lg">Limited time offer on thousands of products. Don't miss out!</p>
          <button onClick={() => navigate("/shop")} className="px-8 py-3 rounded-xl font-bold bg-white text-indigo-600 hover:scale-105 transition-all hover:shadow-xl">
            Shop the Sale →
          </button>
        </div>
      </section>

      {/* Best Sellers */}
      <section className={`py-16 px-4 ${dark ? "bg-slate-950" : "bg-white"}`}>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className={`text-3xl font-bold ${dark ? "text-white" : "text-slate-900"}`} style={{ fontFamily: "Space Grotesk,sans-serif" }}>Best Sellers</h2>
              <p className={`mt-1 text-sm ${dark ? "text-slate-400" : "text-slate-500"}`}>Most popular picks this month</p>
            </div>
            <button onClick={() => navigate("/shop")} className="text-sm font-semibold text-indigo-500 hover:text-indigo-400 transition-colors">View All →</button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {bestSellers.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className={`py-16 px-4 border-t ${dark ? "bg-slate-900 border-slate-800" : "bg-slate-50 border-slate-200"}`}>
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {[["🚚","Free Delivery","On orders above ₹999"],["↩️","Easy Returns","7-day return policy"],["🔒","Secure Payment","256-bit SSL encryption"],["💬","24/7 Support","Always here to help"]].map(([icon, title, sub]) => (
            <div key={title} className={`p-5 rounded-2xl border text-center ${dark ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"}`}>
              <div className="text-3xl mb-3">{icon}</div>
              <div className={`font-bold text-sm mb-1 ${dark ? "text-white" : "text-slate-900"}`}>{title}</div>
              <div className={`text-xs ${dark ? "text-slate-400" : "text-slate-500"}`}>{sub}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
