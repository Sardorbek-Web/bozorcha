import { create } from "zustand";
import { persist } from "zustand/middleware";

export type ProductImageType =
  | "shirt"
  | "footprints"
  | "watch"
  | "headphones";

export type ProductItem = {
  id: number;
  slug: string;
  name: string;
  price: number;
  oldPrice?: number;
  description: string;
  imageType: ProductImageType;
  sizes: string[];
  colors: string[];
  category: string;
};

type AddProductPayload = Omit<ProductItem, "id" | "slug">;

type ProductStore = {
  products: ProductItem[];
  addProduct: (product: AddProductPayload) => void;
  removeProduct: (id: number) => void;
  getProductBySlug: (slug: string) => ProductItem | undefined;
  clearProducts: () => void;
};

const initialProducts: ProductItem[] = [
  {
    id: 1,
    slug: "erkaklar-futbolkasi",
    name: "Erkaklar futbolkasi",
    price: 129000,
    oldPrice: 159000,
    description:
      "Yengil, qulay va kundalik kiyish uchun mos futbolka. Yumshoq matodan tayyorlangan.",
    imageType: "shirt",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Qora", "Oq", "Kulrang"],
    category: "Kiyimlar",
  },
  {
    id: 2,
    slug: "sport-krasovka",
    name: "Sport krasovka",
    price: 299000,
    oldPrice: 349000,
    description:
      "Kundalik yurish va sport uchun qulay krasovka. Yengil taglik va zamonaviy dizayn.",
    imageType: "footprints",
    sizes: ["39", "40", "41", "42", "43"],
    colors: ["Qora", "Oq", "Ko‘k"],
    category: "Oyoq kiyim",
  },
  {
    id: 3,
    slug: "ayollar-aksessuari",
    name: "Ayollar aksessuari",
    price: 189000,
    oldPrice: 220000,
    description:
      "Zamonaviy ko‘rinish uchun nafis aksessuar. Kundalik va bayramona uslubga mos.",
    imageType: "watch",
    sizes: ["Standart"],
    colors: ["Oltin", "Qora", "Kumush"],
    category: "Aksesuarlar",
  },
  {
    id: 4,
    slug: "simsiz-quloqchin",
    name: "Simsiz quloqchin",
    price: 249000,
    oldPrice: 289000,
    description:
      "Toza ovoz, qulay taqilish va kundalik foydalanish uchun mos simsiz quloqchin.",
    imageType: "headphones",
    sizes: ["Standart"],
    colors: ["Oq", "Qora"],
    category: "Elektronika",
  },
];

function makeSlug(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/o‘/g, "o")
    .replace(/g‘/g, "g")
    .replace(/[’'`"]/g, "")
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
}

export const useProductStore = create<ProductStore>()(
  persist(
    (set, get) => ({
      products: initialProducts,

      addProduct: (product) =>
        set((state) => {
          const nextId =
            state.products.length > 0
              ? Math.max(...state.products.map((p) => p.id)) + 1
              : 1;

          const baseSlug = makeSlug(product.name) || `product-${nextId}`;
          const slugExists = state.products.some((p) => p.slug === baseSlug);
          const finalSlug = slugExists ? `${baseSlug}-${nextId}` : baseSlug;

          const newProduct: ProductItem = {
            id: nextId,
            slug: finalSlug,
            ...product,
          };

          return {
            products: [newProduct, ...state.products],
          };
        }),

      removeProduct: (id) =>
        set((state) => ({
          products: state.products.filter((product) => product.id !== id),
        })),

      getProductBySlug: (slug) => {
        return get().products.find((product) => product.slug === slug);
      },

      clearProducts: () => set({ products: [] }),
    }),
    {
      name: "bozorcha-products",
    }
  )
);