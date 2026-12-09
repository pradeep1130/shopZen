import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { dark } = useTheme();
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!isLogin && !form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
    if (!form.password) e.password = "Password is required";
    else if (form.password.length < 6) e.password = "Password must be at least 6 characters";
    if (!isLogin && form.password !== form.confirm) e.confirm = "Passwords do not match";
    return e;
  };

  const handle = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    setTimeout(() => {
      if (isLogin) {
        if (login(form.email, form.password)) navigate("/");
        else setErrors({ submit: "Invalid email or password. Try admin@shopx.com / admin123" });
      } else {
        if (register(form.name, form.email, form.password)) navigate("/");
        else setErrors({ submit: "Email already registered. Please login instead." });
      }
      setLoading(false);
    }, 900);
  };

  const inputClass = (field: string) => `w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition-all focus:ring-2 ${errors[field] ? "border-red-500 focus:ring-red-500/20" : "focus:ring-indigo-500/30 focus:border-indigo-500"} ${dark ? "bg-slate-800 border-slate-700 text-white placeholder-slate-500" : "bg-slate-50 border-slate-200 text-slate-900 focus:bg-white"}`;

  return (
    <div className={`min-h-screen flex items-center justify-center px-4 py-10 ${dark ? "bg-slate-950" : "bg-slate-50"}`}>
      <div className={`w-full max-w-md p-8 rounded-2xl border ${dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200 shadow-xl shadow-slate-200/50"}`}>
        {/* Logo */}
        <div className="text-center mb-7">
          <Link to="/" className="text-3xl font-bold" style={{ fontFamily: "Space Grotesk,sans-serif" }}>
            <span className="text-indigo-500">Shop</span>
            <span className={dark ? "text-white" : "text-slate-900"}>X</span>
          </Link>
          <p className={`text-sm mt-1.5 ${dark ? "text-slate-400" : "text-slate-500"}`}>
            {isLogin ? "Welcome back! Please login." : "Create your ShopX account."}
          </p>
        </div>

        {/* Demo hint */}
        {isLogin && (
          <div className={`p-3 rounded-xl mb-5 text-xs ${dark ? "bg-indigo-500/10 border border-indigo-500/20 text-indigo-300" : "bg-indigo-50 border border-indigo-200 text-indigo-700"}`}>
            <strong>Demo Admin:</strong> admin@shopx.com / admin123<br />
            Or create a new account below ↓
          </div>
        )}

        {errors.submit && (
          <div className="p-3 rounded-xl mb-4 text-xs bg-red-500/10 border border-red-500/20 text-red-400">{errors.submit}</div>
        )}

        <form onSubmit={handle} className="space-y-4" noValidate>
          {!isLogin && (
            <div>
              <label className={`block text-xs font-semibold mb-1.5 ${dark ? "text-slate-400" : "text-slate-600"}`}>Full Name <span className="text-red-400">*</span></label>
              <input type="text" autoComplete="name" placeholder="Pradeep Kumar" className={inputClass("name")} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
            </div>
          )}

          <div>
            <label className={`block text-xs font-semibold mb-1.5 ${dark ? "text-slate-400" : "text-slate-600"}`}>Email <span className="text-red-400">*</span></label>
            <input type="email" autoComplete="email" placeholder="you@email.com" className={inputClass("email")} value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
            {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
          </div>

          <div>
            <label className={`block text-xs font-semibold mb-1.5 ${dark ? "text-slate-400" : "text-slate-600"}`}>Password <span className="text-red-400">*</span></label>
            <div className="relative">
              <input type={showPass ? "text" : "password"} autoComplete={isLogin ? "current-password" : "new-password"} placeholder="••••••••" className={inputClass("password")} value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
              <button type="button" onClick={() => setShowPass(!showPass)} className={`absolute right-3 top-1/2 -translate-y-1/2 text-xs ${dark ? "text-slate-500" : "text-slate-400"}`}>
                {showPass ? "Hide" : "Show"}
              </button>
            </div>
            {errors.password && <p className="mt-1 text-xs text-red-400">{errors.password}</p>}
          </div>

          {!isLogin && (
            <div>
              <label className={`block text-xs font-semibold mb-1.5 ${dark ? "text-slate-400" : "text-slate-600"}`}>Confirm Password <span className="text-red-400">*</span></label>
              <input type="password" placeholder="••••••••" className={inputClass("confirm")} value={form.confirm} onChange={e => setForm({ ...form, confirm: e.target.value })} />
              {errors.confirm && <p className="mt-1 text-xs text-red-400">{errors.confirm}</p>}
            </div>
          )}

          {isLogin && (
            <div className="text-right">
              <button type="button" className="text-xs text-indigo-400 hover:text-indigo-300">Forgot password?</button>
            </div>
          )}

          <button type="submit" disabled={loading}
            className="w-full py-3 rounded-xl font-semibold text-white transition-all hover:scale-[1.02] hover:shadow-lg hover:shadow-indigo-500/25 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            style={{ background: "linear-gradient(135deg,#6366F1,#8B5CF6)" }}>
            {loading
              ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Processing...</>
              : isLogin ? "Login to ShopX" : "Create Account"
            }
          </button>
        </form>

        <div className={`mt-5 pt-5 border-t text-center text-sm ${dark ? "border-slate-800 text-slate-500" : "border-slate-100 text-slate-400"}`}>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button onClick={() => { setIsLogin(!isLogin); setErrors({}); setForm({ name: "", email: "", password: "", confirm: "" }); }}
            className="text-indigo-500 font-semibold hover:text-indigo-400 transition-colors">
            {isLogin ? "Sign up free" : "Login"}
          </button>
        </div>
      </div>
    </div>
  );
}
