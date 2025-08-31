export default function Footer() {
return (
<footer className="border-t border-slate-800 mt-12">
<div className="container-max py-6 text-sm text-slate-400 flex flex-wrap gap-2 items-center">
<span>Built for Alex · Open Library API</span>
<span className="opacity-50">·</span>
<a className="underline" href="https://openlibrary.org/dev/docs/api/search" target="_blank" rel="noreferrer">API Docs</a>
<span className="opacity-50">·</span>
<a className="underline" href="https://github.com/internetarchive/openlibrary" target="_blank" rel="noreferrer">Open Library GitHub</a>
</div>
</footer>
);
}