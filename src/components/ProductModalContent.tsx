"use client";

import { useState } from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import * as VisuallyHidden from "@radix-ui/react-visually-hidden";
import { X, Heart, Lock, Package, Truck, BarChart3, Check } from "lucide-react";
import { Product } from "@/types/store";
import { WholesaleAuthModal } from "./WholesaleAuthModal";

interface ProductModalContentProps {
  product: Product;
  onClose: () => void;
}

export const ProductModalContent = ({ product, onClose }: ProductModalContentProps) => {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(0);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 bg-white rounded-3xl overflow-hidden">
      <VisuallyHidden.Root>
        <Dialog.Title>{product.name}</Dialog.Title>
        <Dialog.Description>Wholesale details and specifications for {product.name}</Dialog.Description>
      </VisuallyHidden.Root>

      {/* Left: Image Section */}
      <div className="relative aspect-square md:aspect-auto bg-gray-50 min-h-125">
        <Image 
          src={product.image} 
          alt={product.name} 
          fill 
          className="object-cover" 
          priority
        />
        <div className="absolute left-6 top-6 flex flex-col gap-2">
          {product.isBestseller && (
            <span className="bg-[#C5A059] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-white">
              Bestseller
            </span>
          )}
          {product.isNew && (
            <span className="bg-[#0A1128] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#C5A059]">
              New Arrival
            </span>
          )}
        </div>
      </div>

      {/* Right: Info Section */}
      <div className="flex flex-col p-8 md:p-12 bg-white">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400">
            {product.cat}
          </span>
          <Dialog.Close className="p-2 text-[#0A1128] transition-colors hover:text-[#C5A059] focus:outline-none">
            <X size={20} strokeWidth={1.5} />
          </Dialog.Close>
        </div>

        <h2 className="mt-6 text-3xl font-light tracking-tight text-[#0A1128] md:text-4xl uppercase leading-tight">
          {product.name}
        </h2>
        
        <div className="mt-4 flex items-center space-x-2 text-[#C5A059]">
          <Lock size={16} />
          <span className="text-xs font-bold uppercase tracking-widest">Wholesale Access Only</span>
        </div>

        <p className="mt-6 text-sm leading-relaxed text-gray-500 font-light">
          {product.desc}
        </p>

        {/* Wholesale Stats Grid */}
        <div className="mt-8 grid grid-cols-3 gap-4 border-y border-gray-100 py-6">
          <div className="text-center">
            <div className="flex justify-center text-[#0A1128] mb-2"><Package size={18} strokeWidth={1.5} /></div>
            <p className="text-[9px] font-bold uppercase tracking-tighter text-gray-400">Min. Order</p>
            <p className="text-[11px] font-bold text-[#0A1128]">{product.moqPacks || "1 Pack"}</p>
          </div>
          <div className="text-center border-x border-gray-100">
            <div className="flex justify-center text-[#0A1128] mb-2"><Truck size={18} strokeWidth={1.5} /></div>
            <p className="text-[9px] font-bold uppercase tracking-tighter text-gray-400">Shipping</p>
            <p className="text-[11px] font-bold text-[#0A1128]">Ready</p>
          </div>
          <div className="text-center">
            <div className="flex justify-center text-[#0A1128] mb-2"><BarChart3 size={18} strokeWidth={1.5} /></div>
            <p className="text-[9px] font-bold uppercase tracking-tighter text-gray-400">Tier</p>
            <p className="text-[11px] font-bold text-[#C5A059]">Premium</p>
          </div>
        </div>

        {/* Color Selection */}
        <div className="mt-8">
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#0A1128] mb-4">
            Color: <span className="text-gray-400 font-medium">{product.colorNames[selectedColor]}</span>
          </p>
          <div className="flex flex-wrap gap-3">
            {product.colors.map((hex, index) => (
              <button
                key={`${hex}-${index}`}
                onClick={() => setSelectedColor(index)}
                className={`group relative h-8 w-8 rounded-full border-2 transition-all duration-300 ${
                  selectedColor === index ? "border-[#C5A059] scale-110" : "border-transparent hover:border-gray-200"
                }`}
                style={{ backgroundColor: hex }}
              >
                {selectedColor === index && (
                  <Check size={12} className="absolute inset-0 m-auto text-white drop-shadow-md" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-auto pt-10 space-y-3">
          {/* FIX: We do NOT call onClose here. 
            By letting the Product Modal stay open in the background, 
            the Auth Modal (which has a higher z-index) will layer 
            perfectly on top without being destroyed.
          */}
          <WholesaleAuthModal>
            <button 
              className="group flex w-full items-center justify-center space-x-3 bg-[#0A1128] py-4 text-[11px] font-bold uppercase tracking-[0.2em] text-white transition-all hover:bg-black active:scale-[0.98] shadow-xl shadow-[#0A1128]/10"
            >
              <Lock size={16} className="text-[#C5A059] group-hover:scale-110 transition-transform" />
              <span>Login to See Pricing</span>
            </button>
          </WholesaleAuthModal>
          
          <button className="w-full py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 hover:text-[#0A1128] transition-colors flex items-center justify-center space-x-2 group">
            <Heart size={14} className="group-hover:fill-[#0A1128] transition-all" />
            <span>Add to Wishlist</span>
          </button>
        </div>
      </div>
    </div>
  );
};