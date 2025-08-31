import { useState } from 'react';


export type FiltersValue = {
language: string;
has_fulltext: boolean;
yearFrom?: number;
yearTo?: number;
};


export default function Filters({ value, onChange }: { value: FiltersValue; onChange: (v: FiltersValue)=>void; }) {
const [v, setV] = useState<FiltersValue>(value);
function update(partial: Partial<FiltersValue>) {
const next = { ...v, ...partial };
setV(next); onChange(next);
}
return (
<div className="card p-4 grid md:grid-cols-4 gap-3">
<div>
<label className="label">Language (ISO-639-2)</label>
<input className="input" placeholder="eng, spa, fre..." value={v.language} onChange={e=>update({language:e.target.value})} />
</div>
<div>
<label className="label">Year From</label>
<input className="input" type="number" placeholder="e.g. 1950" value={v.yearFrom ?? ''} onChange={e=>update({yearFrom: e.target.value?Number(e.target.value):undefined})} />
</div>
<div>
<label className="label">Year To</label>
<input className="input" type="number" placeholder="e.g. 2025" value={v.yearTo ?? ''} onChange={e=>update({yearTo: e.target.value?Number(e.target.value):undefined})} />
</div>
<label className="label flex items-center gap-2">
<input type="checkbox" checked={v.has_fulltext} onChange={e=>update({has_fulltext: e.target.checked})} />
Has full text (readable)
</label>
</div>
);
}