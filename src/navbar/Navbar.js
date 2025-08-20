import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Slash } from 'lucide-react';

function Navbar() {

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
  }, [window.location.pathname]);

  return (
  <section className="navbar-container">
      <nav className="navbar"> 
          <div className="navbar-links">
              <div><Link to="/work">Career</Link></div>
              <div>&nbsp;//&nbsp;</div>
              <div><Link to="/projects">Projects</Link></div>
              <div>&nbsp;//&nbsp;</div>
              <div><Link to="/">Home</Link></div>
              <div>&nbsp;//&nbsp;</div>
              <div><Link to="/about">About</Link></div>
              <div>&nbsp;//&nbsp;</div>
              <div><a href="https://blog.yougao.dev/" target="_blank">Blog</a></div>
          </div>
      </nav>
 </section>
  );
};

export default Navbar;
