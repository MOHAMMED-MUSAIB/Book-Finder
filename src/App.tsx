import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Home from '@/pages/Home';
import Favorites from '@/pages/Favorites';
import './index.css';
import './registerSW';


export default function App() {
return (
<BrowserRouter>
<div className="min-h-screen text-slate-100 flex flex-col">
<Header />
<main className="flex-1 py-6">
<Routes>
<Route path="/" element={<Home />} />
<Route path="/favorites" element={<Favorites />} />
</Routes>
</main>
<Footer />
</div>
</BrowserRouter>
);
}