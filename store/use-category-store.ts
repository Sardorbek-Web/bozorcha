import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CategoryItem = {
  id: number;
  name: string;
};

type CategoryStore = {
  categories: CategoryItem[];
  addCategory: (name: string) => void;
  removeCategory: (id: number) => void;
};

const initialCategories: CategoryItem[] = [
  { id: 1, name: "Kiyimlar" },
  { id: 2, name: "Oyoq kiyim" },
  { id: 3, name: "Aksesuarlar" },
  { id: 4, name: "Elektronika" },
];

export const useCategoryStore = create<CategoryStore>()(
  persist(
    (set) => ({
      categories: initialCategories,

      addCategory: (name) =>
        set((state) => {
          const trimmed = name.trim();
          if (!trimmed) return state;

          const exists = state.categories.some(
            (item) => item.name.toLowerCase() === trimmed.toLowerCase()
          );
          if (exists) return state;

          const nextId =
            state.categories.length > 0
              ? Math.max(...state.categories.map((c) => c.id)) + 1
              : 1;

          return {
            categories: [...state.categories, { id: nextId, name: trimmed }],
          };
        }),

      removeCategory: (id) =>
        set((state) => ({
          categories: state.categories.filter((item) => item.id !== id),
        })),
    }),
    {
      name: "bozorcha-categories",
    }
  )
);