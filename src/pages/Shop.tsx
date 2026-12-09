import { useState, useMemo } from "react";
import { useTheme } from "../context/ThemeContext";
import { PRODUCTS, CATEGORIES } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Shop() {
  const { dark } = useTheme();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [maxPrice, setMaxPrice] = useState(15000);
  const [minRating, setMinRating] = useState(0);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() =>
    PRODUCTS
      .filter(p => category === "All" || p.category === category)
      .filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase()))
      .filter(p => p.price <= maxPrice)
      .filter(p => p.rating >= minRating)
      .sort((a, b) =>
        sort === "price-asc" ? a.price - b.price :
        sort === "price-desc" ? b.price - a.price :
        sort === "rating" ? b.rating - a.rating :
        sort === "reviews" ? b.reviews - a.reviews : 0
      ), [category, search, sort, maxPrice, minRating]);

  const filterPanel = (
    <div className={`p-5 rounded-2xl border h-fit sticky top-20 ${dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
      <div className="flex items-center justify-between mb-4">
        <div className={`font-bold ${dark ? "text-white" : "text-slate-900"}`}>Filters</div>
        <button onClick={() => { setCategory("All"); setMaxPrice(15000); setMinRating(0); }} className="text-xs text-indigo-400 hover:text-indigo-300">Reset</button>
      </div>

      {/* Category */}
      <div className="mb-5">
        <div className={`text-xs font-bold uppercase tracking-wider mb-3 ${dark ? "text-slate-400" : "text-slate-500"}`}>Category</div>
        <div className="space-y-1">
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setCategory(cat)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all flex items-center justify-between ${category === cat ? "text-indigo-500 bg-indigo-500/10 font-semibold" : dark ? "text-slate-400 hover:bg-white/5 hover:text-slate-300" : "text-slate-600 hover:bg-slate-50"}`}>
              <span>{cat}</span>
              <span className={`text-xs ${dark ? "text-slate-600" : "text-slate-300"}`}>{cat === "All" ? PRODUCTS.length : PRODUCTS.filter(p => p.category === cat).length}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div className="mb-5">
        <div className={`text-xs font-bold uppercase tracking-wider mb-3 ${dark ? "text-slate-400" : "text-slate-500"}`}>Max Price</div>
        <input type="range" min={0} max={15000} step={500} value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))} className="w-full accent-indigo-500 mb-2" />
        <div className="flex justify-between text-xs">
          <span className={dark ? "text-slate-500" : "text-slate-400"}>₹0</span>
          <span className="text-indigo-500 font-semibold">₹{maxPrice.toLocaleString()}</span>
        </div>
      </div>

      {/* Rating */}
      <div>
        <div className={`text-xs font-bold uppercase tracking-wider mb-3 ${dark ? "text-slate-400" : "text-slate-500"}`}>Min Rating</div>
        {[0,3,3.5,4,4.5].map(r => (
          <button key={r} onClick={() => setMinRating(r)}
            className={`w-full text-left px-3 py-1.5 rounded-lg text-sm transition-all flex items-center gap-2 ${minRating === r ? "text-indigo-500 bg-indigo-500/10 font-semibold" : dark ? "text-slate-400 hover:bg-white/5" : "text-slate-600 hover:bg-slate-50"}`}>
            {r === 0 ? "All Ratings" : <>{"★".repeat(Math.floor(r))} {r}+</>}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen ${dark ? "bg-slate-950" : "bg-slate-50"}`}>
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className={`text-2xl font-bold mb-1 ${dark ? "text-white" : "text-slate-900"}`} style={{ fontFamily: "Space Grotesk,sans-serif" }}>Shop</h1>
          <p className={`text-sm ${dark ? "text-slate-400" : "text-slate-500"}`}>{filtered.length} products found</p>
        </div>

        {/* Search & Sort Bar */}
        <div className="flex gap-3 mb-6">
          <div className="flex-1 relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products, brands, categories..."
              className={`w-full pl-11 pr-4 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 ${dark ? "bg-slate-900 border-slate-700 text-white placeholder-slate-500" : "bg-white border-slate-200 text-slate-900 focus:bg-white"}`} />
          </div>
          <select value={sort} onChange={e => setSort(e.target.value)} className={`px-4 py-2.5 rounded-xl border text-sm outline-none cursor-pointer ${dark ? "bg-slate-900 border-slate-700 text-white" : "bg-white border-slate-200 text-slate-900"}`}>
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
            <option value="reviews">Most Reviewed</option>
          </select>
          <button onClick={() => setShowFilters(!showFilters)} className={`md:hidden px-4 py-2.5 rounded-xl border text-sm font-medium transition-all ${dark ? "border-slate-700 text-slate-300" : "border-slate-200 text-slate-700"}`}>
            ⚙️ Filters
          </button>
        </div>

        <div className="flex gap-6">
          {/* Sidebar — desktop */}
          <div className="hidden md:block w-56 flex-shrink-0">{filterPanel}</div>

          {/* Mobile filters */}
          {showFilters && <div className="md:hidden fixed inset-0 z-40 bg-black/50" onClick={() => setShowFilters(false)}>
            <div className={`absolute right-0 top-0 bottom-0 w-72 p-4 overflow-y-auto ${dark ? "bg-slate-900" : "bg-white"}`} onClick={e => e.stopPropagation()}>
              <div className="flex justify-between mb-4">
                <span className={`font-bold ${dark ? "text-white" : "text-slate-900"}`}>Filters</span>
                <button onClick={() => setShowFilters(false)} className={dark ? "text-slate-400" : "text-slate-600"}>✕</button>
              </div>
              {filterPanel}
            </div>
          </div>}

          {/* Products */}
          <div className="flex-1">
            {filtered.length === 0 ? (
              <div className={`text-center py-20 rounded-2xl border ${dark ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"}`}>
                <div className="text-5xl mb-4">🔍</div>
                <div className={`text-lg font-semibold mb-2 ${dark ? "text-white" : "text-slate-900"}`}>No products found</div>
                <p className={`text-sm mb-4 ${dark ? "text-slate-400" : "text-slate-500"}`}>Try adjusting your search or filters</p>
                <button onClick={() => { setSearch(""); setCategory("All"); setMaxPrice(15000); setMinRating(0); }}
                  className="px-5 py-2 rounded-xl text-sm font-semibold text-white" style={{ background: "linear-gradient(135deg,#6366F1,#8B5CF6)" }}>
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 animate-fade-in">
                {filtered.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
