export type SortBarProps = {
sort: string;
onChange: (v: SortBarProps['sort']) => void;
};


export default function SortBar({ sort, onChange }: SortBarProps) {
return (
<div className="flex items-center gap-2 text-sm">
<span className="label">Sort:</span>
<select className="input max-w-xs" value={sort} onChange={(e)=>onChange(e.target.value)}>
<option value="relevance">Relevance</option>
<option value="first_publish_year desc">Newest → Oldest</option>
<option value="first_publish_year asc">Oldest → Newest</option>
<option value="edition_count desc">Most Editions</option>
</select>
</div>
);
}