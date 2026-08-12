import logo from '../assets/images/logo.jpeg';
import './Footer.css';

const LINKS = [
  { id: 'about', label: 'About' },
  { id: 'founders', label: 'Founders' },
  { id: 'gym', label: 'The Gym' },
  { id: 'community', label: 'Community' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'location', label: 'Location' },
];

export default function Footer() {
  const handleNav = (id) => (e) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    const navHeight = document.querySelector('.navbar')?.offsetHeight ?? 84;
    const top = el.getBoundingClientRect().top + window.scrollY - navHeight + 1;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <img src={logo} alt="The Ultimate Gym 2.0 logo" />
          <div>
            <span className="footer-name">The Ultimate Gym 2.0</span>
            <span className="footer-loc">Hyderabad, Telangana</span>
          </div>
        </div>

        <nav className="footer-links" aria-label="Footer">
          {LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={handleNav(l.id)} className="link-underline" data-cursor="link">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="footer-contact">
          <a href="tel:9705273253" className="link-underline" data-cursor="link">
            9705273253
          </a>
          <a
            href="https://www.instagram.com/theultimategym_2.0/"
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline"
            data-cursor="link"
          >
            @theultimategym_2.0
          </a>
          <a
            href="https://www.google.com/maps/dir/?api=1&destination=The%20Ultimate%20Gym%202.0%2C%20Hyderabad"
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline"
            data-cursor="link"
          >
            Google Maps
          </a>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} The Ultimate Gym 2.0. All rights reserved.</span>
      </div>
    </footer>
  );
}
