import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../gsapSetup';
import img1 from '../assets/images/gymrats-group.jpeg';
import img2 from '../assets/images/gymrats-mirror.jpeg';
import img3 from '../assets/images/athlete-portrait.jpeg';
import img4 from '../assets/images/athlete-flex-red.jpeg';
import './Community.css';

const POSTERS = [
  { n: '01', img: img1, alt: 'Gymrats flexing together at The Ultimate Gym 2.0', rotate: -3, size: 'lg' },
  { n: '02', img: img2, alt: 'Members posing at The Ultimate Gym 2.0', rotate: 2, size: 'md' },
  { n: '03', img: img3, alt: 'Member preparing for a set', rotate: -2, size: 'sm' },
  { n: '04', img: img4, alt: 'Athletes flexing on the gym floor', rotate: 3, size: 'md' },
];

export default function Community() {
  const rootRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.poster',
        { opacity: 0, y: 60, rotate: 0 },
        {
          opacity: 1,
          y: 0,
          rotate: (i, target) => target.dataset.rotate,
          duration: 1,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.poster-wall', start: 'top 78%' },
        }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="community" ref={rootRef} className="community">
      <div className="container">
        <div className="community-head">
          <span className="eyebrow">Community</span>
          <h2 className="section-heading" style={{ fontSize: 'clamp(38px, 6.5vw, 90px)' }}>
            The Gymrats.
          </h2>
          <p className="community-sub">Built by the community that shows up for it, every day.</p>
        </div>

        <div className="poster-wall">
          {POSTERS.map((p) => (
            <div
              className={`poster poster-${p.size}`}
              key={p.n}
              data-rotate={p.rotate}
              style={{ '--rotate': `${p.rotate}deg` }}
            >
              <img src={p.img} alt={p.alt} data-cursor="image" />
              <span className="poster-tag">Gymrat {p.n}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
