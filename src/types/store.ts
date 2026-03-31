export interface Product {
  id: number | string;
  name: string;
  cat: string; // Category
  price: number;
  desc: string; // Description
  image: string; // Standardized as 'image' to match your components
  colors: string[]; // Hex codes
  colorNames: string[];
  sizes: string[];
  badge?: "hot" | "new" | "" | string;
  moqPacks?: string; // Minimum Order Quantity info
  isNew?: boolean; // For badge logic
  isBestseller?: boolean; // For badge logic
}