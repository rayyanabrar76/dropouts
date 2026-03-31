import { PRODUCTS } from "@/data/products";
import ProductGrid from "@/components/ProductGrid";

export default function ShopAllPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 py-16 border-b border-gray-100 mb-12">
        <h1 className="text-5xl font-black uppercase tracking-tighter text-[#0A1128]">
          All Collections
        </h1>
        <p className="text-gray-400 mt-4 uppercase tracking-widest text-xs font-bold">
          Total {PRODUCTS.length} Styles Available
        </p>
      </div>

      {/* Grid showing EVERY product */}
      <div className="max-w-7xl mx-auto px-6 pb-24">
        <ProductGrid products={PRODUCTS} />
      </div>
    </main>
  );
}