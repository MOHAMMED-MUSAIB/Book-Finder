import type { OpenLibraryDoc } from '@/types/openlibrary';
import { coverUrl, workKeyToId } from '@/utils/format';
import { useFavorites } from '@/store/favorites';


export default function BookCard({ doc, onOpen }: { doc: OpenLibraryDoc; onOpen: (doc: OpenLibraryDoc)=>void; }) {
const toggle = useFavorites((state) => state.toggle);
const isFav = useFavorites((state) => state.isFav)(doc.key);

const fav = () => toggle({ key: doc.key, title: doc.title, author_name: doc.author_name, cover_i: doc.cover_i, first_publish_year: doc.first_publish_year });
return (
<article className="card overflow-hidden group">
<button onClick={()=>onOpen(doc)} className="block text-left">
<img src={coverUrl(doc.cover_i, 'L')} alt={doc.title} className="w-full aspect-[2/3] object-cover" loading="lazy" />
<div className="p-3">
<h3 className="font-semibold leading-tight group-hover:underline">{doc.title}</h3>
<p className="text-slate-400 text-sm">{doc.author_name?.join(', ') ?? 'Unknown Author'}</p>
<div className="mt-2 text-xs text-slate-500 flex gap-2">
{doc.first_publish_year && <span>First: {doc.first_publish_year}</span>}
{doc.edition_count && <span>• {doc.edition_count} ed.</span>}
</div>
</div>
</button>
<div className="flex justify-between items-center px-3 pb-3">
<a className="text-xs underline" href={`https://openlibrary.org${doc.key}`} target="_blank" rel="noreferrer">OpenLibrary</a>
<button className={isFav? 'btn bg-amber-600 border-amber-500' : 'btn'} onClick={fav}>
{isFav ? '★ Favorited' : '☆ Favorite'}
</button>
</div>
</article>
);
}