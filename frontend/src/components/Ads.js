import React, { useState, useEffect, useRef } from "react";
import SummaryApi from "../common";

const Ads = () => {
  const [ads, setAds] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const slideInterval = useRef(null);

  const fetchAllAds = async () => {
    try {
      const response = await fetch(SummaryApi.getAds.url, {
        credentials: "include",
      });
      const dataResponse = await response.json();
      setAds(dataResponse?.data || []);
    } catch (error) {
      console.error("Error fetching Ads:", error);
    }
  };

  useEffect(() => {
    fetchAllAds();
  }, []);

  useEffect(() => {
    if (ads.length === 0 || isHovered) return;

    slideInterval.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % ads.length);
    }, 4000);

    return () => clearInterval(slideInterval.current);
  }, [ads, isHovered]);

  const goToSlide = (index) => setCurrentIndex(index);
  const goToPrevious = () =>
    setCurrentIndex((prev) => (prev - 1 + ads.length) % ads.length);
  const goToNext = () => setCurrentIndex((prev) => (prev + 1) % ads.length);

  if (ads.length === 0) {
    return (
      <div style={{
        textAlign: 'center',
        padding: '40px 20px',
        width: '100%',
        color: '#64748b',
        fontSize: '16px'
      }}>
        No advertisements available at the moment
      </div>
    );
  }

  return (
    <div style={{ width: '100%', margin: '0' }}>
      <div
        style={{
          position: 'relative',
          backgroundColor: '#ffffff',
          overflow: 'hidden',
          userSelect: 'none'
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Slider */}
        <div style={{ position: 'relative', height: '80vh', overflow: 'hidden' }}>
          {ads.map((ad, index) => (
            <div
              key={ad._id || index}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 0,
                opacity: index === currentIndex ? 1 : 0,
                transform: `translateX(${(index - currentIndex) * 100}%)`,
                transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                backgroundColor: '#ffffff'
              }}
            >
              <img
                src={ad.image}
                alt={ad.title || `Advertisement ${index + 1}`}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                loading="lazy"
              />
            </div>
          ))}

          {/* Navigation arrows */}
          {ads.length > 1 && (
            <>
              <button
                onClick={goToPrevious}
                style={navButtonStyle('left', isHovered)}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = 'rgba(255, 255, 255, 1)';
                  e.target.style.transform = 'translateY(-50%) scale(1.05)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.9)';
                  e.target.style.transform = 'translateY(-50%) scale(1)';
                }}
                aria-label="Previous ad"
              >
                &#8249;
              </button>

              <button
                onClick={goToNext}
                style={navButtonStyle('right', isHovered)}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = 'rgba(255, 255, 255, 1)';
                  e.target.style.transform = 'translateY(-50%) scale(1.05)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.9)';
                  e.target.style.transform = 'translateY(-50%) scale(1)';
                }}
                aria-label="Next ad"
              >
                &#8250;
              </button>
            </>
          )}
        </div>

        {/* Navigation dots */}
        {ads.length > 1 && (
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '16px 20px',
            gap: '8px',
            backgroundColor: '#ffffff',
            borderTop: '1px solid rgba(226, 232, 240, 0.6)'
          }}>
            {ads.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToSlide(idx)}
                style={{
                  width: idx === currentIndex ? '24px' : '8px',
                  height: '8px',
                  borderRadius: '4px',
                  backgroundColor: idx === currentIndex ? '#2563eb' : '#cbd5e1',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  transform: idx === currentIndex ? 'scale(1)' : 'scale(0.8)'
                }}
                onMouseEnter={(e) => {
                  if (idx !== currentIndex) {
                    e.target.style.backgroundColor = '#94a3b8';
                    e.target.style.transform = 'scale(1)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (idx !== currentIndex) {
                    e.target.style.backgroundColor = '#cbd5e1';
                    e.target.style.transform = 'scale(0.8)';
                  }
                }}
                aria-label={`Go to ad ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const navButtonStyle = (side, isHovered) => ({
  position: 'absolute',
  [side]: '16px',
  top: '50%',
  transform: 'translateY(-50%)',
  width: '44px',
  height: '44px',
  borderRadius: '50%',
  backgroundColor: 'rgba(255, 255, 255, 0.9)',
  border: '1px solid rgba(226, 232, 240, 0.8)',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '18px',
  color: '#374151',
  transition: 'all 0.2s ease',
  opacity: isHovered ? 1 : 0.7,
  backdropFilter: 'blur(4px)',
  zIndex: 10
});

export default Ads;
