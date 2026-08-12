import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../gsapSetup';
import { Star } from 'lucide-react';
import './Reviews.css';

export default function Reviews() {
  const rootRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const counter = { val: 0 };
      gsap.fromTo(
        counter,
        { val: 0 },
        {
          val: 281,
          duration: 1.6,
          ease: 'power2.out',
          snap: { val: 1 },
          scrollTrigger: { trigger: rootRef.current, start: 'top 75%', once: true },
          onUpdate: () => {
            const el = rootRef.current?.querySelector('.reviews-count');
            if (el) el.textContent = Math.round(counter.val);
          },
        }
      );

      gsap.fromTo(
        '.reviews-reveal',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: rootRef.current, start: 'top 78%' },
        }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className="reviews">
      <div className="container reviews-inner">
        <span className="reviews-rating reviews-reveal">5.0</span>
        <div className="reviews-stars reviews-reveal" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={22} fill="currentColor" strokeWidth={0} />
          ))}
        </div>
        <div className="reviews-reveal">
          <span className="reviews-count">0</span>
          <span className="reviews-label"> 5-Star Reviews</span>
        </div>
        <p className="reviews-note reviews-reveal">Every single review, five stars.</p>
      </div>
    </section>
  );
}
