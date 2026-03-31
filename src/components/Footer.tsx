"use client";

import Link from "next/link";
import Image from "next/image";
import { FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0f172a] text-slate-400 selection:bg-yellow-500/30">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 gap-y-20 lg:grid-cols-12 lg:gap-x-12">
          
          {/* Brand & Mission Column */}
          <div className="lg:col-span-5 space-y-8 text-center lg:text-left">
            <Link href="/" className="inline-block transition-opacity hover:opacity-80">
              {/* Massive Logo Container - h-28 w-96 */}
              <div className="relative h-28 w-96 mx-auto lg:mx-0"> 
                <Image 
                  src="/logo/dropouts.png" 
                  alt="Dropouts Club" 
                  fill
                  priority
                  className="object-contain brightness-0 invert" 
                />
              </div>
            </Link>
            
            <p className="text-base leading-relaxed max-w-sm mx-auto lg:mx-0 text-slate-400">
              Premium wholesale denim for independent retailers. Redefining the modern wardrobe through architectural silhouettes and ethically sourced materials.
            </p>
            
           {/* Social Pills */}
<div className="flex justify-center lg:justify-start gap-3">
  {[
    { 
      label: "Instagram", 
      icon: <FaInstagram size={13} />, 
      url: "https://www.instagram.com/dropoutsclubforever?igsh=eHEyMHhteDA5ODR4" 
    },
    { 
      label: "LinkedIn", 
      icon: <FaLinkedinIn size={13} />, 
      url: "https://www.linkedin.com/in/dropouts-club-2b04043bb/" 
    },
  ].map(({ label, icon, url }) => (
    <Link 
      key={label} 
      href={url} 
      target="_blank" // Opens in a new tab
      rel="noopener noreferrer" // Security best practice
      className="flex items-center gap-2 px-6 py-2.5 border border-slate-800 rounded-full text-[11px] uppercase tracking-widest hover:bg-white hover:text-black transition-all"
    >
      {icon}
      {label}
    </Link>
  ))}
</div>
          </div>

          {/* Links Sections */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:col-span-4 lg:pt-8">
            <div className="space-y-6">
              <h3 className="text-[#d4af37] text-sm font-bold uppercase tracking-[0.2em] mb-8">Catalog</h3>
              <ul className="space-y-4 text-base font-medium">
                <li><Link href="/category/women" className="hover:text-white transition-colors">Women&apos;s Denim</Link></li>
                <li><Link href="/category/men" className="hover:text-white transition-colors">Men&apos;s Denim</Link></li>
                <li><Link href="/category/kids" className="hover:text-white transition-colors">Kids&apos; Styles</Link></li>
                <li><Link href="/category/outerwear" className="hover:text-white transition-colors">Outerwear</Link></li>
                <li><Link href="/category/outerwear" className="hover:text-white transition-colors">New Arrivals</Link></li>
              </ul>
            </div>
            <div className="space-y-6">
              <h3 className="text-[#d4af37] text-sm font-bold uppercase tracking-[0.2em] mb-8">Wholesale</h3>
              <ul className="space-y-4 text-base font-medium">
                <li><Link href="/apply" className="hover:text-white transition-colors">Apply Now</Link></li>
                <li><Link href="/minimums" className="hover:text-white transition-colors">Order Minimums</Link></li>
                <li><Link href="/shipping" className="hover:text-white transition-colors">Shipping Info</Link></li>
                <li><Link href="/returns" className="hover:text-white transition-colors">Returns Policy</Link></li>
                <li><Link href="/faq" className="hover:text-white transition-colors">Wholesale FAQ</Link></li>
              </ul>
            </div>
          </div>

          {/* Contact & Legal Section */}
          <div className="lg:col-span-3 lg:text-right lg:pt-8 space-y-6">
            <h3 className="text-[#d4af37] text-sm font-bold uppercase tracking-[0.2em] mb-8 lg:mb-0">Contact</h3>
            <div className="space-y-3">
              <a href="mailto:wholesale@dropoutsclub.com" className="block text-base hover:text-white transition-colors font-semibold tracking-wide">
                wholesale@dropoutsclub.com
              </a>
              <p className="text-sm text-slate-500 italic pt-2">A DBA of CX Services LLC</p>
              <div className="flex flex-col lg:items-end gap-3 pt-6 text-[11px] uppercase tracking-[0.2em]">
                <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                <Link href="/wholesale-agreement" className="hover:text-white transition-colors text-blue-400/80">Wholesale Agreement</Link>
              </div>
            </div>
          </div>
        </div>

        {/* Legal Bottom Bar */}
        <div className="mt-24 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[11px] uppercase tracking-[0.3em] text-slate-600 text-center md:text-left">
            © {currentYear} Dropouts Club · All Rights Reserved
          </p>
          <div className="hidden md:flex gap-8 text-[11px] uppercase tracking-[0.3em] text-slate-600">
            <span>Premium Denim Wholesale</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;