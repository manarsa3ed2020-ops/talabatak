import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link,NavLink } from 'react-router-dom';
import Home from './home';
import About from './about';
import Contact from './contact';
import './index.css';

function Footer() {
  return (
    <footer className="bg-dark text-white text-center py-3 mt-5">
      &copy; 2025 Food Store. All rights reserved.
    </footer>
  );
}

function App() {
  return (
    <Router>

<nav className="navbar navbar-expand-lg navbar-dark bg-dark bg-gradient sticky-top shadow-sm nav-elevate">
  <div className="container">
    <Link className="navbar-brand fw-bold d-flex align-items-center gap-2 brand-spark" to="/">
      {/* Optional tiny logo */}
      <span className="rounded-circle d-inline-block brand-dot"></span>
      Talabatak
    </Link>

    <button
      className="navbar-toggler border-0"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarNav"
      aria-controls="navbarNav"
      aria-expanded="false"
      aria-label="Toggle navigation"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    <div className="collapse navbar-collapse" id="navbarNav">
      {/* Left: main links */}
      <ul className="navbar-nav me-auto">
        <li className="nav-item">
          <NavLink end to="/" className={({isActive}) => `nav-link nav-underline ${isActive ? "active" : ""}`}>Home</NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/about" className={({isActive}) => `nav-link nav-underline ${isActive ? "active" : ""}`}>About</NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/contact" className={({isActive}) => `nav-link nav-underline ${isActive ? "active" : ""}`}>Contact</NavLink>
        </li>
        {/* Example dropdown (optional)
        <li className="nav-item dropdown">
          <a className="nav-link dropdown-toggle nav-underline" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Menu
          </a>
          <ul className="dropdown-menu dropdown-menu-dark shadow">
            <li><NavLink to="/deals" className="dropdown-item">Deals</NavLink></li>
            <li><NavLink to="/groceries" className="dropdown-item">Groceries</NavLink></li>
            <li><hr className="dropdown-divider" /></li>
            <li><NavLink to="/support" className="dropdown-item">Support</NavLink></li>
          </ul>
        </li> */}
      </ul>

      
    </div>
  </div>
</nav>

      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/contact" element={<Contact/>}/>
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
