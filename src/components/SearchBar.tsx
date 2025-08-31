import { useEffect, useState } from 'react';
import { useDebounce } from '@/hooks/useDebounce';


export type SearchBarProps = {
onSubmit: (q: { title: string; author: string; subject: string }) => void;
defaultValues?: Partial<{ title: string; author: string; subject: string }>;
};


export default function SearchBar({ onSubmit, defaultValues }: SearchBarProps) {
const [title, setTitle] = useState(defaultValues?.title ?? '');
const [author, setAuthor] = useState(defaultValues?.author ?? '');
const [subject, setSubject] = useState(defaultValues?.subject ?? '');


const debTitle = useDebounce(title);
const debAuthor = useDebounce(author);
const debSubject = useDebounce(subject);


useEffect(() => {
onSubmit({ title: debTitle, author: debAuthor, subject: debSubject });
}, [debTitle, debAuthor, debSubject]);


return (
<div className="grid md:grid-cols-3 gap-3">
<input className="input" placeholder="Search by title (e.g. Dune)" value={title} onChange={e=>setTitle(e.target.value)} />
<input className="input" placeholder="Search by author (e.g. Tolkien)" value={author} onChange={e=>setAuthor(e.target.value)} />
<input className="input" placeholder="Filter by subject (e.g. fantasy)" value={subject} onChange={e=>setSubject(e.target.value)} />
</div>
);
}