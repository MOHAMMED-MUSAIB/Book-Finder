export default function EmptyState({ title = 'No results', subtitle = 'Try adjusting your search or filters.' }) {
return (
<div className="text-center py-20 card p-10">
<div className="text-6xl mb-4">🧐</div>
<h3 className="text-xl font-semibold">{title}</h3>
<p className="text-slate-400 mt-2">{subtitle}</p>
</div>
);
}