import { PRODUCTS } from "@/data/products";
import ProductGrid from "@/components/ProductGrid";
import { notFound } from "next/navigation";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;

  // This map connects your URL "slug" to your data "cat" names
  const categoryMap: { [key: string]: string } = {
    "women": "Women's Denim",
    "men": "Men's Denim",
    "kids": "Kids' Denim",
    "outerwear": "Outerwear" // <--- Added this to handle your new category
  };

  const targetCategory = categoryMap[slug.toLowerCase()];

  // Filter products based on the target category
  const filteredProducts = PRODUCTS.filter(
    (product) => product.cat === targetCategory
  );

  // If the URL slug isn't in our map, or no products exist, show 404
  if (!targetCategory || filteredProducts.length === 0) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <header className="mb-12 border-b border-gray-100 pb-8">
          <h1 className="text-4xl font-black uppercase tracking-tighter text-[#0A1128]">
            {targetCategory}
          </h1>
          <p className="text-gray-400 text-sm font-medium mt-2">
            {filteredProducts.length} Premium Pieces
          </p>
        </header>

        <ProductGrid products={filteredProducts} />
      </div>
    </main>
  );
}