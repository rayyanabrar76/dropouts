import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
import CategorySection from "@/components/Category";
import { PRODUCTS } from "@/data/products";

export default function HomePage() {
  // We filter the first 4 products to show as "New Arrivals" on the Home Page
  const featuredProducts = PRODUCTS.slice(0, 4);

  return (
    <div className="flex flex-col gap-y-32 pb-32 bg-white">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Product Grid - New Arrivals */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 pt-8 md:pt-12 -mt-16 md:-mt-32 relative z-40">
        <div className="mb-12 flex items-baseline justify-between border-b border-gray-100 pb-8">
          <div>
            <h2 className="text-2xl font-light tracking-widest text-[#0A1128] uppercase md:text-3xl">
              New Arrivals
            </h2>
            <p className="mt-2 text-xs font-medium uppercase tracking-widest text-gray-400">
              Spring / Summer 2026 Collection
            </p>
          </div>
          
         <a href="/shop" className="group flex items-center text-[10px] font-bold uppercase tracking-[0.3em] text-[#0A1128] transition-colors hover:text-[#C5A059]">
  <span className="mr-2">View All</span>
  <div className="h-px w-6 bg-[#0A1128] transition-all group-hover:w-10 group-hover:bg-[#C5A059]" />
</a>
        </div>

        <ProductGrid products={featuredProducts} />
      </section>

      {/* 3. Category Section */}
      <CategorySection />

      {/* 4. Newsletter/Promo Banner */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden bg-[#0A1128] px-8 py-20 text-center text-white border border-[#C5A059]/10 rounded-3xl">
          <div className="relative z-10 mx-auto max-w-2xl">
            <h2 className="text-2xl font-light tracking-[0.3em] uppercase md:text-4xl">
              Become a <span className="text-[#C5A059] italic">Dropouts</span> Retailer.
            </h2>
            <p className="mt-6 text-sm font-light leading-relaxed tracking-wide text-gray-300">
              Join hundreds of boutiques and independent shops stocking our denim. Free to apply. Instant access for verified retailers.
            </p>
            
            {/* REMOVED onSubmit to fix the Runtime Error */}
            <form className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full max-w-xs border-b border-gray-500 bg-transparent px-2 py-3 text-sm text-white placeholder-gray-500 transition-colors focus:border-[#C5A059] focus:outline-none sm:w-80"
              />
              <button 
                type="submit"
                className="w-full bg-[#C5A059] px-10 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#0A1128] transition-all hover:bg-white hover:text-[#0A1128] sm:w-auto active:scale-95"
              >
                Start Your Application
              </button>
            </form>
          </div>
          
          <div className="absolute right-[-10%] top-[-20%] h-64 w-64 rounded-full bg-[#C5A059]/5 blur-[80px]" />
          <div className="absolute left-[-5%] bottom-[-10%] h-48 w-48 rounded-full bg-white/5 blur-[60px]" />
        </div>
      </section>
    </div>
  );
}