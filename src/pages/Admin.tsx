import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import { PRODUCTS, DEMO_ORDERS } from "../data/products";
import { Order } from "../types";

const STATUS_COLOR: Record<string, string> = {
  Delivered: "#10B981", Shipped: "#6366F1", Processing: "#F59E0B", Cancelled: "#EF4444",
};

export default function Admin() {
  const { dark } = useTheme();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");
  const [search, setSearch] = useState("");

  if (!user || user.role !== "admin") return (
    <div className={`min-h-screen flex items-center justify-center px-4 ${dark ? "bg-slate-950" : "bg-slate-50"}`}>
      <div className="text-center">
        <div className="text-6xl mb-4">🔒</div>
        <h2 className={`text-xl font-bold mb-2 ${dark ? "text-white" : "text-slate-900"}`}>Admin Access Only</h2>
        <p className={`text-sm mb-5 ${dark ? "text-slate-400" : "text-slate-500"}`}>Login with admin@shopx.com / admin123</p>
        <button onClick={() => navigate("/login")} className="px-6 py-2.5 rounded-xl font-semibold text-white" style={{ background: "linear-gradient(135deg,#6366F1,#8B5CF6)" }}>Login as Admin</button>
      </div>
    </div>
  );

  const storedOrders: Order[] = JSON.parse(localStorage.getItem("shopx_orders") || "[]");
  const allOrders = [...storedOrders, ...DEMO_ORDERS];
  const totalRevenue = allOrders.reduce((s, o) => s + o.total, 0);
  const filteredProducts = PRODUCTS.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase()));

  const STATS = [
    { label: "Total Revenue", value: `₹${totalRevenue.toLocaleString()}`, icon: "💰", color: "#6366F1", change: "+12.5%", bg: "rgba(99,102,241,0.1)" },
    { label: "Total Orders", value: allOrders.length, icon: "📦", color: "#22D3EE", change: "+8.2%", bg: "rgba(34,211,238,0.1)" },
    { label: "Products", value: PRODUCTS.length, icon: "🛍️", color: "#10B981", change: "+3 new", bg: "rgba(16,185,129,0.1)" },
    { label: "Customers", value: "1,247", icon: "👥", color: "#F59E0B", change: "+24 today", bg: "rgba(245,158,11,0.1)" },
  ];

  const TABS = ["overview", "products", "orders", "customers"];

  return (
    <div className={`min-h-screen ${dark ? "bg-slate-950" : "bg-slate-50"}`}>
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className={`text-2xl font-bold ${dark ? "text-white" : "text-slate-900"}`} style={{ fontFamily: "Space Grotesk,sans-serif" }}>
              Admin Dashboard
            </h1>
            <p className={`text-sm mt-0.5 ${dark ? "text-slate-400" : "text-slate-500"}`}>Welcome back, {user.name} 👋</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="px-3 py-1.5 rounded-full text-xs font-bold bg-indigo-500/15 text-indigo-400 border border-indigo-500/25">
              ⚙️ Admin
            </span>
            <button onClick={() => navigate("/")} className={`text-sm px-3 py-1.5 rounded-xl border transition-colors ${dark ? "border-slate-700 text-slate-400 hover:text-white" : "border-slate-200 text-slate-500 hover:text-slate-900"}`}>
              ← View Site
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {STATS.map(s => (
            <div key={s.label} className={`p-5 rounded-2xl border transition-all hover:-translate-y-0.5 hover:shadow-lg ${dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl" style={{ background: s.bg }}>{s.icon}</div>
                <span className="text-xs font-bold text-green-400">{s.change}</span>
              </div>
              <div className="text-2xl font-bold mb-0.5" style={{ fontFamily: "Space Grotesk,sans-serif", color: s.color }}>{s.value}</div>
              <div className={`text-xs ${dark ? "text-slate-500" : "text-slate-400"}`}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
          {TABS.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold capitalize whitespace-nowrap transition-all ${activeTab === tab ? "text-white shadow-lg" : dark ? "text-slate-400 hover:bg-slate-800 hover:text-slate-200" : "text-slate-500 hover:bg-slate-100"}`}
              style={activeTab === tab ? { background: "linear-gradient(135deg,#6366F1,#8B5CF6)" } : {}}>
              {tab}
            </button>
          ))}
        </div>

        {/* ── OVERVIEW TAB ── */}
        {activeTab === "overview" && (
          <div className="grid md:grid-cols-2 gap-6">
            {/* Recent Orders */}
            <div className={`p-6 rounded-2xl border ${dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
              <div className="flex items-center justify-between mb-5">
                <h3 className={`font-bold ${dark ? "text-white" : "text-slate-900"}`}>Recent Orders</h3>
                <button onClick={() => setActiveTab("orders")} className="text-xs text-indigo-400 hover:text-indigo-300">View all →</button>
              </div>
              <div className="space-y-3">
                {allOrders.slice(0, 5).map(o => (
                  <div key={o.id} className={`flex items-center justify-between p-3 rounded-xl ${dark ? "hover:bg-white/5" : "hover:bg-slate-50"} transition-colors`}>
                    <div>
                      <div className={`text-sm font-semibold ${dark ? "text-white" : "text-slate-900"}`}>{o.id}</div>
                      <div className={`text-xs ${dark ? "text-slate-500" : "text-slate-400"}`}>{o.date} · {o.items} items</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`font-bold text-sm ${dark ? "text-white" : "text-slate-900"}`}>₹{o.total.toLocaleString()}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full font-bold" style={{ color: STATUS_COLOR[o.status], background: `${STATUS_COLOR[o.status]}18` }}>{o.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Products */}
            <div className={`p-6 rounded-2xl border ${dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
              <div className="flex items-center justify-between mb-5">
                <h3 className={`font-bold ${dark ? "text-white" : "text-slate-900"}`}>Top Products</h3>
                <button onClick={() => setActiveTab("products")} className="text-xs text-indigo-400 hover:text-indigo-300">View all →</button>
              </div>
              <div className="space-y-3">
                {PRODUCTS.sort((a, b) => b.reviews - a.reviews).slice(0, 6).map((p, i) => (
                  <div key={p.id} className={`flex items-center gap-3 p-2 rounded-xl ${dark ? "hover:bg-white/5" : "hover:bg-slate-50"} transition-colors`}>
                    <span className={`text-xs font-bold w-5 text-center ${dark ? "text-slate-500" : "text-slate-400"}`}>{i + 1}</span>
                    <span className="text-2xl">{p.image}</span>
                    <div className="flex-1 min-w-0">
                      <div className={`text-sm font-semibold truncate ${dark ? "text-white" : "text-slate-900"}`}>{p.name}</div>
                      <div className="flex items-center gap-1">
                        <span className="text-xs text-amber-400">★</span>
                        <span className={`text-xs ${dark ? "text-slate-500" : "text-slate-400"}`}>{p.rating} · {p.reviews} reviews</span>
                      </div>
                    </div>
                    <div className={`text-sm font-bold ${dark ? "text-white" : "text-slate-900"}`}>₹{p.price.toLocaleString()}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Status Distribution */}
            <div className={`p-6 rounded-2xl border ${dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
              <h3 className={`font-bold mb-5 ${dark ? "text-white" : "text-slate-900"}`}>Order Status</h3>
              <div className="space-y-3">
                {["Processing","Shipped","Delivered","Cancelled"].map(s => {
                  const count = allOrders.filter(o => o.status === s).length;
                  const pct = allOrders.length > 0 ? Math.round((count / allOrders.length) * 100) : 0;
                  return (
                    <div key={s}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className={dark ? "text-slate-400" : "text-slate-600"}>{s}</span>
                        <span className={`font-semibold ${dark ? "text-white" : "text-slate-900"}`}>{count} ({pct}%)</span>
                      </div>
                      <div className={`h-2 rounded-full overflow-hidden ${dark ? "bg-slate-800" : "bg-slate-100"}`}>
                        <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: STATUS_COLOR[s] }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Category Breakdown */}
            <div className={`p-6 rounded-2xl border ${dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
              <h3 className={`font-bold mb-5 ${dark ? "text-white" : "text-slate-900"}`}>Category Breakdown</h3>
              <div className="space-y-3">
                {["Electronics","Clothing","Books","Home","Sports"].map(cat => {
                  const count = PRODUCTS.filter(p => p.category === cat).length;
                  const pct = Math.round((count / PRODUCTS.length) * 100);
                  return (
                    <div key={cat}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className={dark ? "text-slate-400" : "text-slate-600"}>{cat}</span>
                        <span className={`font-semibold ${dark ? "text-white" : "text-slate-900"}`}>{count} products ({pct}%)</span>
                      </div>
                      <div className={`h-2 rounded-full overflow-hidden ${dark ? "bg-slate-800" : "bg-slate-100"}`}>
                        <div className="h-full rounded-full" style={{ width: `${pct}%`, background: "linear-gradient(90deg,#6366F1,#22D3EE)" }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ── PRODUCTS TAB ── */}
        {activeTab === "products" && (
          <div className={`rounded-2xl border overflow-hidden ${dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
            <div className={`p-4 border-b flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between ${dark ? "border-slate-800" : "border-slate-200"}`}>
              <span className={`font-bold ${dark ? "text-white" : "text-slate-900"}`}>Products ({filteredProducts.length})</span>
              <div className="flex gap-3 w-full sm:w-auto">
                <div className="relative flex-1 sm:flex-none">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">🔍</span>
                  <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..."
                    className={`w-full sm:w-52 pl-8 pr-3 py-2 rounded-lg border text-xs outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 ${dark ? "bg-slate-800 border-slate-700 text-white placeholder-slate-500" : "bg-slate-50 border-slate-200 text-slate-900"}`} />
                </div>
                <button className="px-4 py-2 rounded-lg text-xs font-bold text-white whitespace-nowrap" style={{ background: "linear-gradient(135deg,#6366F1,#8B5CF6)" }}>
                  + Add Product
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className={`text-xs font-bold uppercase tracking-wider ${dark ? "bg-slate-800 text-slate-400" : "bg-slate-50 text-slate-500"}`}>
                    {["Product","Category","Price","Stock","Rating","Actions"].map(h => (
                      <th key={h} className="px-4 py-3 text-left">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: dark ? "#1E293B" : "#F1F5F9" }}>
                  {filteredProducts.map(p => (
                    <tr key={p.id} className={`transition-colors ${dark ? "hover:bg-white/3" : "hover:bg-slate-50"}`}>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{p.image}</span>
                          <div>
                            <div className={`text-sm font-semibold ${dark ? "text-white" : "text-slate-900"}`}>{p.name}</div>
                            <div className={`text-xs ${dark ? "text-slate-500" : "text-slate-400"}`}>{p.badge}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-xs px-2 py-1 rounded-lg font-medium ${dark ? "bg-slate-800 text-slate-300" : "bg-slate-100 text-slate-600"}`}>{p.category}</span>
                      </td>
                      <td className="px-4 py-3">
                        <div className={`text-sm font-bold ${dark ? "text-white" : "text-slate-900"}`}>₹{p.price.toLocaleString()}</div>
                        <div className={`text-xs line-through ${dark ? "text-slate-600" : "text-slate-300"}`}>₹{p.originalPrice.toLocaleString()}</div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-sm font-semibold ${p.stock <= 10 ? "text-red-400" : p.stock <= 30 ? "text-amber-400" : dark ? "text-white" : "text-slate-900"}`}>{p.stock}</span>
                        {p.stock <= 10 && <div className="text-xs text-red-400">Low stock</div>}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <span className="text-amber-400 text-xs">★</span>
                          <span className={`text-sm font-semibold ${dark ? "text-white" : "text-slate-900"}`}>{p.rating}</span>
                          <span className={`text-xs ${dark ? "text-slate-500" : "text-slate-400"}`}>({p.reviews})</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <button className="text-xs px-2.5 py-1 rounded-lg font-medium bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20 transition-colors">Edit</button>
                          <button className="text-xs px-2.5 py-1 rounded-lg font-medium bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors">Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── ORDERS TAB ── */}
        {activeTab === "orders" && (
          <div className={`rounded-2xl border overflow-hidden ${dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
            <div className={`p-4 border-b flex items-center justify-between ${dark ? "border-slate-800" : "border-slate-200"}`}>
              <span className={`font-bold ${dark ? "text-white" : "text-slate-900"}`}>All Orders ({allOrders.length})</span>
              <div className="flex gap-2">
                {["All","Processing","Shipped","Delivered"].map(s => (
                  <button key={s} className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-colors ${dark ? "bg-slate-800 text-slate-400 hover:text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>{s}</button>
                ))}
              </div>
            </div>
            <div className="divide-y" style={{ borderColor: dark ? "#1E293B" : "#F1F5F9" }}>
              {allOrders.map(o => (
                <div key={o.id} className={`p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${dark ? "hover:bg-white/3" : "hover:bg-slate-50"}`}>
                  <div>
                    <div className={`text-sm font-bold ${dark ? "text-white" : "text-slate-900"}`}>{o.id}</div>
                    <div className={`text-xs mt-0.5 ${dark ? "text-slate-500" : "text-slate-400"}`}>{o.date} · {o.items} items</div>
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {o.products.slice(0, 2).map((p, i) => (
                        <span key={i} className={`text-xs px-2 py-0.5 rounded font-medium ${dark ? "bg-slate-800 text-slate-400" : "bg-slate-100 text-slate-500"}`}>{p}</span>
                      ))}
                      {o.products.length > 2 && <span className={`text-xs ${dark ? "text-slate-500" : "text-slate-400"}`}>+{o.products.length - 2} more</span>}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`font-bold ${dark ? "text-white" : "text-slate-900"}`}>₹{o.total.toLocaleString()}</span>
                    <span className="text-xs font-bold px-3 py-1.5 rounded-full" style={{ color: STATUS_COLOR[o.status], background: `${STATUS_COLOR[o.status]}18` }}>{o.status}</span>
                    <select className={`text-xs px-2 py-1.5 rounded-lg border outline-none ${dark ? "bg-slate-800 border-slate-700 text-white" : "bg-white border-slate-200 text-slate-700"}`}>
                      <option>Update Status</option>
                      {["Processing","Shipped","Delivered","Cancelled"].map(s => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── CUSTOMERS TAB ── */}
        {activeTab === "customers" && (
          <div className={`rounded-2xl border ${dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
            <div className={`p-4 border-b ${dark ? "border-slate-800" : "border-slate-200"}`}>
              <span className={`font-bold ${dark ? "text-white" : "text-slate-900"}`}>Customers</span>
            </div>
            <div className="p-8 text-center">
              <div className="text-5xl mb-4">👥</div>
              <div className={`font-semibold mb-2 ${dark ? "text-white" : "text-slate-900"}`}>1,247 registered customers</div>
              <p className={`text-sm ${dark ? "text-slate-400" : "text-slate-500"}`}>Connect a backend to manage customer data, view purchase history, and send targeted campaigns.</p>
              <div className="grid grid-cols-3 gap-4 mt-6 max-w-sm mx-auto">
                {[["🆕","24","New Today"],["🔄","89","Active"],["⭐","4.8","Avg Rating"]].map(([icon, val, label]) => (
                  <div key={label} className={`p-4 rounded-xl ${dark ? "bg-slate-800" : "bg-slate-50"}`}>
                    <div className="text-2xl mb-1">{icon}</div>
                    <div className={`text-lg font-bold ${dark ? "text-white" : "text-slate-900"}`}>{val}</div>
                    <div className={`text-xs ${dark ? "text-slate-500" : "text-slate-400"}`}>{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
