"use client";

import { useState } from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { Lock, ChevronRight } from "lucide-react";
import { Product } from "@/types/store";
import { ProductModalContent } from "./ProductModalContent";

export const ProductCard = ({ product }: { product: Product }) => {
  // Controlled state to allow manual closing from children
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
      {/* --- CARD TRIGGER --- */}
      <Dialog.Trigger asChild>
        <div className="group relative cursor-pointer bg-white transition-all hover:shadow-2xl hover:shadow-[#0A1128]/5 rounded-2xl border border-transparent hover:border-gray-100 overflow-hidden">
          
          {/* Image Container */}
          <div className="relative aspect-3/4 overflow-hidden bg-gray-50">
            {/* Badges */}
            <div className="absolute left-3 top-3 z-10 flex flex-col gap-2">
              {product.isNew && (
                <span className="bg-[#0A1128] px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.2em] text-[#C5A059] rounded-sm">
                  New
                </span>
              )}
              {product.isBestseller && (
                <span className="bg-[#C5A059] px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.2em] text-white rounded-sm">
                  Bestseller
                </span>
              )}
            </div>

            {/* Unlock Price Tag */}
            <div className="absolute right-3 top-3 z-10 flex items-center space-x-1 bg-white/90 backdrop-blur-md px-2 py-1 rounded-full border border-gray-100 shadow-sm">
              <Lock size={10} className="text-[#0A1128]" />
              <span className="text-[8px] font-black uppercase tracking-tighter text-[#0A1128]">Unlock Price</span>
            </div>
            
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
            />
          </div>
          
          {/* Product Info */}
          <div className="p-5">
            <p className="text-[9px] text-gray-400 font-bold uppercase tracking-[0.2em] mb-1">
              {product.cat}
            </p>
            <h3 className="text-sm font-bold text-[#0A1128] tracking-tight uppercase leading-tight mb-2">
              {product.name}
            </h3>
            <p className="text-[11px] text-gray-500 font-light leading-relaxed line-clamp-2 mb-4">
              {product.desc}
            </p>

            {/* Wholesale Footer */}
            <div className="flex items-center justify-between border-t border-gray-50 pt-4 mt-2 group/btn">
              <div className="flex flex-col">
                <span className="text-[8px] font-bold text-gray-400 uppercase tracking-widest">Wholesale Price</span>
                <div className="flex items-center space-x-1">
                  <Lock size={12} className="text-[#C5A059]" />
                  <span className="text-xs font-bold text-[#0A1128] uppercase tracking-tighter">Unlock</span>
                </div>
              </div>
              <div className="bg-[#F5F5F5] text-gray-400 p-2 rounded-full group-hover/btn:bg-[#C5A059] group-hover/btn:text-white transition-colors">
                <ChevronRight size={14} />
              </div>
            </div>
          </div>
        </div>
      </Dialog.Trigger>

      {/* --- MODAL --- */}
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-110 bg-[#0A1128]/20 backdrop-blur-[2px] transition-all animate-in fade-in duration-500" />
        
        <Dialog.Content className="fixed left-1/2 top-1/2 z-111 w-[95vw] max-w-4xl max-h-[90vh] -translate-x-1/2 -translate-y-1/2 overflow-hidden bg-white rounded-3xl shadow-2xl shadow-[#0A1128]/20 outline-none animate-in zoom-in-95 duration-500">
          <div className="overflow-y-auto max-h-[90vh] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-[#C5A059] [&::-webkit-scrollbar-track]:bg-gray-50">
            {/* Pass setOpen(false) as a prop to close this modal 
                when the Login/Pricing modal is triggered 
            */}
            <ProductModalContent 
              product={product} 
              onClose={() => setIsOpen(false)} 
            />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};