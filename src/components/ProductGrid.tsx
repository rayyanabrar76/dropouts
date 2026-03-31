import { Product } from "@/types/store"; // or wherever your Product interface is
import { ProductCard } from "./ProductCard";

// 1. Add this interface to define what the Grid accepts
interface ProductGridProps {
  products: Product[];
}

// 2. Update the function to use these props
const ProductGrid = ({ products }: ProductGridProps) => {
  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;