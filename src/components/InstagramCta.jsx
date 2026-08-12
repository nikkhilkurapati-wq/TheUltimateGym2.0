import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../gsapSetup';
import { Instagram } from 'lucide-react';
import bg from '../assets/images/athlete-portrait.jpeg';
import './InstagramCta.css';

export default function InstagramCta() {
  const rootRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.insta-reveal',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: rootRef.current, start: 'top 78%' },
        }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className="insta-cta">
      <img src={bg} alt="" role="presentation" className="insta-bg" />
      <div className="insta-overlay" aria-hidden="true" />
      <div className="container insta-content">
        <span className="eyebrow insta-reveal">Follow The Movement</span>
        <h2 className="section-heading insta-reveal" style={{ fontSize: 'clamp(36px, 6vw, 76px)' }}>
          @theultimategym_2.0
        </h2>
        <a
          href="https://www.instagram.com/theultimategym_2.0/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary insta-reveal"
          data-cursor="link"
        >
          <Instagram size={16} />
          Follow on Instagram
        </a>
      </div>
    </section>
  );
}
