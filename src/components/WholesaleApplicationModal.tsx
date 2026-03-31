"use client";

import { useState, useEffect } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import * as VisuallyHidden from "@radix-ui/react-visually-hidden";
import { X, ArrowLeft, Check, Loader2, Store, ShoppingBag, Globe, Tent, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type Step = 1 | 2 | 3 | 4;

export const WholesaleApplicationModal = ({ 
  children, 
  productName, 
  productPrice 
}: { 
  children: React.ReactNode;
  productName?: string;
  productPrice?: number;
}) => {
  const [step, setStep] = useState<Step>(1);
  const [formData, setFormData] = useState({ business: "", email: "", taxId: "", social: "" });
  const [isPending, setIsPending] = useState(false);
  const [loadingTasks, setLoadingTasks] = useState([false, false, false, false]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    if (step === 3) {
      const timers = [
        setTimeout(() => setLoadingTasks([true, false, false, false]), 600),
        setTimeout(() => setLoadingTasks([true, true, false, false]), 1500),
        setTimeout(() => setLoadingTasks([true, true, true, false]), 2400),
        setTimeout(() => {
          setLoadingTasks([true, true, true, true]);
          const pendingStatus = !formData.social && formData.taxId.length < 5;
          setIsPending(pendingStatus);
        }, 3300),
        setTimeout(() => setStep(4), 4000),
      ];
      return () => timers.forEach(clearTimeout);
    }
  }, [step, formData.social, formData.taxId]);

  return (
    <Dialog.Root onOpenChange={(open) => !open && setStep(1)}>
      <Dialog.Trigger asChild>{children}</Dialog.Trigger>

      <Dialog.Portal>
        {/* Overlay - z-150 to stay on top of the Auth Modal */}
        <Dialog.Overlay className="fixed inset-0 z-150 bg-[#0A1128]/40 backdrop-blur-sm animate-in fade-in duration-300" />
        
        <Dialog.Content 
          className="fixed left-1/2 top-1/2 z-151 w-[95vw] max-w-xl -translate-x-1/2 -translate-y-1/2 overflow-hidden bg-white rounded-3xl shadow-2xl outline-none animate-in zoom-in-95 duration-300"
          /** * CRITICAL: Prevents closing the underlying Auth and Product modals
           * when interacting with this third-tier application form.
           */
          onPointerDownOutside={(e) => e.preventDefault()}
          onInteractOutside={(e) => e.preventDefault()}
        >
          {/* Accessibility */}
          <VisuallyHidden.Root>
            <Dialog.Title>Wholesale Application Form</Dialog.Title>
            <Dialog.Description>Complete these 4 steps to apply for wholesale pricing access.</Dialog.Description>
          </VisuallyHidden.Root>
          
          {/* Progress Bar */}
          <div className="flex h-1.5 w-full bg-gray-100">
            {[1, 2, 3, 4].map((s) => (
              <div 
                key={s} 
                className={`h-full flex-1 transition-all duration-700 ${step >= s ? "bg-[#C5A059]" : "bg-transparent"}`} 
              />
            ))}
          </div>

          <div className="relative p-8 md:p-12">
            <Dialog.Close className="absolute right-6 top-6 text-gray-400 hover:text-[#0A1128] transition-colors focus:outline-none">
              <X size={20} />
            </Dialog.Close>

            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div key="s1" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#C5A059]">Step 1 of 4</span>
                  <h2 className="mt-2 text-3xl font-light text-[#0A1128]">What kind of <span className="italic text-[#C5A059]">store</span>?</h2>
                  <div className="mt-8 grid grid-cols-2 gap-4">
                    {[
                      { icon: <Store size={20} />, label: "Brick & Mortar" }, 
                      { icon: <ShoppingBag size={20} />, label: "Online Store" }, 
                      { icon: <Globe size={20} />, label: "Both" }, 
                      { icon: <Tent size={20} />, label: "Pop-Up" }
                    ].map((item) => (
                      <button 
                        key={item.label} 
                        onClick={() => setStep(2)} 
                        className="flex flex-col items-start p-5 border border-gray-100 rounded-2xl hover:border-[#C5A059] group transition-all"
                      >
                        <div className="text-[#0A1128] group-hover:text-[#C5A059] mb-4 transition-colors">{item.icon}</div>
                        <p className="text-[10px] font-bold text-[#0A1128] uppercase tracking-widest">{item.label}</p>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <div className="flex items-center space-x-2 mb-2">
                    <button onClick={() => setStep(1)} className="text-gray-400 hover:text-[#0A1128] transition-colors">
                      <ArrowLeft size={16} />
                    </button>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#C5A059]">Step 2 of 4</span>
                  </div>
                  <h2 className="text-3xl font-light text-[#0A1128]">Business <span className="italic text-[#C5A059]">Details</span></h2>
                  <div className="mt-8 space-y-5">
                    <input name="business" onChange={handleInputChange} placeholder="Business Name *" className="w-full border-b border-gray-200 py-3 text-sm focus:border-[#C5A059] outline-none transition-all placeholder:text-gray-300" />
                    <input name="email" onChange={handleInputChange} placeholder="Email *" className="w-full border-b border-gray-200 py-3 text-sm focus:border-[#C5A059] outline-none transition-all placeholder:text-gray-300" />
                    <input name="taxId" onChange={handleInputChange} placeholder="Tax ID / Resale ID *" className="w-full border-b border-gray-200 py-3 text-sm focus:border-[#C5A059] outline-none transition-all placeholder:text-gray-300" />
                    <input name="social" onChange={handleInputChange} placeholder="Instagram or Website (Optional)" className="w-full border-b border-gray-200 py-3 text-sm focus:border-[#C5A059] outline-none transition-all placeholder:text-gray-300" />
                  </div>
                  <button 
                    onClick={() => setStep(3)} 
                    className="mt-10 w-full bg-[#0A1128] py-5 text-[11px] font-bold uppercase tracking-[0.2em] text-white hover:bg-black transition-all shadow-xl shadow-[#0A1128]/10"
                  >
                    Verify My Business →
                  </button>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div key="s3" className="py-10 text-center">
                   <Loader2 className="mx-auto animate-spin text-[#C5A059] mb-8" size={48} strokeWidth={1.5} />
                   <h2 className="text-2xl font-light text-[#0A1128]">Verifying Account...</h2>
                   <div className="mt-10 max-w-xs mx-auto space-y-4 text-left">
                      {["Registration Status", "Tax ID Validation", "Retailer Check", "Setup Access"].map((t, i) => (
                        <div key={t} className={`flex items-center space-x-3 text-xs transition-colors duration-500 ${loadingTasks[i] ? "text-green-600" : "text-gray-300"}`}>
                          <Check size={14} className={`transition-opacity duration-500 ${loadingTasks[i] ? "opacity-100" : "opacity-0"}`} />
                          <span className="font-bold uppercase tracking-widest text-[9px]">{t}</span>
                        </div>
                      ))}
                   </div>
                </motion.div>
              )}

{step === 4 && (
  <motion.div key="s4" initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center">
    {isPending ? (
      <>
        <div className="mx-auto w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6">
          <Loader2 className="text-[#C5A059] animate-spin" size={32} />
        </div>
        <h2 className="text-3xl font-light text-[#0A1128]">Under Review</h2>
        <p className="mt-4 text-sm text-gray-500 font-light px-6">
          Expect an email at <span className="font-bold text-[#0A1128]">{formData.email || "your inbox"}</span> within 24 hours.
        </p>
        
        {/* FIXED: Added text-[#0A1128] to ensure visibility */}
        <Dialog.Close className="mt-10 w-full border border-gray-200 py-4 text-[11px] font-bold uppercase tracking-widest text-[#0A1128] hover:bg-gray-50 transition-colors">
          Got it
        </Dialog.Close>
      </>
    ) : (
      <>
        <div className="mx-auto w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-6 text-green-600">
          <Check size={40} />
        </div>
        <h2 className="text-3xl font-light text-[#0A1128]">Prices <span className="text-[#C5A059] italic">Unlocked</span></h2>
        
        <div className="mt-8 p-8 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Wholesale Quote</p>
          <h3 className="mt-2 text-sm font-bold text-[#0A1128] uppercase">{productName || "Selected Item"}</h3>
          <div className="mt-3 text-5xl font-black text-[#C5A059] tracking-tighter">
            ${productPrice || "???"}
          </div>
        </div>

        <Dialog.Close className="mt-10 flex w-full items-center justify-center space-x-2 bg-[#0A1128] py-5 text-[11px] font-bold uppercase tracking-[0.2em] text-white hover:bg-black transition-all shadow-xl shadow-[#0A1128]/10">
          <span>Continue Shopping</span>
          <ChevronRight size={14} />
        </Dialog.Close>
      </>
    )}
  </motion.div>
)}
            </AnimatePresence>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};