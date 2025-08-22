import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  function setUnderline() {
    const navbarLinks = document.querySelectorAll('.navbar-links div');
    const currentPath = window.location.pathname + window.location.hash;
    navbarLinks.forEach(link => {
      const firstChild = link.firstChild;
      if (firstChild && firstChild.nodeType === Node.ELEMENT_NODE && firstChild.getAttribute('href')) {
        const linkPath = firstChild.getAttribute('href');
        const linkPath_fix = "/" + linkPath;
        if (linkPath_fix === currentPath) {
          link.style.textDecoration = 'underline';
          console.log(linkPath);
        } else {
          link.style.textDecoration = 'none';
        }
      }
    });
  }

  function removeUnderline() {
    const navbarLinks = document.querySelectorAll('.navbar-links div');
    navbarLinks.forEach(link => {
      link.style.textDecoration = 'none';
    });
  }

  const addUnderline = (event) => {
      const div = event.target;
      const textNode = div.firstChild;
      // Skip the logo div
      if (div.classList.contains('navbar-logo')) {
        return;
      }
      if (textNode && textNode.nodeType === Node.TEXT_NODE && textNode.textContent.trim() === "//") {
        return;
      }
      if (textNode && textNode.nodeType === Node.TEXT_NODE) {
        div.style.textDecoration = "underline"
      }
    };
    
  const remUnderline = (event) => {
      const div = event.target;
      const textNode = div.firstChild;
      if (textNode && textNode.nodeType === Node.TEXT_NODE) {
        div.style.textDecoration = "none";
      }
    };

  
  useEffect(() => {
    setUnderline();

    const navbar = document.querySelector('.navbar');
    const links = document.querySelectorAll('.navbar-links div');

   if (navbar) {
      links.forEach(link => {
        link.addEventListener('mouseover', addUnderline);
        link.addEventListener('mouseout', remUnderline);
      });
    }
   
    
    return () => {
        links.forEach(link => {
          link.removeEventListener('mouseover', addUnderline);
          link.removeEventListener('mouseout', remUnderline);
        });
        removeUnderline();

      }
  }, []);

  return (
  <section className="navbar-container">
      <nav className="navbar pe-4"> 
          {/* Mobile Logo (visible on mobile) not the menu logo */}
          <div className="navbar-logo-mobile">U高,</div>
          
          {/* Desktop Navigation Links */}
          <div className="navbar-links">
              <div className="navbar-logo">U高,&nbsp;</div>
              <div><Link to="/">Home</Link></div>
              <div>&nbsp;//&nbsp;</div>
              <div><Link to="/about">About</Link></div>
              <div>&nbsp;//&nbsp;</div>
              <div><Link to="/projects">Projects</Link></div>
              <div>&nbsp;//&nbsp;</div>
              <div><Link to="/work">Career</Link></div>
              <div>&nbsp;//&nbsp;</div>
              <div><a href="https://blog.yougao.dev/" target="_blank" rel="noreferrer">Blog</a></div>
          </div>
          
          {/* Hamburger Menu Button */}
          <div className="hamburger-menu" onClick={toggleMobileMenu}>
            <h2 style={{ margin: 0 }}><strong>{isMobileMenuOpen ? "close" : "menu"}</strong></h2>
          </div>
      </nav>
      
      {/* Mobile Menu Overlay */}
      <div className={`mobile-menu-overlay ${isMobileMenuOpen ? 'active' : ''}`}>
        <div className="mobile-menu-content">
          <div className="mobile-menu-logo">U高,</div>
          <div className="mobile-menu-item">
            <Link to="/" onClick={toggleMobileMenu}>Home</Link>
          </div>
          <div className="mobile-menu-item">
            <Link to="/about" onClick={toggleMobileMenu}>About</Link>
          </div>
          <div className="mobile-menu-item">
            <Link to="/projects" onClick={toggleMobileMenu}>Projects</Link>
          </div>
          <div className="mobile-menu-item">
            <Link to="/work" onClick={toggleMobileMenu}>Career</Link>
          </div>
          <div className="mobile-menu-item">
            <a href="https://blog.yougao.dev/" target="_blank" rel="noreferrer">Blog</a>
          </div>
        </div>
      </div>
 </section>
  );
};

export default Navbar;
