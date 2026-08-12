import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../gsapSetup';
import { MapPin, Navigation, ExternalLink } from 'lucide-react';
import './Location.css';

const ADDRESS =
  '1-2-607/75/76, LIC Colony Road, behind NTR Stadium, Ambedkar Nagar, Gandhi Nagar, Hyderabad, Telangana 500080';
const MAPS_QUERY = encodeURIComponent('The Ultimate Gym 2.0, ' + ADDRESS);
const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${MAPS_QUERY}`;
const VIEW_URL = `https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`;

export default function Location() {
  const rootRef = useRef(null);
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.location-reveal',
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
    <section id="location" ref={rootRef} className="location">
      <div className="container location-grid">
        <div className="location-copy">
          <span className="eyebrow location-reveal">Location</span>
          <h2 className="section-heading location-reveal" style={{ fontSize: 'clamp(36px, 5vw, 60px)' }}>
            Find the floor.
          </h2>

          <div className="location-address location-reveal">
            <MapPin size={18} />
            <p>
              1-2-607/75/76, LIC Colony Road,
              <br />
              behind NTR Stadium, Ambedkar Nagar,
              <br />
              Gandhi Nagar, Hyderabad, Telangana 500080
            </p>
          </div>

          <div className="location-actions location-reveal">
            <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary" data-cursor="link">
              <Navigation size={15} />
              Get Directions
            </a>
            <a href={VIEW_URL} target="_blank" rel="noopener noreferrer" className="btn btn-outline" data-cursor="link">
              <ExternalLink size={15} />
              Open in Google Maps
            </a>
          </div>
        </div>

        <div className="location-map location-reveal">
          {apiKey ? (
            <iframe
              title="The Ultimate Gym 2.0 location"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=${MAPS_QUERY}`}
              allowFullScreen
            />
          ) : (
            <a
              href={VIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="location-map-fallback"
              data-cursor="link"
            >
              <MapPin size={30} />
              <span>Map preview needs a Google Maps API key.</span>
              <span className="location-map-fallback-cta">Open location in Google Maps →</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
