jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Northern from './pages/Northern';
import Contact from './pages/Contact';
import BookSlot from './pages/BookSlot';


export default function App() {
return (
<div className="app">
<Navbar />
<main className="container">
<Routes>
<Route path="/" element={<Home />} />
<Route path="/about" element={<About />} />
<Route path="/northern" element={<Northern />} />
<Route path="/contact" element={<Contact />} />
<Route path="/book" element={<BookSlot />} />
</Routes>
</main>
<Footer />
</div>
);
}