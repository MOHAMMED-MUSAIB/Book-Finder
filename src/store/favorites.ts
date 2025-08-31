import { create } from 'zustand';
import type { OpenLibraryDoc } from '@/types/openlibrary';


export type Favorite = Pick<OpenLibraryDoc, 'key'|'title'|'author_name'|'cover_i'|'first_publish_year'>;


type State = {
items: Record<string, Favorite>;
toggle: (b: Favorite) => void;
isFav: (key: string) => boolean;
clear: () => void;
};


const persisted = localStorage.getItem('favorites');
const initial: Record<string, Favorite> = persisted ? JSON.parse(persisted) : {};


export const useFavorites = create<State>((set, get) => ({
items: initial,
toggle: (b) => set((s) => {
const next = { ...s.items };
if (next[b.key]) delete next[b.key]; else next[b.key] = b;
localStorage.setItem('favorites', JSON.stringify(next));
return { items: next };
}),
isFav: (key) => Boolean(get().items[key]),
clear: () => set(() => { localStorage.removeItem('favorites'); return { items: {} }; }),
}));