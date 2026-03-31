"use client";

import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import * as VisuallyHidden from "@radix-ui/react-visually-hidden";
import { X, Lock, Mail, Key, ArrowRight, UserPlus } from "lucide-react";
import { WholesaleApplicationModal } from "./WholesaleApplicationModal";

export const WholesaleAuthModal = ({ children }: { children: React.ReactNode }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>{children}</Dialog.Trigger>
      <Dialog.Portal>
        {/* Overlay: High z-index to sit above the Product Modal. 
            We use z-130 (canonical) 
        */}
        <Dialog.Overlay className="fixed inset-0 z-130 bg-[#0A1128]/60 backdrop-blur-md animate-in fade-in duration-300" />
        
        <Dialog.Content 
          className="fixed left-1/2 top-1/2 z-131 w-[95vw] max-w-md -translate-x-1/2 -translate-y-1/2 overflow-hidden bg-white rounded-3xl shadow-2xl outline-none animate-in zoom-in-95 duration-300"
          /** * CRITICAL FIXES FOR NESTED MODALS:
           * 1. Prevent the "outside click" event from bubbling to the parent modal.
           * 2. Prevent focus loss from triggering parent closure.
           */
          onPointerDownOutside={(e) => e.preventDefault()}
          onInteractOutside={(e) => e.preventDefault()}
        >
          
          <VisuallyHidden.Root>
            <Dialog.Title>Wholesale Portal Login</Dialog.Title>
            <Dialog.Description>
              Login to your wholesale account or apply for a new retailer account.
            </Dialog.Description>
          </VisuallyHidden.Root>

          <div className="relative p-8 md:p-10">
            <Dialog.Close className="absolute right-6 top-6 text-gray-400 hover:text-[#0A1128] transition-colors focus:outline-none">
              <X size={20} />
            </Dialog.Close>

            {/* Header */}
            <div className="text-center mb-10">
              <div className="mx-auto w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center mb-4 text-[#C5A059]">
                <Lock size={24} strokeWidth={1.5} />
              </div>
              <h2 className="text-2xl font-light text-[#0A1128] uppercase tracking-tight">
                Wholesale <span className="italic">Portal</span>
              </h2>
              <p className="mt-2 text-[10px] text-gray-400 font-bold tracking-widest uppercase">
                Exclusive access for retailers
              </p>
            </div>

            {/* Login Inputs */}
            <div className="space-y-4">
              <div className="relative">
                <Mail className="absolute left-0 top-3 text-gray-300" size={16} />
                <input 
                  type="email" 
                  placeholder="Business Email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border-b border-gray-100 py-3 pl-8 text-sm focus:border-[#C5A059] outline-none transition-all placeholder:text-gray-300" 
                />
              </div>
              <div className="relative">
                <Key className="absolute left-0 top-3 text-gray-300" size={16} />
                <input 
                  type="password" 
                  placeholder="Password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border-b border-gray-100 py-3 pl-8 text-sm focus:border-[#C5A059] outline-none transition-all placeholder:text-gray-300" 
                />
              </div>
            </div>

            {/* Sign In Button */}
            <button className="mt-10 group flex w-full items-center justify-between bg-[#0A1128] p-5 text-[11px] font-bold uppercase tracking-[0.2em] text-white hover:bg-black transition-all shadow-xl shadow-[#0A1128]/10">
              <span>Sign In</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>

            {/* New Retailer Section */}
            <div className="mt-8 pt-8 border-t border-gray-50 flex flex-col space-y-4">
              <p className="text-[10px] text-center text-gray-400 font-bold uppercase tracking-widest">
                New Retailer?
              </p>
              
              <WholesaleApplicationModal>
                <button className="flex w-full items-center justify-center space-x-2 border border-gray-100 py-4 text-[10px] font-bold uppercase tracking-widest text-[#0A1128] hover:bg-gray-50 transition-all">
                  <UserPlus size={14} className="text-[#C5A059]" />
                  <span>Apply for Wholesale Access</span>
                </button>
              </WholesaleApplicationModal>
              
              <button className="text-[9px] text-center text-gray-300 uppercase tracking-widest hover:text-[#C5A059] transition-colors">
                Forgot Password?
              </button>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};