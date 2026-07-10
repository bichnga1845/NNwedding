import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const row1Images = [
  '/images/both/VNL_3109.JPG',
  '/images/chú rể/VNL_3083.JPG',
  '/images/cô dâu/VNL_3792.JPG',
  '/images/both/VNL_3110.JPG',
  '/images/chú rể/VNL_3084.JPG',
  '/images/cô dâu/VNL_3793.JPG',
  '/images/both/VNL_3111.JPG',
  '/images/chú rể/VNL_3085.JPG',
  '/images/cô dâu/VNL_3794.JPG',
  '/images/both/VNL_3112.JPG',
  '/images/chú rể/VNL_3086.JPG',
  '/images/cô dâu/VNL_3795.JPG',
  '/images/both/VNL_3113.JPG',
  '/images/chú rể/VNL_3087.JPG',
  '/images/cô dâu/VNL_3796.JPG',
  '/images/both/VNL_3114.JPG',
  '/images/chú rể/VNL_3088.JPG',
  '/images/cô dâu/VNL_3797.JPG',
  '/images/both/VNL_3115.JPG',
  '/images/chú rể/VNL_3089.JPG',
  '/images/cô dâu/VNL_3798.JPG',
  '/images/both/VNL_3116.JPG',
];

const row2Images = [
  '/images/both/VNL_3117.JPG',
  '/images/cô dâu/VNL_3799.JPG',
  '/images/chú rể/VNL_3090.JPG',
  '/images/both/VNL_3118.JPG',
  '/images/cô dâu/trắng/VNL_4543.JPG',
  '/images/chú rể/trắng/VNL_3903.JPG',
  '/images/both/VNL_3119.JPG',
  '/images/cô dâu/trắng/VNL_4544.JPG',
  '/images/chú rể/trắng/VNL_3904.JPG',
  '/images/both/VNL_3120.JPG',
  '/images/cô dâu/trắng/VNL_4545.JPG',
  '/images/chú rể/trắng/VNL_3905.JPG',
  '/images/both/trắng/VNL_3940.JPG',
  '/images/cô dâu/trắng/VNL_4546.JPG',
  '/images/chú rể/trắng/VNL_3906.JPG',
  '/images/both/trắng/VNL_3941.JPG',
  '/images/cô dâu/trắng/VNL_4547.JPG',
  '/images/chú rể/trắng/VNL_3907.JPG',
  '/images/both/trắng/VNL_3942.JPG',
  '/images/cô dâu/trắng/VNL_4548.JPG',
  '/images/chú rể/trắng/VNL_3908.JPG',
  '/images/cô dâu/trắng/VNL_4549.JPG',
  '/images/chú rể/trắng/VNL_3909.JPG',
];

// Gộp tất cả ảnh lại cho lightbox chuyển slide mượt mà
const allImages = [...row1Images, ...row2Images];

export const CoupleGallery: React.FC = () => {
  const [photoIndex, setPhotoIndex] = useState<number | null>(null);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (photoIndex === null) return;
    setPhotoIndex((prev) => (prev === 0 ? allImages.length - 1 : (prev ?? 0) - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (photoIndex === null) return;
    setPhotoIndex((prev) => (prev === allImages.length - 1 ? 0 : (prev ?? 0) + 1));
  };

  // Hỗ trợ phím cứng
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (photoIndex === null) return;
      if (e.key === 'Escape') setPhotoIndex(null);
      if (e.key === 'ArrowLeft') setPhotoIndex((prev) => (prev === 0 ? allImages.length - 1 : (prev ?? 0) - 1));
      if (e.key === 'ArrowRight') setPhotoIndex((prev) => (prev === allImages.length - 1 ? 0 : (prev ?? 0) + 1));
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [photoIndex]);

  const handleImageClick = (src: string) => {
    const idx = allImages.indexOf(src);
    if (idx !== -1) {
      setPhotoIndex(idx);
    }
  };

  return (
    <section
      style={{
        width: '100%',
        backgroundColor: 'transparent',
        padding: '80px 0',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      <div style={{ width: '100%', maxWidth: '950px', padding: '0 20px', textAlign: 'center', marginBottom: '40px' }}>
        <span style={{ fontSize: '0.8rem', letterSpacing: '0.2em', color: 'var(--color-blue-gray)', fontWeight: 600 }}>
          ALBUM KỶ NIỆM
        </span>
        <h2 style={{ fontSize: '2rem', color: 'var(--color-gold)', marginTop: '8px', fontFamily: 'var(--font-serif)' }}>
          KHOẢNH KHẮC HẠNH PHÚC
        </h2>
        <div style={{ width: '40px', height: '1px', backgroundColor: 'var(--color-gold)', margin: '15px auto 0' }} />
      </div>

      {/* GALLERY CHẠY NGANG (MARQUEE) */}
      <div className="gallery-marquee-container" style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        {/* HÀNG 1: Chạy sang trái */}
        <div className="marquee-wrapper">
          <div className={`marquee-track scroll-left ${photoIndex !== null ? 'paused' : ''}`}>
            {/* Render lần 1 */}
            {row1Images.map((src, index) => (
              <div key={`r1-${index}`} className="marquee-item-card" onClick={() => handleImageClick(src)}>
                <img src={src} alt="Ảnh cưới ngang 1" loading="lazy" />
              </div>
            ))}
            {/* Render lần 2 để tạo vòng lặp vô hạn */}
            {row1Images.map((src, index) => (
              <div key={`r1-dup-${index}`} className="marquee-item-card" onClick={() => handleImageClick(src)}>
                <img src={src} alt="Ảnh cưới ngang 1" loading="lazy" />
              </div>
            ))}
          </div>
        </div>

        {/* HÀNG 2: Chạy sang phải */}
        <div className="marquee-wrapper">
          <div className={`marquee-track scroll-right ${photoIndex !== null ? 'paused' : ''}`}>
            {/* Render lần 1 */}
            {row2Images.map((src, index) => (
              <div key={`r2-${index}`} className="marquee-item-card" onClick={() => handleImageClick(src)}>
                <img src={src} alt="Ảnh cưới ngang 2" loading="lazy" />
              </div>
            ))}
            {/* Render lần 2 để tạo vòng lặp vô hạn */}
            {row2Images.map((src, index) => (
              <div key={`r2-dup-${index}`} className="marquee-item-card" onClick={() => handleImageClick(src)}>
                <img src={src} alt="Ảnh cưới ngang 2" loading="lazy" />
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* LIGHTBOX MODAL */}
      <AnimatePresence>
        {photoIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPhotoIndex(null)}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100vw',
              height: '100vh',
              backgroundColor: 'rgba(40, 37, 33, 0.96)',
              backdropFilter: 'blur(4px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 99999,
              padding: '20px'
            }}
          >
            <button
              onClick={() => setPhotoIndex(null)}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                background: 'none',
                border: 'none',
                color: '#fff',
                cursor: 'pointer',
                outline: 'none',
                zIndex: 10
              }}
            >
              <X size={32} strokeWidth={1.5} />
            </button>

            <button
              onClick={handlePrev}
              style={{
                position: 'absolute',
                left: '20px',
                background: 'rgba(255,255,255,0.08)',
                border: 'none',
                borderRadius: '50%',
                width: '46px',
                height: '46px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                cursor: 'pointer',
                outline: 'none',
                zIndex: 10
              }}
            >
              <ChevronLeft size={26} />
            </button>

            <motion.div
              initial={{ scale: 0.96 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                position: 'relative',
                maxWidth: '90%',
                maxHeight: '82%',
                boxShadow: '0 12px 48px rgba(0,0,0,0.6)',
                borderRadius: '6px',
                overflow: 'hidden'
              }}
            >
              <img
                src={allImages[photoIndex]}
                alt="Ảnh cưới thu phóng"
                style={{
                  maxWidth: '100%',
                  maxHeight: '80vh',
                  objectFit: 'contain',
                  display: 'block'
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: '12px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  backgroundColor: 'rgba(40, 37, 33, 0.7)',
                  color: '#fff',
                  padding: '5px 16px',
                  borderRadius: '14px',
                  fontSize: '0.75rem',
                  fontFamily: 'var(--font-sans)',
                  letterSpacing: '1px'
                }}
              >
                {photoIndex + 1} / {allImages.length}
              </div>
            </motion.div>

            <button
              onClick={handleNext}
              style={{
                position: 'absolute',
                right: '20px',
                background: 'rgba(255,255,255,0.08)',
                border: 'none',
                borderRadius: '50%',
                width: '46px',
                height: '46px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                cursor: 'pointer',
                outline: 'none',
                zIndex: 10
              }}
            >
              <ChevronRight size={26} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
