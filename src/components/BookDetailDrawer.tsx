import type { OpenLibraryDoc } from '@/types/openlibrary';
import { coverUrl, workKeyToId } from '@/utils/format';


export default function BookDetailDrawer({ doc, onClose }: { doc?: OpenLibraryDoc|null; onClose: ()=>void; }) {
return (
<div className={`fixed inset-0 z-50 ${doc? 'pointer-events-auto' : 'pointer-events-none'}`}>
<div className={`absolute inset-0 bg-black/60 transition-opacity ${doc? 'opacity-100' : 'opacity-0'}`} onClick={onClose} />
<aside className={`absolute right-0 top-0 h-full w-full max-w-md card rounded-none transition-transform ${doc? 'translate-x-0' : 'translate-x-full'}`}>
{doc && (
<div className="h-full flex flex-col">
<div className="flex items-center justify-between p-4 border-b border-slate-800">
<h2 className="text-lg font-semibold">{doc.title}</h2>
<button className="btn" onClick={onClose}>Close</button>
</div>
<div className="p-4 overflow-y-auto space-y-4">
<img src={coverUrl(doc.cover_i, 'L')} alt={doc.title} className="w-full rounded-xl" />
<div>
<div className="text-slate-300">{doc.author_name?.join(', ') ?? 'Unknown Author'}</div>
<div className="text-sm text-slate-500 mt-1">First published: {doc.first_publish_year ?? '—'}</div>
</div>
{doc.subject && (
<div>
<div className="label mb-1">Subjects</div>
<div className="flex flex-wrap gap-2">
{doc.subject.slice(0, 15).map(s => <span key={s} className="px-2 py-1 bg-slate-800 rounded-lg text-xs border border-slate-700">{s}</span>)}
</div>
</div>
)}
<div className="flex gap-2">
<a className="btn" target="_blank" rel="noreferrer" href={`https://openlibrary.org${doc.key}`}>OpenLibrary Page</a>
<a className="btn" target="_blank" rel="noreferrer" href={`https://openlibrary.org/works/${workKeyToId(doc.key)}/editions`}>View Editions</a>
</div>
</div>
</div>
)}
</aside>
</div>
);
}