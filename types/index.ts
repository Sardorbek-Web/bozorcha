export type CartItem = {
  id: number;
  slug: string;
  name: string;
  price: number;
  oldPrice?: number;
  imageType: "shirt" | "footprints" | "watch" | "headphones";
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
};