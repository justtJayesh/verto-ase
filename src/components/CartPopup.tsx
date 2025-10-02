"use client";
import { useCart } from "@/context/CartContext";
import { X, Minus, Plus, Trash2 } from "lucide-react";

import Image from "next/image";

interface CartPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartPopup = ({ isOpen, onClose }: CartPopupProps) => {
  const { cart, updateCart, removeFromCart } = useCart();

  if (!isOpen) return null;

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 z-40 bg-black/50" onClick={onClose} />

      {/* Popup */}
      <div className="fixed top-0 right-0 z-50 h-full w-full max-w-md bg-white shadow-2xl">
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-neutral-200 p-6">
            <h2 className="text-2xl font-light">Shopping Cart</h2>
            <button
              onClick={onClose}
              className="text-neutral-500 hover:text-neutral-800"
            >
              <X size={24} strokeWidth={1} />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-6">
            {cart.length === 0 ? (
              <div className="flex h-full items-center justify-center">
                <p className="text-neutral-500">Your cart is empty</p>
              </div>
            ) : (
              <div className="space-y-6">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 border-b border-neutral-100 pb-6"
                  >
                    <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden bg-neutral-100">
                      <Image
                        src={item.imageUrl || "/placeholder.svg"}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <h3 className="text-sm font-light">{item.name}</h3>
                        <p className="mt-1 text-sm text-neutral-600">
                          ₹ {item.price}.00
                        </p>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateCart(item.id, item.qty - 1)}
                            className="flex h-6 w-6 items-center justify-center border border-neutral-300 hover:bg-neutral-100"
                          >
                            <Minus size={12} strokeWidth={1} />
                          </button>
                          <span className="w-8 text-center text-sm">
                            {item.qty}
                          </span>
                          <button
                            onClick={() => updateCart(item.id, item.qty + 1)}
                            className="flex h-6 w-6 items-center justify-center border border-neutral-300 hover:bg-neutral-100"
                          >
                            <Plus size={12} strokeWidth={1} />
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-neutral-400 hover:text-red-500"
                        >
                          <Trash2 size={16} strokeWidth={1} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {cart.length > 0 && (
            <div className="border-t border-neutral-200 p-6">
              <div className="mb-4 flex items-center justify-between text-lg">
                <span className="font-light">Total</span>
                <span className="font-light">₹ {total}.00</span>
              </div>
              <button className="w-full bg-black py-3 text-center text-sm font-light text-white hover:bg-neutral-800">
                CHECKOUT
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CartPopup;
