import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

export default function Navbar() {
  const { dark, toggle } = useTheme();
  const { user, logout } = useAuth();
  const { count } = useCart();
  const { wishlist } = useWishlist();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const navLink = (path: string, label: string) => (
    <Link to={path} onClick={() => setMenuOpen(false)}
      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${isActive(path) ? "text-indigo-500 bg-indigo-500/10" : dark ? "text-slate-300 hover:text-white hover:bg-white/10" : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"}`}>
      {label}
    </Link>
  );

  return (
    <nav className={`sticky top-0 z-50 border-b transition-all ${dark ? "bg-slate-950/95 border-slate-800 backdrop-blur-xl" : "bg-white/95 border-slate-200 backdrop-blur-xl shadow-sm"}`}>
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-xl font-bold tracking-tight" style={{ fontFamily: "Space Grotesk,sans-serif" }}>
          <span className="text-indigo-500">Shop</span>
          <span className={dark ? "text-white" : "text-slate-900"}>X</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLink("/", "Home")}
          {navLink("/shop", "Shop")}
          {user && navLink("/orders", "Orders")}
          {user?.role === "admin" && navLink("/admin", "Admin")}
        </div>

        {/* Right icons */}
        <div className="flex items-center gap-2">
          <button onClick={toggle} className={`p-2 rounded-lg text-lg transition-all ${dark ? "text-slate-300 hover:bg-white/10" : "text-slate-600 hover:bg-slate-100"}`} aria-label="Toggle theme">
            {dark ? "☀️" : "🌙"}
          </button>

          <Link to="/wishlist" className={`relative p-2 rounded-lg text-lg transition-all ${dark ? "text-slate-300 hover:bg-white/10" : "text-slate-600 hover:bg-slate-100"}`}>
            ♥
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-xs flex items-center justify-center">{wishlist.length}</span>
            )}
          </Link>

          <Link to="/cart" className={`relative p-2 rounded-lg text-lg transition-all ${dark ? "text-slate-300 hover:bg-white/10" : "text-slate-600 hover:bg-slate-100"}`}>
            🛒
            {count > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-indigo-500 rounded-full text-white text-xs flex items-center justify-center">{count}</span>
            )}
          </Link>

          {user ? (
            <div className="relative">
              <button onClick={() => setDropOpen(!dropOpen)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm font-medium border transition-all ${dark ? "border-slate-700 text-white hover:bg-white/10" : "border-slate-200 text-slate-700 hover:bg-slate-100"}`}>
                <span className="w-6 h-6 rounded-full bg-indigo-500 text-white text-xs flex items-center justify-center font-bold">{user.name[0]}</span>
                <span className="hidden sm:block">{user.name.split(" ")[0]}</span>
              </button>
              {dropOpen && (
                <div className={`absolute right-0 top-12 w-44 rounded-xl border shadow-xl py-1 z-50 ${dark ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`}>
                  <div className={`px-4 py-2 text-xs border-b ${dark ? "text-slate-500 border-slate-700" : "text-slate-400 border-slate-100"}`}>{user.email}</div>
                  <Link to="/orders" onClick={() => setDropOpen(false)} className={`flex items-center gap-2 px-4 py-2 text-sm transition-colors ${dark ? "text-slate-300 hover:bg-white/10" : "text-slate-700 hover:bg-slate-50"}`}>📦 My Orders</Link>
                  {user.role === "admin" && <Link to="/admin" onClick={() => setDropOpen(false)} className={`flex items-center gap-2 px-4 py-2 text-sm transition-colors ${dark ? "text-slate-300 hover:bg-white/10" : "text-slate-700 hover:bg-slate-50"}`}>⚙️ Admin Panel</Link>}
                  <button onClick={() => { logout(); setDropOpen(false); navigate("/"); }} className="w-full text-left flex items-center gap-2 px-4 py-2 text-sm text-red-400 hover:bg-red-500/10 transition-colors">🚪 Logout</button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all hover:scale-105 hover:shadow-lg hover:shadow-indigo-500/25" style={{ background: "linear-gradient(135deg,#6366F1,#8B5CF6)" }}>
              Login
            </Link>
          )}

          {/* Mobile menu button */}
          <button onClick={() => setMenuOpen(!menuOpen)} className={`md:hidden p-2 rounded-lg ${dark ? "text-white" : "text-slate-800"}`}>
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className={`md:hidden px-4 pb-4 pt-1 space-y-1 border-t ${dark ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-white"}`}>
          {navLink("/", "Home")}
          {navLink("/shop", "Shop")}
          {user && navLink("/orders", "My Orders")}
          {user?.role === "admin" && navLink("/admin", "Admin Panel")}
        </div>
      )}
    </nav>
  );
}
