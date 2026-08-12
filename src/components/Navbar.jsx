import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '../assets/images/logo.jpeg';
import './Navbar.css';

const LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'founders', label: 'Founders' },
  { id: 'gym', label: 'The Gym' },
  { id: 'community', label: 'Community' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'location', label: 'Location' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleNav = (id) => (e) => {
    e.preventDefault();
    setOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    const navHeight = document.querySelector('.navbar')?.offsetHeight ?? 84;
    const top = el.getBoundingClientRect().top + window.scrollY - navHeight + 1;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a href="#home" onClick={handleNav('home')} className="navbar-brand" data-cursor="link" aria-label="The Ultimate Gym 2.0 — Home">
          <img src={logo} alt="The Ultimate Gym 2.0 logo" />
        </a>

        <nav className="navbar-links" aria-label="Primary">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={handleNav(l.id)}
              className={`navbar-link ${active === l.id ? 'is-active' : ''}`}
              data-cursor="link"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a href="#contact" onClick={handleNav('contact')} className="btn btn-primary navbar-cta" data-cursor="link">
          Join Now
        </a>

        <button
          className="navbar-burger"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
        >
          <Menu size={26} />
        </button>
      </div>

      <div className={`navbar-mobile ${open ? 'is-open' : ''}`}>
        <button className="navbar-mobile-close" onClick={() => setOpen(false)} aria-label="Close menu">
          <X size={30} />
        </button>
        <nav className="navbar-mobile-links" aria-label="Mobile">
          {LINKS.map((l, i) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={handleNav(l.id)}
              className={active === l.id ? 'is-active' : ''}
              style={{ transitionDelay: `${open ? i * 45 : 0}ms` }}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#contact" onClick={handleNav('contact')} className="btn btn-primary">
          Join Now
        </a>
      </div>
    </header>
  );
}
