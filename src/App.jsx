import { Routes, Route, Link } from 'react-router-dom';

import './App.css';

import logo from '/logos/warguts-logo.jpg';

import Home from './pages/home';
import Events from './pages/events';
import Esports from './pages/esports';
import Fgc from './pages/fgc';
import Sponsors from './pages/sponsors';
import Contact from './pages/contact';
import About from './pages/about';

import { useEffect } from 'react';

function App(){

  useEffect(() =>{

    const menuButton = document.querySelector("#menu-toggle");
    const navLinks = document.querySelector("#nav-links");
    const links = document.querySelectorAll(".nav-links a");

    function handleMenuClick() {
      const isOpen = navLinks.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    }

    function handleLinkClick(event) {
      navLinks.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      links.forEach((item) => item.classList.remove("active"));
      event.currentTarget.classList.add("active");
    }

    menuButton.addEventListener("click", handleMenuClick);
    links.forEach((link) => link.addEventListener("click", handleLinkClick));

    return () => {
      menuButton.removeEventListener("click", handleMenuClick);
      links.forEach((link) => link.removeEventListener("click", handleLinkClick));
    };

  }, []);

  return(
    <>
      <header className="site-header">
        <nav className="navbar container" aria-label="Main navigation">
          <a className="brand" href="home" aria-label="Warguts Esports home">
            <img src={logo} style={{width: "50%"}} alt="Warguts Esports" />
          </a>

          <button className="menu-toggle" id='menu-toggle' aria-label="Open navigation" aria-expanded="false" aria-controls="nav-links">
            <span></span><span></span><span></span>
          </button>

          <div id="nav-links" className="nav-links">
            <a href="/home">Home</a>
            <a href="events">Events</a>
            <a href="esports">Esports</a>
            <a href="fgc">FGC</a>
            <a href="sponsors">Sponsors</a>
            <a href="contact">Contact</a>
            <a href="home#about">About</a>
          </div>

          <a className="nav-cta" href="https://discord.com/invite/TXEQTh4"  target='blank'>Join the Discord</a>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/events" element={<Events />} />
        <Route path="/esports" element={<Esports />} />
        <Route path="/fgc" element={<Fgc />} />
        <Route path="/sponsors" element={<Sponsors />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
      </Routes>

    <footer class="footer" id="socials">
      <div class="container footer-main">
        <a class="footer-brand" href="#home">
          <img src={logo} style={{width: "75%"}} alt="Warguts Esports" />
        </a>
        
        <div style={{textAlign: "center"}}>
          <span>© <span id="year"></span> WARGUTS ESPORTS. ALL RIGHTS RESERVED.</span>
        </div>
        
        <div class="footer-links">

        </div>
        
        <div class="social-links">
          <a href="https://www.facebook.com/wargutsInc/"  target='blank' aria-label="Facebook">FB</a>
          <a href="https://www.instagram.com/warguts/"  target='blank' aria-label="Instagram">IG</a>
          <a href="https://www.twitch.tv/warguts"  target='blank' aria-label="Twitch">TW</a>
          <a href="https://x.com/warguts" target='blank' aria-label="X">X</a>
        </div>
      </div>
    </footer>
    </>
  )
}

export default App
