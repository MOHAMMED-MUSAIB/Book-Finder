import { Link, NavLink } from 'react-router-dom';


export default function Header() {
return (
<header className="border-b border-slate-800 sticky top-0 z-40 backdrop-blur bg-slate-950/80">
<div className="container-max flex items-center gap-6 py-3">
<Link to="/" className="text-xl font-bold text-white">📚 Alex's Book Finder</Link>
<nav className="ml-auto flex gap-3 text-sm">
<NavLink to="/" className={({isActive}) => isActive ? 'btn bg-indigo-600 border-indigo-500' : 'btn'}>Search</NavLink>
<NavLink to="/favorites" className={({isActive}) => isActive ? 'btn bg-indigo-600 border-indigo-500' : 'btn'}>Favorites</NavLink>
<a className="btn" href="https://openlibrary.org/dev/docs/api/search" target="_blank" rel="noreferrer">API Docs</a>
</nav>
</div>
</header>
);
}