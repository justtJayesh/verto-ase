"use client";

import React, { useState } from "react";
import { Container } from "./Container";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import CartPopup from "./CartPopup";

const Navbar = () => {
  const { cartCount } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);
  return (
    <>
      <div className="h-[10vh] w-full">
        <Container className="flex h-full items-center justify-between pr-8">
          <div className="w-fit">
            <h1 className="text-5xl font-bold tracking-tighter">
              <i>T</i>DFG*
            </h1>
          </div>
          <div className="relative p-2">
            <button
              onClick={() => setIsCartOpen(true)}
              className="cursor-pointer text-neutral-500 hover:text-neutral-800"
            >
              <ShoppingCart strokeWidth={1} size={30} />
            </button>

            <div className="bg-lime-200 absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full text-sm text-black">
              <span>{cartCount}</span>
            </div>
          </div>
        </Container>
      </div>

      <CartPopup isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};

export default Navbar;
