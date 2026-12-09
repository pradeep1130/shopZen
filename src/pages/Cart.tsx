import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

// ─── TYPES ───────────────────────────────────────────────────────────────────
type PaymentMethod = "cod" | "upi" | null;
type UpiApp = "phonepe" | "googlepay" | "paytm" | "other";
type Step = "cart" | "payment" | "processing" | "success";

// ─── UPI APPS ────────────────────────────────────────────────────────────────
const UPI_APPS = [
  { id: "phonepe",   label: "PhonePe",    emoji: "💜", color: "#6739B7", bg: "rgba(103,57,183,0.12)" },
  { id: "googlepay", label: "Google Pay", emoji: "🎨", color: "#4285F4", bg: "rgba(66,133,244,0.12)" },
  { id: "paytm",     label: "Paytm",      emoji: "💙", color: "#00BAF2", bg: "rgba(0,186,242,0.12)"  },
  { id: "other",     label: "Other UPI",  emoji: "📱", color: "#10B981", bg: "rgba(16,185,129,0.12)" },
];

// ─── PAYMENT PROCESSING SCREEN ────────────────────────────────────────────────
function ProcessingScreen({ dark, app, amount }: { dark: boolean; app: UpiApp | null; amount: number }) {
  const found = UPI_APPS.find(u => u.id === app);
  return (
    <div className={`min-h-screen flex items-center justify-center px-4 ${dark ? "bg-slate-950" : "bg-slate-50"}`}>
      <div className={`w-full max-w-sm p-8 rounded-2xl border text-center ${dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200 shadow-xl"}`}>
        <div className="text-5xl mb-4 animate-bounce">{found?.emoji ?? "💳"}</div>
        <h3 className={`text-lg font-bold mb-1 ${dark ? "text-white" : "text-slate-900"}`}>
          Processing Payment
        </h3>
        <p className={`text-sm mb-6 ${dark ? "text-slate-400" : "text-slate-500"}`}>
          {found ? `Opening ${found.label}...` : "Please wait..."}<br />
          <span className="font-semibold" style={{ color: found?.color ?? "#6366F1" }}>₹{amount.toLocaleString()}</span>
        </p>
        {/* Animated bar */}
        <div className={`h-2 rounded-full overflow-hidden mb-4 ${dark ? "bg-slate-800" : "bg-slate-100"}`}>
          <div className="h-full rounded-full" style={{ background: `linear-gradient(90deg, ${found?.color ?? "#6366F1"}, #22D3EE)`, animation: "fillBar 2s ease-out forwards" }} />
        </div>
        <p className={`text-xs ${dark ? "text-slate-500" : "text-slate-400"}`}>Do not press back or refresh</p>
        <style>{`@keyframes fillBar { from { width: 0% } to { width: 100% } }`}</style>
      </div>
    </div>
  );
}

// ─── SUCCESS SCREEN ───────────────────────────────────────────────────────────
function SuccessScreen({ dark, method, orderId, amount, navigate }: {
  dark: boolean; method: PaymentMethod; orderId: string; amount: number; navigate: (p: string) => void;
}) {
  return (
    <div className={`min-h-screen flex items-center justify-center px-4 ${dark ? "bg-slate-950" : "bg-slate-50"}`}>
      <div className={`w-full max-w-sm p-8 rounded-2xl border text-center ${dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200 shadow-xl"}`}>
        {/* Success ring */}
        <div className="relative w-20 h-20 mx-auto mb-5">
          <div className="w-20 h-20 rounded-full flex items-center justify-center text-4xl" style={{ background: "rgba(16,185,129,0.15)", border: "3px solid #10B981" }}>✅</div>
        </div>

        <h2 className={`text-xl font-bold mb-1 ${dark ? "text-white" : "text-slate-900"}`} style={{ fontFamily: "Space Grotesk,sans-serif" }}>
          {method === "cod" ? "Order Placed!" : "Payment Successful!"}
        </h2>
        <p className={`text-sm mb-5 ${dark ? "text-slate-400" : "text-slate-600"}`}>
          {method === "cod"
            ? "Your order is confirmed. Pay ₹" + amount.toLocaleString() + " on delivery."
            : "₹" + amount.toLocaleString() + " paid successfully."}
        </p>

        {/* Receipt box */}
        <div className={`p-4 rounded-xl mb-5 text-left space-y-2 ${dark ? "bg-slate-800" : "bg-slate-50"}`}>
          <div className="flex justify-between text-xs">
            <span className={dark ? "text-slate-400" : "text-slate-500"}>Order ID</span>
            <span className={`font-mono font-bold text-indigo-400`}>{orderId}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className={dark ? "text-slate-400" : "text-slate-500"}>Amount</span>
            <span className={`font-bold ${dark ? "text-white" : "text-slate-900"}`}>₹{amount.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className={dark ? "text-slate-400" : "text-slate-500"}>Payment</span>
            <span className={`font-bold ${method === "cod" ? "text-amber-400" : "text-green-400"}`}>
              {method === "cod" ? "Cash on Delivery" : "UPI"}
            </span>
          </div>
          <div className="flex justify-between text-xs">
            <span className={dark ? "text-slate-400" : "text-slate-500"}>Status</span>
            <span className="font-bold text-green-400">
              {method === "cod" ? "Confirmed" : "Paid"}
            </span>
          </div>
          <div className="flex justify-between text-xs">
            <span className={dark ? "text-slate-400" : "text-slate-500"}>Est. Delivery</span>
            <span className={`font-bold ${dark ? "text-white" : "text-slate-900"}`}>3–5 Business Days</span>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <button onClick={() => navigate("/orders")} className="w-full py-2.5 rounded-xl font-semibold text-white" style={{ background: "linear-gradient(135deg,#6366F1,#8B5CF6)" }}>
            Track My Order
          </button>
          <button onClick={() => navigate("/shop")} className={`w-full py-2.5 rounded-xl font-semibold text-sm border ${dark ? "border-slate-700 text-slate-300" : "border-slate-200 text-slate-700"}`}>
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── PAYMENT SCREEN ───────────────────────────────────────────────────────────
function PaymentScreen({
  dark, grandTotal, onBack, onConfirm,
}: {
  dark: boolean; grandTotal: number; onBack: () => void; onConfirm: (method: PaymentMethod, app: UpiApp | null, upiId: string) => void;
}) {
  const [method, setMethod] = useState<PaymentMethod>(null);
  const [upiApp, setUpiApp]  = useState<UpiApp | null>(null);
  const [upiId, setUpiId]    = useState("");
  const [upiError, setUpiError] = useState("");

  const validate = () => {
    if (!method) return false;
    if (method === "upi") {
      if (!upiApp) return false;
      if (!upiId.trim()) { setUpiError("Enter your UPI ID"); return false; }
      if (!/^[\w.\-]+@[\w]+$/.test(upiId)) { setUpiError("Invalid UPI ID (e.g. name@upi)"); return false; }
    }
    return true;
  };

  const handlePay = () => {
    if (!validate()) return;
    onConfirm(method, upiApp, upiId);
  };

  return (
    <div className={`min-h-screen ${dark ? "bg-slate-950" : "bg-slate-50"}`}>
      <div className="max-w-lg mx-auto px-4 py-8">
        <button onClick={onBack} className={`text-sm mb-6 flex items-center gap-1 ${dark ? "text-slate-400 hover:text-white" : "text-slate-500 hover:text-slate-900"}`}>
          ← Back to Cart
        </button>

        <h1 className={`text-2xl font-bold mb-6 ${dark ? "text-white" : "text-slate-900"}`} style={{ fontFamily: "Space Grotesk,sans-serif" }}>
          Choose Payment
        </h1>

        {/* ── Order summary strip ── */}
        <div className={`p-4 rounded-2xl border mb-6 flex justify-between items-center ${dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
          <div>
            <div className={`text-xs ${dark ? "text-slate-500" : "text-slate-400"}`}>Amount to Pay</div>
            <div className="text-2xl font-bold" style={{ fontFamily: "Space Grotesk,sans-serif", background: "linear-gradient(135deg,#6366F1,#22D3EE)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              ₹{grandTotal.toLocaleString()}
            </div>
          </div>
          <div className={`text-xs px-3 py-1.5 rounded-full font-bold ${dark ? "bg-green-500/10 text-green-400 border border-green-500/20" : "bg-green-50 text-green-600 border border-green-200"}`}>
            🔒 Secure Checkout
          </div>
        </div>

        {/* ── Method 1: Cash on Delivery ── */}
        <button
          onClick={() => setMethod("cod")}
          className={`w-full p-4 rounded-2xl border mb-3 text-left transition-all ${
            method === "cod"
              ? "border-indigo-500 ring-2 ring-indigo-500/30"
              : dark ? "border-slate-800 hover:border-slate-700 bg-slate-900" : "border-slate-200 hover:border-slate-300 bg-white"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl" style={{ background: "rgba(245,158,11,0.15)" }}>💵</div>
            <div className="flex-1">
              <div className={`font-semibold text-sm ${dark ? "text-white" : "text-slate-900"}`}>Cash on Delivery</div>
              <div className={`text-xs ${dark ? "text-slate-500" : "text-slate-400"}`}>Pay ₹{grandTotal.toLocaleString()} when your order arrives</div>
            </div>
            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${method === "cod" ? "border-indigo-500 bg-indigo-500" : dark ? "border-slate-600" : "border-slate-300"}`}>
              {method === "cod" && <div className="w-2 h-2 rounded-full bg-white" />}
            </div>
          </div>
          {method === "cod" && (
            <div className={`mt-3 pt-3 border-t text-xs ${dark ? "border-slate-800 text-slate-400" : "border-slate-100 text-slate-500"}`}>
              ℹ️ Have exact change ready. Our delivery partner cannot provide change above ₹500.
            </div>
          )}
        </button>

        {/* ── Method 2: UPI ── */}
        <button
          onClick={() => setMethod("upi")}
          className={`w-full p-4 rounded-2xl border mb-3 text-left transition-all ${
            method === "upi"
              ? "border-indigo-500 ring-2 ring-indigo-500/30"
              : dark ? "border-slate-800 hover:border-slate-700 bg-slate-900" : "border-slate-200 hover:border-slate-300 bg-white"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl" style={{ background: "rgba(99,102,241,0.15)" }}>📲</div>
            <div className="flex-1">
              <div className={`font-semibold text-sm ${dark ? "text-white" : "text-slate-900"}`}>UPI Payment</div>
              <div className={`text-xs ${dark ? "text-slate-500" : "text-slate-400"}`}>PhonePe · Google Pay · Paytm · Any UPI</div>
            </div>
            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${method === "upi" ? "border-indigo-500 bg-indigo-500" : dark ? "border-slate-600" : "border-slate-300"}`}>
              {method === "upi" && <div className="w-2 h-2 rounded-full bg-white" />}
            </div>
          </div>

          {/* UPI sub-options */}
          {method === "upi" && (
            <div className="mt-4 space-y-3" onClick={e => e.stopPropagation()}>
              {/* App selector */}
              <div className="grid grid-cols-4 gap-2">
                {UPI_APPS.map(app => (
                  <button
                    key={app.id}
                    onClick={() => setUpiApp(app.id as UpiApp)}
                    className={`p-2.5 rounded-xl border text-center transition-all ${
                      upiApp === app.id
                        ? "ring-2 scale-105"
                        : dark ? "border-slate-700 hover:border-slate-600" : "border-slate-200 hover:border-slate-300"
                    }`}
                    style={upiApp === app.id ? { borderColor: app.color, ringColor: app.color, background: app.bg } : { background: dark ? "rgba(255,255,255,0.03)" : "#F8FAFC" }}
                  >
                    <div className="text-2xl mb-1">{app.emoji}</div>
                    <div className="text-xs font-semibold" style={{ color: upiApp === app.id ? app.color : undefined, lineHeight: 1.2 }}
                      className={upiApp === app.id ? "" : dark ? "text-slate-400" : "text-slate-600"}>
                      {app.label}
                    </div>
                  </button>
                ))}
              </div>

              {/* UPI ID input */}
              {upiApp && (
                <div>
                  <label className={`block text-xs font-semibold mb-1.5 ${dark ? "text-slate-400" : "text-slate-600"}`}>
                    UPI ID
                  </label>
                  <input
                    type="text"
                    placeholder={`e.g. pradeep@${upiApp === "phonepe" ? "ybl" : upiApp === "googlepay" ? "okaxis" : upiApp === "paytm" ? "paytm" : "upi"}`}
                    value={upiId}
                    onChange={e => { setUpiId(e.target.value); setUpiError(""); }}
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 ${
                      upiError ? "border-red-500" : dark ? "border-slate-700" : "border-slate-200"
                    } ${dark ? "bg-slate-800 text-white placeholder-slate-500" : "bg-white text-slate-900"}`}
                  />
                  {upiError && <p className="mt-1 text-xs text-red-400">{upiError}</p>}
                  <p className={`mt-1 text-xs ${dark ? "text-slate-500" : "text-slate-400"}`}>
                    Enter the UPI ID linked to your {UPI_APPS.find(a => a.id === upiApp)?.label} account
                  </p>
                </div>
              )}
            </div>
          )}
        </button>

        {/* ── Pay button ── */}
        <button
          onClick={handlePay}
          disabled={!method}
          className="w-full py-3.5 rounded-xl font-semibold text-white transition-all hover:scale-[1.02] hover:shadow-lg hover:shadow-indigo-500/25 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 mt-2"
          style={{ background: "linear-gradient(135deg,#6366F1,#8B5CF6)" }}
        >
          {!method
            ? "Select a Payment Method"
            : method === "cod"
            ? `Confirm Order — ₹${grandTotal.toLocaleString()}`
            : `Pay ₹${grandTotal.toLocaleString()} via UPI`}
        </button>

        {/* Trust badges */}
        <div className="flex justify-center gap-6 mt-5">
          {[["🔒","256-bit SSL"],["✅","Secure Pay"],["🛡️","Buyer Protected"]].map(([icon, label]) => (
            <div key={label} className="flex items-center gap-1.5">
              <span className="text-sm">{icon}</span>
              <span className={`text-xs ${dark ? "text-slate-500" : "text-slate-400"}`}>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── CART PAGE ────────────────────────────────────────────────────────────────
export default function Cart() {
  const { dark } = useTheme();
  const { user } = useAuth();
  const { cart, remove, update, total, clear } = useCart();
  const navigate = useNavigate();

  const [step, setStep]         = useState<Step>("cart");
  const [coupon, setCoupon]     = useState("");
  const [couponOk, setCouponOk] = useState(false);
  const [orderId, setOrderId]   = useState("");
  const [paidMethod, setPaidMethod] = useState<PaymentMethod>(null);
  const [finalTotal, setFinalTotal] = useState(0);

  const delivery  = total >= 999 ? 0 : 49;
  const discount  = couponOk ? Math.round(total * 0.1) : 0;
  const tax       = Math.round((total - discount) * 0.18);
  const grandTotal = total - discount + delivery + tax;

  // Called from PaymentScreen
  const handleConfirmPayment = (method: PaymentMethod, app: UpiApp | null, upiId: string) => {
    if (method === "upi") {
      // Show processing for 2.5s
      setStep("processing");
      setTimeout(() => finishOrder(method), 2500);
    } else {
      finishOrder(method);
    }
  };

  const finishOrder = (method: PaymentMethod) => {
    const id = "ORD-" + Date.now();
    const orders = JSON.parse(localStorage.getItem("shopx_orders") || "[]");
    orders.unshift({
      id,
      date: new Date().toISOString().split("T")[0],
      items: cart.length,
      total: grandTotal,
      status: "Processing",
      products: cart.map(i => i.name),
      paymentMethod: method,
    });
    localStorage.setItem("shopx_orders", JSON.stringify(orders));
    setOrderId(id);
    setPaidMethod(method);
    setFinalTotal(grandTotal);
    clear();
    setStep("success");
  };

  // ── Screens ──
  if (step === "processing") return (
    <ProcessingScreen dark={dark} app={null} amount={grandTotal} />
  );

  if (step === "success") return (
    <SuccessScreen dark={dark} method={paidMethod} orderId={orderId} amount={finalTotal} navigate={navigate} />
  );

  if (step === "payment") return (
    <PaymentScreen
      dark={dark}
      grandTotal={grandTotal}
      onBack={() => setStep("cart")}
      onConfirm={handleConfirmPayment}
    />
  );

  // ── Empty cart ──
  if (cart.length === 0) return (
    <div className={`min-h-screen flex items-center justify-center px-4 ${dark ? "bg-slate-950" : "bg-slate-50"}`}>
      <div className="text-center">
        <div className="text-7xl mb-5">🛒</div>
        <h2 className={`text-xl font-bold mb-2 ${dark ? "text-white" : "text-slate-900"}`}>Your cart is empty</h2>
        <p className={`text-sm mb-6 ${dark ? "text-slate-400" : "text-slate-500"}`}>Looks like you haven't added anything yet.</p>
        <Link to="/shop" className="px-6 py-2.5 rounded-xl font-semibold text-white inline-block" style={{ background: "linear-gradient(135deg,#6366F1,#8B5CF6)" }}>
          Start Shopping
        </Link>
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen ${dark ? "bg-slate-950" : "bg-slate-50"}`}>
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className={`text-2xl font-bold mb-6 ${dark ? "text-white" : "text-slate-900"}`} style={{ fontFamily: "Space Grotesk,sans-serif" }}>
          Shopping Cart <span className={`text-base font-normal ${dark ? "text-slate-400" : "text-slate-500"}`}>({cart.length} items)</span>
        </h1>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* ── Cart items ── */}
          <div className="lg:col-span-2 space-y-3">
            {cart.map(item => (
              <div key={item.id} className={`p-4 rounded-2xl border flex gap-4 ${dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
                <div
                  onClick={() => navigate(`/product/${item.id}`)}
                  className={`w-20 h-20 rounded-xl flex items-center justify-center text-4xl flex-shrink-0 cursor-pointer hover:scale-105 transition-transform ${dark ? "bg-slate-800" : "bg-slate-50"}`}
                >{item.image}</div>

                <div className="flex-1 min-w-0">
                  <h3
                    onClick={() => navigate(`/product/${item.id}`)}
                    className={`font-semibold text-sm mb-1 cursor-pointer hover:text-indigo-400 transition-colors truncate ${dark ? "text-white" : "text-slate-900"}`}
                  >{item.name}</h3>
                  <div className={`text-xs mb-3 ${dark ? "text-slate-500" : "text-slate-400"}`}>{item.category} · ₹{item.price.toLocaleString()} each</div>

                  <div className="flex items-center justify-between">
                    {/* Qty controls */}
                    <div className={`flex items-center rounded-lg border ${dark ? "border-slate-700" : "border-slate-200"}`}>
                      <button onClick={() => update(item.id, item.qty - 1)} className={`px-3 py-1.5 font-bold text-lg transition-colors ${dark ? "text-slate-300 hover:bg-white/10" : "text-slate-700 hover:bg-slate-100"}`}>−</button>
                      <span className={`px-3 py-1.5 text-sm font-semibold min-w-[2.5rem] text-center ${dark ? "text-white" : "text-slate-900"}`}>{item.qty}</span>
                      <button onClick={() => update(item.id, item.qty + 1)} className={`px-3 py-1.5 font-bold text-lg transition-colors ${dark ? "text-slate-300 hover:bg-white/10" : "text-slate-700 hover:bg-slate-100"}`}>+</button>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className={`font-bold ${dark ? "text-white" : "text-slate-900"}`}>₹{(item.price * item.qty).toLocaleString()}</span>
                      <button onClick={() => remove(item.id)} className="w-7 h-7 rounded-lg flex items-center justify-center text-red-400 hover:bg-red-500/10 transition-colors">✕</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ── Order Summary ── */}
          <div>
            <div className={`p-6 rounded-2xl border ${dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"}`}>
              <h3 className={`font-bold text-base mb-5 ${dark ? "text-white" : "text-slate-900"}`}>Order Summary</h3>

              {/* Coupon */}
              <div className="flex gap-2 mb-2">
                <input
                  value={coupon}
                  onChange={e => setCoupon(e.target.value)}
                  placeholder="Coupon code"
                  className={`flex-1 px-3 py-2 rounded-lg border text-sm outline-none ${dark ? "bg-slate-800 border-slate-700 text-white placeholder-slate-500" : "bg-slate-50 border-slate-200 text-slate-900"}`}
                />
                <button
                  onClick={() => { if (coupon.toUpperCase() === "PRADEEP10") setCouponOk(true); }}
                  className="px-3 py-2 rounded-lg text-xs font-bold text-white whitespace-nowrap"
                  style={{ background: "linear-gradient(135deg,#6366F1,#8B5CF6)" }}
                >Apply</button>
              </div>
              {couponOk && <p className="text-xs text-green-400 mb-3">✓ PRADEEP10 — 10% discount applied!</p>}
              {coupon && coupon.toUpperCase() !== "PRADEEP10" && !couponOk && <p className="text-xs text-red-400 mb-3">Invalid code. Try PRADEEP10</p>}

              {/* Totals */}
              <div className="space-y-3 mb-4">
                {[
                  ["Subtotal",                   `₹${total.toLocaleString()}`],
                  ...(couponOk ? [["Coupon (10%)", `-₹${discount.toLocaleString()}`]] : []),
                  ["Delivery",                   delivery === 0 ? "FREE" : `₹${delivery}`],
                  ["GST (18%)",                  `₹${tax.toLocaleString()}`],
                ].map(([l, v]) => (
                  <div key={l} className="flex justify-between text-sm">
                    <span className={dark ? "text-slate-400" : "text-slate-500"}>{l}</span>
                    <span className={`font-medium ${v === "FREE" || (v as string).startsWith("-") ? "text-green-400" : dark ? "text-white" : "text-slate-900"}`}>{v}</span>
                  </div>
                ))}
              </div>

              <div className={`border-t pt-4 mb-5 ${dark ? "border-slate-800" : "border-slate-200"}`}>
                <div className="flex justify-between font-bold text-base">
                  <span className={dark ? "text-white" : "text-slate-900"}>Total</span>
                  <span style={{ color: "#6366F1" }}>₹{grandTotal.toLocaleString()}</span>
                </div>
              </div>

              {/* Checkout button */}
              <button
                onClick={() => { if (!user) { navigate("/login"); return; } setStep("payment"); }}
                className="w-full py-3 rounded-xl font-semibold text-white transition-all hover:scale-[1.02] hover:shadow-lg hover:shadow-indigo-500/25"
                style={{ background: "linear-gradient(135deg,#6366F1,#8B5CF6)" }}
              >
                {user ? "Proceed to Payment →" : "Login to Checkout →"}
              </button>

              {delivery === 0
                ? <p className="text-center text-xs text-green-400 mt-2">🚚 Free delivery applied!</p>
                : <p className={`text-center text-xs mt-2 ${dark ? "text-slate-500" : "text-slate-400"}`}>Add ₹{(999 - total).toLocaleString()} more for free delivery</p>
              }

              {/* Payment icons */}
              <div className={`mt-4 pt-4 border-t flex justify-center gap-3 ${dark ? "border-slate-800" : "border-slate-200"}`}>
                {[["💵","COD"],["💜","PhonePe"],["🎨","GPay"],["💙","Paytm"]].map(([icon, label]) => (
                  <div key={label} className="text-center">
                    <div className="text-lg">{icon}</div>
                    <div className={`text-xs ${dark ? "text-slate-600" : "text-slate-300"}`}>{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
