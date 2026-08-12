import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../gsapSetup';
import { Phone, Navigation, Instagram } from 'lucide-react';
import bg from '../assets/images/gymrats-group.jpeg';
import './Contact.css';

export default function Contact() {
  const rootRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-reveal',
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: rootRef.current, start: 'top 78%' },
        }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={rootRef} className="contact">
      <img src={bg} alt="" role="presentation" className="contact-bg" />
      <div className="contact-overlay" aria-hidden="true" />

      <div className="container contact-content">
        <span className="eyebrow contact-reveal">Ready to Train?</span>
        <h2 className="section-heading contact-reveal" style={{ fontSize: 'clamp(44px, 8vw, 110px)' }}>
          The work
          <br />
          starts here.
        </h2>

        <div className="contact-actions contact-reveal">
          <a href="tel:9705273253" className="btn btn-primary" data-cursor="link">
            <Phone size={16} />
            Call Now — 97052 73253
          </a>
          <a
            href="https://www.google.com/maps/dir/?api=1&destination=The%20Ultimate%20Gym%202.0%2C%20Hyderabad"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
            data-cursor="link"
          >
            <Navigation size={16} />
            Get Directions
          </a>
          <a
            href="https://www.instagram.com/theultimategym_2.0/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
            data-cursor="link"
          >
            <Instagram size={16} />
            Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
