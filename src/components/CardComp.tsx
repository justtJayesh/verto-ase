"use client";

import Image from "next/image";
import React from "react";

interface CardCompProps {
  imageUrl: string;
  name: string;
  price: number;
  id: number;
  onAdd: (id: number) => void;
}

const CardComp = ({ id, name, price, imageUrl, onAdd }: CardCompProps) => {
  return (
    <div className="grid grid-cols-1 border border-neutral-200 md:grid-cols-2">
      <div className="order-1">
        <Image
          className="h-[90vh] w-full object-cover"
          src={imageUrl}
          alt="prod-image"
          width={300}
          height={500}
        />
      </div>
      <div className="order-2 flex flex-col items-center justify-center gap-8 px-12">
        <div className="w-full space-y-1 text-neutral-600">
          <p className="text-sm font-thin text-black">New</p>
          <p className="text-2xl font-light">{name}</p>
          <p className="text-xl font-light">₹ {price}.00</p>
        </div>
        <div className="h-px w-full bg-neutral-200" />
        <button
          onClick={() => onAdd(id)}
          className="w-full cursor-pointer border border-neutral-300 p-2 text-center text-sm font-light hover:text-neutral-400"
        >
          ADD
        </button>

        <div className="w-full space-y-2 text-sm font-light">
          <p>
            Short collared shirt with a flowing neckline and matching covered
            button. Long sleeves.
          </p>
          <br />
          <p>Product Measurements </p>
          <p>Composition, care & origin</p>
          <p>Check in-store availability</p>
          <p>SHIPPING, EXCHANGES AND RETURNS</p>
        </div>
      </div>
    </div>
  );
};

export default CardComp;
