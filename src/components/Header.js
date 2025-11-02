import React, { useState } from 'react';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <header className="header">
        <div className="header-logo">
          <a href="/">LOGO</a>
        </div>

        <nav className="header-nav-desktop">
          <a href="#shop">SHOP</a>
          <a href="#skills">SKILLS</a>
          <a href="#stories">STORIES</a>
          <a href="#about">ABOUT</a>
          <a href="#contact">CONTACT US</a>
        </nav>

        <div className="header-actions">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" /></svg>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l-2.25-13.5A2.25 2.25 0 0015.243 3H8.757a2.25 2.25 0 00-2.24 1.757l-2.25 13.5a2.25 2.25 0 002.24 2.743h10.493a2.25 2.25 0 002.24-2.743z" /></svg>
        </div>

 
        <button className="mobile-menu-toggle" onClick={toggleMobileMenu} aria-label="Open navigation menu">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </button>
      </header>


      <nav className={`header-nav-mobile ${isMobileMenuOpen ? 'open' : ''}`}>
        <button className="mobile-menu-close" onClick={toggleMobileMenu} aria-label="Close navigation menu">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <a href="#shop" onClick={toggleMobileMenu}>SHOP</a>
        <a href="#skills" onClick={toggleMobileMenu}>SKILLS</a>
        <a href="#stories" onClick={toggleMobileMenu}>STORIES</a>
        <a href="#about" onClick={toggleMobileMenu}>ABOUT</a>
        <a href="#contact" onClick={toggleMobileMenu}>CONTACT US</a>
      </nav>
    </>
  );
};

export default Header;