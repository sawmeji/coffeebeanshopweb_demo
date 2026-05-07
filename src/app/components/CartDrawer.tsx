import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { X, Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";

export function CartDrawer() {
  const {
    cartItems,
    cartCount,
    subtotal,
    deliveryFee,
    total,
    isOpen,
    toggleCart,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();
  const [address, setAddress] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const estimatedDelivery = useMemo(() => {
    if (!cartItems.length) return "-";
    return "25-35 minutes";
  }, [cartItems.length]);

  const handleOrder = () => {
    if (!cartItems.length) return;
    setOrderPlaced(true);
    clearCart();
  };

  return (
    <div
      className={`fixed inset-0 z-50 transition-all duration-300 ${
        isOpen ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      <div
        className={`absolute inset-0 bg-black/40 transition-opacity ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
        onClick={toggleCart}
      />

      <motion.aside
        initial={{ x: "100%" }}
        animate={{ x: isOpen ? "0%" : "100%" }}
        className="absolute right-0 top-0 h-full w-full max-w-xl bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#F5F1EA] px-6 py-5">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-[#C1272D]">Your Cart</p>
            <h3 className="text-2xl font-semibold">{cartCount} items</h3>
          </div>
          <button
            onClick={toggleCart}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#EEE] text-[#111111] transition-colors hover:bg-[#DDD]"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="h-full overflow-y-auto px-6 py-6 pb-28">
          {orderPlaced ? (
            <div className="rounded-3xl border border-[#C1272D]/20 bg-[#FFEAEA] p-8 text-center">
              <p className="text-sm uppercase tracking-[0.2em] text-[#C1272D] mb-3">Order placed</p>
              <h4 className="text-2xl font-semibold mb-3">Thank you, {name || "Customer"}!</h4>
              <p className="text-sm text-[#4A4A4A] mb-4">
                Your order has been received and will arrive in {estimatedDelivery}.
              </p>
              <button
                onClick={() => setOrderPlaced(false)}
                className="rounded-full bg-[#C1272D] px-6 py-3 text-white transition-colors hover:bg-[#991A20]"
              >
                Continue shopping
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-4">
                {cartItems.length === 0 ? (
                  <div className="rounded-3xl border border-dashed border-[#C1272D]/30 bg-[#FFF2F1] p-8 text-center">
                    <p className="text-lg font-medium text-[#111111] mb-2">Your cart is empty</p>
                    <p className="text-sm text-[#8A1D20]">Add products to see order details here.</p>
                  </div>
                ) : (
                  cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-3xl border border-[#F5F1EA] p-4 shadow-sm"
                    >
                      <div className="flex items-center gap-4">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-20 w-20 rounded-3xl object-cover"
                        />
                        <div className="flex-1">
                          <p className="text-lg font-semibold text-[#111111]">{item.name}</p>
                          <p className="text-sm text-[#8A1D20] mb-2">${item.price.toFixed(2)}</p>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#F5F1EA] text-[#C1272D]"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-8 text-center text-sm">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#F5F1EA] text-[#C1272D]"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF2F1] text-[#C1272D] transition-colors hover:bg-[#FFEAEA]"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="mt-10 rounded-3xl border border-[#F5F1EA] bg-[#FFF2F1] p-6">
                <h4 className="text-lg font-semibold mb-4">Delivery & order info</h4>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-[#111111]">Full name</label>
                    <input
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      className="mt-2 w-full rounded-3xl border border-[#E6E6E6] bg-white px-4 py-3 text-sm outline-none focus:border-[#C1272D]"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-[#111111]">Address</label>
                    <input
                      value={address}
                      onChange={(event) => setAddress(event.target.value)}
                      className="mt-2 w-full rounded-3xl border border-[#E6E6E6] bg-white px-4 py-3 text-sm outline-none focus:border-[#C1272D]"
                      placeholder="Street, city, postal code"
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="text-sm font-medium text-[#111111]">Phone</label>
                      <input
                        value={phone}
                        onChange={(event) => setPhone(event.target.value)}
                        className="mt-2 w-full rounded-3xl border border-[#E6E6E6] bg-white px-4 py-3 text-sm outline-none focus:border-[#C1272D]"
                        placeholder="Phone number"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-[#111111]">Delivery time</label>
                      <p className="mt-2 rounded-3xl border border-[#E6E6E6] bg-white px-4 py-3 text-sm text-[#8A1D20]">
                        {estimatedDelivery}
                      </p>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-[#111111]">Order notes</label>
                    <textarea
                      value={notes}
                      onChange={(event) => setNotes(event.target.value)}
                      className="mt-2 h-24 w-full rounded-3xl border border-[#E6E6E6] bg-white px-4 py-3 text-sm outline-none focus:border-[#C1272D]"
                      placeholder="Any delivery or order details"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-10 rounded-3xl border border-[#F5F1EA] bg-white p-6">
                <div className="flex items-center justify-between text-sm text-[#8A1D20] mb-2">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between text-sm text-[#8A1D20] mb-2">
                  <span>Delivery fee</span>
                  <span>${deliveryFee.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between text-base font-semibold text-[#111111] mb-6">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <button
                  onClick={handleOrder}
                  disabled={cartItems.length === 0 || !address || !name || !phone}
                  className="w-full rounded-3xl bg-[#C1272D] px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#991A20] disabled:cursor-not-allowed disabled:bg-[#E6E6E6] disabled:text-[#8A1D20]"
                >
                  Place Order
                </button>
              </div>
            </>
          )}
        </div>
      </motion.aside>
    </div>
  );
}
