import type { OpenLibraryDoc } from '@/types/openlibrary';
import BookCard from './BookCard';


export default function BookGrid({ docs, onOpen }: { docs: OpenLibraryDoc[]; onOpen: (d: OpenLibraryDoc)=>void; }) {
return (
<div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
{docs.map(d => <BookCard key={d.key} doc={d} onOpen={onOpen} />)}
</div>
);
}