import { useFavorites } from '@/store/favorites';
import BookGrid from '@/components/BookGrid';
import EmptyState from '@/components/EmptyState';


export default function Favorites() {
const items = useFavorites(s=>Object.values(s.items));
return (
<div className="container-max space-y-6">
<h2 className="text-xl font-semibold">Your Favorites</h2>
{items.length === 0 ? (
<EmptyState title="No favorites yet" subtitle="Save books from search to see them here." />
) : (
<BookGrid docs={items.map(i => ({
key: i.key, title: i.title, author_name: i.author_name, cover_i: i.cover_i, first_publish_year: i.first_publish_year,
edition_count: undefined, has_fulltext: undefined, ebook_access: undefined, language: undefined,
}))} onOpen={()=>{}} />
)}
</div>
);
}