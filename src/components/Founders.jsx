import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../gsapSetup';
import founderImg from '../assets/images/intropic.jpeg';
import './Founders.css';

export default function Founders() {
  const rootRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.founders-img-wrap',
        { clipPath: 'inset(0 0 0 100%)' },
        {
          clipPath: 'inset(0 0 0 0%)',
          duration: 1.3,
          ease: 'power4.inOut',
          scrollTrigger: { trigger: '.founders-img-wrap', start: 'top 80%' },
        }
      );
      gsap.fromTo(
        '.founders-reveal',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: rootRef.current, start: 'top 72%' },
        }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="founders" ref={rootRef} className="founders">
      <div className="container founders-grid">
        <div className="founders-img-wrap">
          <img src={founderImg} alt="Charan and Gautam, founders of The Ultimate Gym 2.0" data-cursor="image" />
        </div>

        <div className="founders-copy">
          <span className="eyebrow founders-reveal">Founders</span>
          <h2 className="section-heading founders-reveal" style={{ fontSize: 'clamp(38px, 5.5vw, 68px)' }}>
            The people
            <br />
            behind the gym.
          </h2>
          <p className="founders-reveal founders-lead">
            The Ultimate Gym 2.0 was founded by Charan and Gautam, who built it around one idea:
            a serious training environment and a fitness community that pushes its members to
            become their ultimate.
          </p>

          <div className="founders-names founders-reveal">
            <div>
              <span className="founders-role">Founder</span>
              <span className="founders-name">Charan</span>
            </div>
            <div>
              <span className="founders-role">Founder</span>
              <span className="founders-name">Gautam</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
