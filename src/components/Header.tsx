"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import * as VisuallyHidden from "@radix-ui/react-visually-hidden";
import { Search, ChevronDown, Lock, X, MessageCircle, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Data & Types
import { PRODUCTS } from "@/data/products";
import { Product } from "@/types/store";

// Components
import { ProductModalContent } from "./ProductModalContent";
import { WholesaleAuthModal } from "./WholesaleAuthModal";
import { WholesaleApplicationModal } from "./WholesaleApplicationModal";

const catalogData = [
  {
    title: "WOMEN'S",
    links: [
      { name: "All Women's", href: "/category/women" },
      { name: "Wide Leg", href: "/category/women?fit=wide", badge: "Hot", badgeColor: "bg-red-500" },
      { name: "Flare & Bootcut", href: "/category/women?fit=flare" },
      { name: "Straight", href: "/category/women?fit=straight" },
      { name: "Plus Size", href: "/category/women?size=plus" },
      { name: "Embellished", href: "/category/women?style=embellished", badge: "New", badgeColor: "bg-[#0A1128]" },
    ],
  },
  {
    title: "MEN'S",
    links: [
      { name: "All Men's", href: "/category/men" },
      { name: "Slim & Straight", href: "/category/men?fit=slim" },
      { name: "Baggy & Relaxed", href: "/category/men?fit=baggy", badge: "Hot", badgeColor: "bg-red-500" },
      { name: "Cropped", href: "/category/men?fit=cropped" },
      { name: "Dark Wash", href: "/category/men?wash=dark" },
    ],
  },
  {
    title: "KIDS'",
    links: [
      { name: "All Kids'", href: "/category/kids" },
      { name: "Boys", href: "/category/kids/boys" },
      { name: "Girls", href: "/category/kids/girls" },
      { name: "Toddler (2T-4T)", href: "/category/kids/toddler" },
      { name: "Wide Leg", href: "/category/kids?fit=wide", badge: "New", badgeColor: "bg-[#0A1128]" },
    ],
  },
  {
    title: "OUTERWEAR",
    links: [
      { name: "All Outerwear", href: "/category/outerwear" },
      { name: "Denim Jackets", href: "/category/outerwear/denim-jackets", badge: "New", badgeColor: "bg-[#0A1128]" },
      { name: "Vests & Overshirts", href: "/category/outerwear/vests" },
      { name: "Women's Coats", href: "/category/outerwear/women" },
      { name: "Men's Jackets", href: "/category/outerwear/men" },
    ],
  },
];

const Header = () => {
  const [isCatalogOpen, setIsCatalogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  const searchRef = useRef<HTMLDivElement>(null);

  const filteredResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return PRODUCTS.filter((p: Product) => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.cat.toLowerCase().includes(searchQuery.toLowerCase())
    ).slice(0, 6);
  }, [searchQuery]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const showSearchDropdown = isSearchFocused && searchQuery.length > 0;

  return (
    <>
      {/* Search Blur Overlay */}
      <AnimatePresence>
        {showSearchDropdown && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-[#0A1128]/10 backdrop-blur-md pointer-events-none"
          />
        )}
      </AnimatePresence>

      <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-100">
        <div className="bg-[#0A1128] py-2.5 text-center text-[10px] font-bold uppercase tracking-[0.3em] text-[#C5A059]">
        RESTOCK ALERT: THE SOVEREIGN WIDE LEG IS BACK
        </div>

        <div className="container mx-auto flex h-20 items-center px-6 lg:px-10">
          
          {/* Logo */}
          <div className="shrink-0 mr-12">
            <Link href="/">
           <Image 
  src="/logo/dropouts.png" 
  alt="DROPOUTS" 
width={220} 
height={50} 
className="h-14 w-auto object-contain"
  priority 
/>
            </Link>
          </div>

          {/* Search Engine */}
          <div className="relative grow max-w-md hidden lg:block z-60" ref={searchRef}>
            <div className="relative group">
              <Search className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${isSearchFocused ? 'text-[#0A1128]' : 'text-gray-400'}`} size={16} />
              <input 
                type="text" 
                placeholder="Search styles..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                className="w-full bg-[#F5F5F5] rounded-full py-2.5 pl-12 pr-10 text-[12px] font-bold text-[#0A1128] placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-[#C5A059]/20 transition-all"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black">
                  <X size={14} />
                </button>
              )}
            </div>

            <AnimatePresence>
              {showSearchDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute left-0 right-0 top-full mt-3 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden"
                >
                  <div className="max-h-112 overflow-y-auto">
                    {filteredResults.length > 0 ? (
                      filteredResults.map((product: Product) => (
                        <div 
                          key={product.id}
                          onClick={() => setSelectedProduct(product)}
                          className="flex items-center justify-between p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer group"
                        >
                          <div className="flex items-center space-x-4">
                            <div className="relative h-14 w-11 shrink-0 overflow-hidden bg-gray-100 rounded-sm">
                              <Image src={product.image} alt={product.name} fill className="object-cover" />
                            </div>
                            <div>
                              <h4 className="text-[11px] font-bold text-[#0A1128] uppercase">{product.name}</h4>
                              <p className="text-[9px] text-[#C5A059] font-bold tracking-[0.2em] uppercase">{product.cat}</p>
                            </div>
                          </div>
                          <Lock size={14} className="text-gray-300 group-hover:text-[#C5A059]" />
                        </div>
                      ))
                    ) : (
                      <div className="py-12 text-center text-[10px] text-gray-400 font-bold uppercase tracking-widest">No matching styles</div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <nav className="flex items-center ml-auto space-x-8">
            {/* Catalog Dropdown */}
            <div 
              className="relative h-20 flex items-center"
              onMouseEnter={() => setIsCatalogOpen(true)}
              onMouseLeave={() => setIsCatalogOpen(false)}
            >
              <button className="text-[11px] font-bold uppercase tracking-widest text-[#0A1128] flex items-center space-x-1 outline-none">
                <span className={isCatalogOpen ? "text-[#C5A059]" : ""}>Catalog</span>
                <ChevronDown size={14} className={`transition-transform duration-300 ${isCatalogOpen ? "rotate-180 text-[#C5A059]" : "text-gray-400"}`} />
              </button>

              <AnimatePresence>
                {isCatalogOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute -right-48 top-18.75 w-212.5 bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-gray-50 overflow-hidden z-70"
                  >
                    <div className="grid grid-cols-4 gap-4 p-10 pb-8">
                      {catalogData.map((col) => (
                        <div key={col.title} className="border-r border-gray-100 last:border-0 px-2">
                          <h3 className="text-[#C5A059] text-[10px] font-extrabold uppercase tracking-[0.15em] mb-6">{col.title}</h3>
                          <ul className="space-y-4">
                            {col.links.map((link) => (
                              <li key={link.name}>
                                <Link href={link.href} className="text-[12px] font-medium text-[#0A1128]/80 hover:text-[#0A1128] flex items-center transition-colors">
                                  {link.name}
                                  {link.badge && (
                                    <span className={`${link.badgeColor} text-white text-[8px] font-bold uppercase px-2 py-0.5 rounded-full ml-2 tracking-tighter italic`}>
                                      {link.badge}
                                    </span>
                                  )}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    {/* Footer - Now triggers WholesaleAuthModal (Sign In) */}
                    <div className="bg-gray-50/50 px-10 py-5 flex items-center justify-between border-t border-gray-100">
                      <p className="text-[11px] text-gray-400 font-medium">
                        <span className="text-[#0A1128] font-bold">19 styles</span> available now — MOQ as low as 6 units
                      </p>
                      <WholesaleAuthModal>
                        <button className="bg-[#0A1128] text-white text-[10px] font-bold uppercase tracking-widest px-6 py-2.5 rounded-full flex items-center space-x-2 hover:opacity-90 transition-all outline-none">
                          <span>Unlock Wholesale Pricing</span>
                          <ArrowRight size={14} />
                        </button>
                      </WholesaleAuthModal>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            <Link href="/wholesale" className="text-[11px] font-bold uppercase tracking-widest text-[#0A1128] hover:text-[#C5A059]">Wholesale</Link>
            
            {/* Contact Link */}
            <Link href="/contact" className="text-[11px] font-bold uppercase tracking-widest text-[#0A1128] hover:text-[#C5A059] flex items-center space-x-1.5 transition-colors">
              <MessageCircle size={13} />
              <span>Contact</span>
            </Link>
            
            <div className="flex items-center space-x-3 ml-4">
              <WholesaleAuthModal>
                <button className="border border-[#0A1128] px-7 py-2.5 rounded text-[10px] font-bold uppercase text-[#0A1128] hover:bg-[#0A1128] hover:text-white transition-all outline-none">
                  Sign In
                </button>
              </WholesaleAuthModal>

              <WholesaleApplicationModal>
                <button className="bg-[#C5A059] px-7 py-2.5 rounded text-[10px] font-bold uppercase text-white hover:opacity-90 shadow-lg shadow-[#C5A059]/20 transition-all outline-none">
                  Request Access
                </button>
              </WholesaleApplicationModal>
            </div>
          </nav>
        </div>
      </header>

      {/* Global Product Modal */}
      <Dialog.Root open={!!selectedProduct} onOpenChange={(open) => !open && setSelectedProduct(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-100 bg-[#0A1128]/40 backdrop-blur-xl animate-in fade-in duration-300" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-101 w-[95vw] max-w-4xl max-h-[90vh] -translate-x-1/2 -translate-y-1/2 overflow-hidden bg-white rounded-3xl shadow-2xl outline-none animate-in zoom-in-95 duration-500">
            <VisuallyHidden.Root><Dialog.Title>{selectedProduct?.name}</Dialog.Title></VisuallyHidden.Root>
            {selectedProduct && (
              <div className="overflow-y-auto max-h-[90vh] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-[#C5A059]">
                <ProductModalContent product={selectedProduct} onClose={() => setSelectedProduct(null)} />
              </div>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
};

export default Header;