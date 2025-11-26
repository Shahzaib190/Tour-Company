jsx
import React from 'react';
import { Link } from 'react-router-dom';


export default function Navbar() {
return (
<nav className="nav">
<div className="nav-inner container">
<div className="brand">Pakistan Tours</div>
<div className="links">
<Link to="/">Home</Link>
<Link to="/about">About</Link>
<Link to="/northern">Northern Areas</Link>
<Link to="/book">Book</Link>
<Link to="/contact">Contact</Link>
</div>
</div>
</nav>
);
}