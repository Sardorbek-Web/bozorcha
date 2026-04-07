import { create } from "zustand";
import { persist } from "zustand/middleware";

export type FavoriteItem = {
  id: number;
  slug: string;
  name: string;
  price: number;
  oldPrice?: number;
  imageType: "shirt" | "footprints" | "watch" | "headphones";
};

type FavoriteStore = {
  items: FavoriteItem[];
  toggleFavorite: (item: FavoriteItem) => void;
  isFavorite: (id: number) => boolean;
  clearFavorites: () => void;
};

export const useFavoriteStore = create<FavoriteStore>()(
  persist(
    (set, get) => ({
      items: [],

      toggleFavorite: (item) => {
        const exists = get().items.find((i) => i.id === item.id);

        if (exists) {
          set((state) => ({
            items: state.items.filter((i) => i.id !== item.id),
          }));
        } else {
          set((state) => ({
            items: [item, ...state.items],
          }));
        }
      },

      isFavorite: (id) => {
        return get().items.some((i) => i.id === id);
      },

      clearFavorites: () => set({ items: [] }),
    }),
    {
      name: "bozorcha-favorites",
    }
  )
);