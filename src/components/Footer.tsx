import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

export default function Footer() {
  const { dark } = useTheme();
  return (
    <footer className={`border-t mt-auto ${dark ? "bg-slate-950 border-slate-800" : "bg-white border-slate-200"}`}>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="text-xl font-bold mb-3" style={{ fontFamily: "Space Grotesk,sans-serif" }}>
              <span className="text-indigo-500">Shop</span><span className={dark ? "text-white" : "text-slate-900"}>X</span>
            </div>
            <p className={`text-sm leading-relaxed ${dark ? "text-slate-400" : "text-slate-500"}`}>Your one-stop shop for everything. Quality products, unbeatable prices.</p>
            <div className="flex gap-3 mt-4">
              {["📘","🐦","📸","▶️"].map((icon, i) => (
                <button key={i} className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm transition-all hover:scale-110 ${dark ? "bg-slate-800 hover:bg-slate-700" : "bg-slate-100 hover:bg-slate-200"}`}>{icon}</button>
              ))}
            </div>
          </div>
          {[
            ["Quick Links", [["Home","/"],["Shop","/shop"],["Cart","/cart"],["Wishlist","/wishlist"],["Orders","/orders"]]],
            ["Categories", [["Electronics","/shop"],["Clothing","/shop"],["Books","/shop"],["Home","/shop"],["Sports","/shop"]]],
            ["Support", [["Help Centre","#"],["Track Order","#"],["Returns","#"],["Contact Us","#"],["FAQs","#"]]],
          ].map(([title, links]) => (
            <div key={title as string}>
              <div className={`font-bold text-sm mb-3 ${dark ? "text-white" : "text-slate-900"}`}>{title as string}</div>
              <div className="space-y-2">
                {(links as [string, string][]).map(([label, path]) => (
                  <Link key={label} to={path} className={`block text-sm transition-colors hover:text-indigo-400 ${dark ? "text-slate-400" : "text-slate-500"}`}>{label}</Link>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className={`border-t pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 ${dark ? "border-slate-800" : "border-slate-200"}`}>
          <p className={`text-xs ${dark ? "text-slate-500" : "text-slate-400"}`}>© {new Date().getFullYear()} ShopX. Built by Pradeep Kumar. All rights reserved.</p>
          <div className="flex gap-4">
            {["Privacy Policy","Terms of Service","Cookie Policy"].map(l => (
              <span key={l} className={`text-xs cursor-pointer hover:text-indigo-400 transition-colors ${dark ? "text-slate-500" : "text-slate-400"}`}>{l}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
