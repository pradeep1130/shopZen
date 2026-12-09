import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import { DEMO_ORDERS } from "../data/products";
import { Order } from "../types";

// ─── CONSTANTS ────────────────────────────────────────────────────────────────
const STATUS_COLOR: Record<string, string> = {
  Delivered: "#10B981", Shipped: "#6366F1", Processing: "#F59E0B", Cancelled: "#EF4444",
};
const STATUS_BG: Record<string, string> = {
  Delivered: "rgba(16,185,129,0.12)", Shipped: "rgba(99,102,241,0.12)",
  Processing: "rgba(245,158,11,0.12)", Cancelled: "rgba(239,68,68,0.12)",
};
const STATUS_ICON: Record<string, string> = {
  Delivered: "✅", Shipped: "🚚", Processing: "⏳", Cancelled: "❌",
};

// Tracking steps per status
function getTrackingSteps(status: string, date: string) {
  const d = new Date(date);
  const fmt = (offset: number) => {
    const nd = new Date(d); nd.setDate(nd.getDate() + offset);
    return nd.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  };
  const steps = [
    { icon: "📋", label: "Order Placed",       sub: `Placed on ${fmt(0)}`,             done: true  },
    { icon: "✅", label: "Order Confirmed",     sub: `Confirmed on ${fmt(0)}`,           done: true  },
    { icon: "📦", label: "Packed & Dispatched", sub: status !== "Processing" ? `Dispatched on ${fmt(1)}` : "Packing in progress...", done: status !== "Processing" },
    { icon: "🚚", label: "Out for Delivery",    sub: status === "Delivered" ? `Out for delivery on ${fmt(3)}` : status === "Shipped" ? `Expected ${fmt(2)}` : `Expected ${fmt(3)}`, done: status === "Delivered" },
    { icon: "🏠", label: "Delivered",           sub: status === "Delivered" ? `Delivered on ${fmt(4)}` : `Expected by ${fmt(5)}`, done: status === "Delivered" },
  ];
  return steps;
}

// ─── TRACKING MODAL ───────────────────────────────────────────────────────────
function TrackingModal({ dark, order, onClose }: { dark: boolean; order: Order; onClose: () => void }) {
  const steps = getTrackingSteps(order.status, order.date);
  const doneCount = steps.filter(s => s.done).length;
  const pct = Math.round((doneCount / steps.length) * 100);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className={`relative w-full max-w-md rounded-2xl border shadow-2xl overflow-hidden ${dark ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`}>
        {/* Header */}
        <div className="p-5 border-b flex items-start justify-between" style={{ borderColor: dark ? "#1E293B" : "#F1F5F9" }}>
          <div>
            <h3 className={`font-bold text-base ${dark ? "text-white" : "text-slate-900"}`} style={{ fontFamily: "Space Grotesk,sans-serif" }}>
              Track Order
            </h3>
            <p className={`text-xs mt-0.5 font-mono ${dark ? "text-indigo-400" : "text-indigo-600"}`}>{order.id}</p>
          </div>
          <button onClick={onClose} className={`w-7 h-7 rounded-lg flex items-center justify-center text-sm transition-colors ${dark ? "text-slate-400 hover:bg-white/10" : "text-slate-500 hover:bg-slate-100"}`}>✕</button>
        </div>

        {/* Progress bar */}
        <div className="px-5 py-4">
          <div className="flex justify-between text-xs mb-2">
            <span className={dark ? "text-slate-400" : "text-slate-500"}>Progress</span>
            <span className="font-bold" style={{ color: STATUS_COLOR[order.status] }}>{pct}% Complete</span>
          </div>
          <div className={`h-2.5 rounded-full overflow-hidden ${dark ? "bg-slate-800" : "bg-slate-100"}`}>
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{ width: `${pct}%`, background: order.status === "Cancelled" ? "#EF4444" : "linear-gradient(90deg,#6366F1,#22D3EE)" }}
            />
          </div>
        </div>

        {/* Status badge */}
        <div className="px-5 pb-3">
          <span
            className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full"
            style={{ color: STATUS_COLOR[order.status], background: STATUS_BG[order.status] }}
          >
            {STATUS_ICON[order.status]} {order.status}
          </span>
        </div>

        {/* Steps */}
        <div className="px-5 pb-5">
          {order.status === "Cancelled" ? (
            <div className={`p-4 rounded-xl border text-sm ${dark ? "bg-red-500/10 border-red-500/20 text-red-400" : "bg-red-50 border-red-200 text-red-600"}`}>
              ❌ This order was cancelled. Refund will be credited within 5–7 business days.
            </div>
          ) : (
            <div className="relative">
              {/* Vertical connecting line */}
              <div className={`absolute left-4 top-4 bottom-4 w-0.5 ${dark ? "bg-slate-800" : "bg-slate-200"}`} />

              <div className="space-y-4">
                {steps.map((step, i) => (
                  <div key={i} className="flex items-start gap-4 relative">
                    {/* Step icon */}
                    <div
                      className={`relative z-10 w-9 h-9 rounded-full flex items-center justify-center text-lg flex-shrink-0 border-2 transition-all ${
                        step.done
                          ? "border-indigo-500 bg-indigo-500/20"
                          : dark ? "border-slate-700 bg-slate-900" : "border-slate-200 bg-white"
                      }`}
                    >
                      {step.done ? "✅" : <span className={dark ? "text-slate-500" : "text-slate-300"}>{step.icon}</span>}
                    </div>

                    {/* Step text */}
                    <div className="flex-1 pt-1">
                      <div className={`text-sm font-semibold ${step.done ? (dark ? "text-white" : "text-slate-900") : (dark ? "text-slate-500" : "text-slate-400")}`}>
                        {step.label}
                      </div>
                      <div className={`text-xs mt-0.5 ${step.done ? (dark ? "text-slate-400" : "text-slate-500") : (dark ? "text-slate-600" : "text-slate-300")}`}>
                        {step.sub}
                      </div>
                    </div>

                    {/* Done checkmark */}
                    {step.done && (
                      <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-green-400 text-xs">✓</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className={`px-5 py-4 border-t ${dark ? "border-slate-800 bg-slate-900/50" : "border-slate-100 bg-slate-50"}`}>
          <div className="flex items-center justify-between text-xs">
            <span className={dark ? "text-slate-500" : "text-slate-400"}>Need help?</span>
            <button className="font-semibold text-indigo-400 hover:text-indigo-300 transition-colors">Contact Support →</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── CONFIRM MODAL ────────────────────────────────────────────────────────────
function ConfirmModal({ dark, orderId, onConfirm, onClose }: {
  dark: boolean; orderId: string; onConfirm: () => void; onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className={`relative w-full max-w-sm rounded-2xl border p-6 shadow-2xl ${dark ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`}>
        <div className="w-14 h-14 rounded-full flex items-center justify-center text-3xl mx-auto mb-4 bg-red-500/15">🚫</div>
        <h3 className={`text-lg font-bold text-center mb-1 ${dark ? "text-white" : "text-slate-900"}`}>Cancel Order?</h3>
        <p className={`text-sm text-center mb-1 ${dark ? "text-slate-400" : "text-slate-600"}`}>Are you sure you want to cancel</p>
        <p className="text-center font-bold text-sm text-indigo-400 mb-4">{orderId}</p>
        <div className={`p-3 rounded-xl mb-5 text-xs ${dark ? "bg-amber-500/10 border border-amber-500/20 text-amber-400" : "bg-amber-50 border border-amber-200 text-amber-700"}`}>
          ⚠️ This action cannot be undone. Refund will be processed within 5–7 business days.
        </div>
        <div className="flex gap-3">
          <button onClick={onClose} className={`flex-1 py-2.5 rounded-xl font-semibold text-sm border transition-all hover:scale-[1.02] ${dark ? "border-slate-700 text-slate-300 hover:bg-white/10" : "border-slate-200 text-slate-700 hover:bg-slate-100"}`}>
            Keep Order
          </button>
          <button onClick={onConfirm} className="flex-1 py-2.5 rounded-xl font-semibold text-sm text-white transition-all hover:scale-[1.02] hover:shadow-lg hover:shadow-red-500/25" style={{ background: "linear-gradient(135deg,#EF4444,#DC2626)" }}>
            Yes, Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── ORDERS PAGE ──────────────────────────────────────────────────────────────
export default function Orders() {
  const { dark } = useTheme();
  const { user } = useAuth();
  const navigate  = useNavigate();

  const [trackingOrder,  setTrackingOrder]  = useState<Order | null>(null);
  const [confirmOrderId, setConfirmOrderId] = useState<string | null>(null);
  const [orders, setOrders] = useState<Order[]>(() => {
    try { return JSON.parse(localStorage.getItem("shopx_orders") || "[]"); } catch { return []; }
  });

  const cancelOrder = (orderId: string) => {
    const updated = orders.map(o => o.id === orderId ? { ...o, status: "Cancelled" as const } : o);
    setOrders(updated);
    localStorage.setItem("shopx_orders", JSON.stringify(updated));
    setConfirmOrderId(null);
  };

  if (!user) return (
    <div className={`min-h-screen flex items-center justify-center px-4 ${dark ? "bg-slate-950" : "bg-slate-50"}`}>
      <div className="text-center">
        <div className="text-6xl mb-4">🔒</div>
        <h2 className={`text-xl font-bold mb-2 ${dark ? "text-white" : "text-slate-900"}`}>Login to view orders</h2>
        <p className={`text-sm mb-5 ${dark ? "text-slate-400" : "text-slate-500"}`}>Please login to see your order history.</p>
        <button onClick={() => navigate("/login")} className="px-6 py-2.5 rounded-xl font-semibold text-white" style={{ background: "linear-gradient(135deg,#6366F1,#8B5CF6)" }}>Login</button>
      </div>
    </div>
  );

  const allOrders: Order[] = [...orders, ...DEMO_ORDERS];

  return (
    <div className={`min-h-screen ${dark ? "bg-slate-950" : "bg-slate-50"}`}>

      {/* Modals */}
      {trackingOrder && (
        <TrackingModal dark={dark} order={trackingOrder} onClose={() => setTrackingOrder(null)} />
      )}
      {confirmOrderId && (
        <ConfirmModal
          dark={dark}
          orderId={confirmOrderId}
          onConfirm={() => cancelOrder(confirmOrderId)}
          onClose={() => setConfirmOrderId(null)}
        />
      )}

      <div className="max-w-3xl mx-auto px-4 py-8">
        <h1 className={`text-2xl font-bold mb-2 ${dark ? "text-white" : "text-slate-900"}`} style={{ fontFamily: "Space Grotesk,sans-serif" }}>
          My Orders
        </h1>
        <p className={`text-sm mb-6 ${dark ? "text-slate-400" : "text-slate-500"}`}>{allOrders.length} orders placed</p>

        {allOrders.length === 0 ? (
          <div className={`text-center py-20 rounded-2xl border ${dark ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"}`}>
            <div className="text-5xl mb-4">📦</div>
            <h2 className={`text-lg font-bold mb-2 ${dark ? "text-white" : "text-slate-900"}`}>No orders yet</h2>
            <button onClick={() => navigate("/shop")} className="mt-3 px-6 py-2.5 rounded-xl font-semibold text-white" style={{ background: "linear-gradient(135deg,#6366F1,#8B5CF6)" }}>
              Start Shopping
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {allOrders.map(order => (
              <div
                key={order.id}
                className={`p-5 rounded-2xl border transition-all hover:shadow-md ${
                  order.status === "Cancelled"
                    ? dark ? "bg-slate-900/50 border-red-500/20 opacity-75" : "bg-red-50/50 border-red-200 opacity-80"
                    : dark ? "bg-slate-900 border-slate-800 hover:border-slate-700" : "bg-white border-slate-200 hover:border-slate-300"
                }`}
              >
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <div className={`font-bold text-sm font-mono ${dark ? "text-white" : "text-slate-900"}`}>{order.id}</div>
                    <div className={`text-xs mt-0.5 ${dark ? "text-slate-500" : "text-slate-400"}`}>
                      Placed on {order.date} · {order.items} item{order.items > 1 ? "s" : ""}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-base font-bold ${dark ? "text-white" : "text-slate-900"}`}>₹{order.total.toLocaleString()}</span>
                    <span className="text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1"
                      style={{ color: STATUS_COLOR[order.status], background: STATUS_BG[order.status] }}>
                      {STATUS_ICON[order.status]} {order.status}
                    </span>
                  </div>
                </div>

                {/* Products */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {order.products.map((p, i) => (
                    <span key={i} className={`text-xs px-2.5 py-1 rounded-lg font-medium ${dark ? "bg-slate-800 text-slate-300" : "bg-slate-100 text-slate-600"}`}>{p}</span>
                  ))}
                </div>

                {/* Progress bar (not for cancelled) */}
                {order.status !== "Cancelled" && (
                  <div className="mb-4">
                    <div className="flex justify-between text-xs mb-1.5">
                      {["Processing", "Shipped", "Delivered"].map(s => (
                        <span key={s} className={`font-medium ${
                          s === order.status || order.status === "Delivered" || (s === "Processing" && order.status === "Shipped")
                            ? "text-indigo-400" : dark ? "text-slate-600" : "text-slate-300"
                        }`}>{s}</span>
                      ))}
                    </div>
                    <div className={`h-1.5 rounded-full overflow-hidden ${dark ? "bg-slate-800" : "bg-slate-200"}`}>
                      <div className="h-full rounded-full transition-all duration-500" style={{
                        background: "linear-gradient(90deg,#6366F1,#22D3EE)",
                        width: order.status === "Processing" ? "15%" : order.status === "Shipped" ? "60%" : "100%",
                      }} />
                    </div>
                  </div>
                )}

                {/* Cancelled notice */}
                {order.status === "Cancelled" && (
                  <div className={`p-3 rounded-xl mb-4 text-xs flex items-center gap-2 ${dark ? "bg-red-500/10 border border-red-500/20 text-red-400" : "bg-red-50 border border-red-200 text-red-600"}`}>
                    ❌ Order cancelled. Refund will be processed within 5–7 business days.
                  </div>
                )}

                {/* Actions */}
                <div className="flex flex-wrap gap-2">
                  {/* Track order */}
                  {order.status !== "Cancelled" && (
                    <button
                      onClick={() => setTrackingOrder(order)}
                      className="text-xs px-3 py-1.5 rounded-lg font-semibold text-white transition-all hover:scale-105"
                      style={{ background: "linear-gradient(135deg,#6366F1,#8B5CF6)" }}
                    >
                      📍 Track Order
                    </button>
                  )}

                  <button className={`text-xs px-3 py-1.5 rounded-lg font-medium border transition-colors ${dark ? "border-slate-700 text-slate-400 hover:border-indigo-500/40 hover:text-indigo-400" : "border-slate-200 text-slate-600 hover:border-indigo-200 hover:text-indigo-600"}`}>
                    View Details
                  </button>

                  {order.status === "Delivered" && (
                    <button className={`text-xs px-3 py-1.5 rounded-lg font-medium border transition-colors ${dark ? "border-amber-500/30 text-amber-400 hover:bg-amber-500/10" : "border-amber-200 text-amber-600 hover:bg-amber-50"}`}>
                      ⭐ Write Review
                    </button>
                  )}

                  {order.status === "Processing" && orders.some(o => o.id === order.id) && (
                    <button
                      onClick={() => setConfirmOrderId(order.id)}
                      className={`text-xs px-3 py-1.5 rounded-lg font-medium border transition-all hover:scale-105 ${dark ? "border-red-500/30 text-red-400 hover:bg-red-500/10" : "border-red-200 text-red-500 hover:bg-red-50"}`}
                    >
                      🚫 Cancel Order
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
