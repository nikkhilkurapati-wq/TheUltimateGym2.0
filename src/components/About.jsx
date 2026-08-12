import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../gsapSetup';
import aboutImg from '../assets/images/gymrats-mirror.jpeg';
import './About.css';

export default function About() {
  const rootRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-reveal',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top 75%',
          },
        }
      );

      gsap.fromTo(
        '.about-img-wrap img',
        { clipPath: 'inset(0 0 100% 0)' },
        {
          clipPath: 'inset(0 0 0% 0)',
          duration: 1.3,
          ease: 'power4.inOut',
          scrollTrigger: {
            trigger: '.about-img-wrap',
            start: 'top 80%',
          },
        }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={rootRef} className="about">
      <div className="container about-grid">
        <div className="about-copy">
          <span className="eyebrow about-reveal">About The Gym</span>
          <h2 className="section-heading about-reveal" style={{ fontSize: 'clamp(40px, 6vw, 84px)' }}>
            More than
            <br />
            a gym.
          </h2>
          <p className="about-lead about-reveal">
            The Ultimate Gym 2.0 is a training ground, not a room full of equipment. It&rsquo;s
            where strength is built alongside discipline, where consistency matters more than
            motivation, and where a community of people push each other to show up — every day,
            no matter what.
          </p>
          <div className="about-pillars about-reveal">
            <span>Strength</span>
            <span>Discipline</span>
            <span>Community</span>
            <span>Consistency</span>
            <span>Personal Growth</span>
          </div>
        </div>

        <div className="about-img-wrap">
          <img src={aboutImg} alt="Members training together at The Ultimate Gym 2.0" data-cursor="image" />
        </div>
      </div>
    </section>
  );
}
