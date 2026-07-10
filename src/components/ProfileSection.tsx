import React, { useState, useEffect } from 'react';
import { motion, type Variants } from 'framer-motion';
import { weddingData } from '../data/wedding';
import { CornerFloralTopLeft, CornerFloralBottomRight } from './SVGDecorations';

// Component Placeholder cho ảnh đôi nếu tệp bị lỗi
const PhotoPlaceholder: React.FC = () => (
  <div
    style={{
      width: '100%',
      height: 'clamp(280px, 45vw, 450px)',
      borderRadius: 'var(--radius-md)',
      backgroundColor: 'var(--color-cream)',
      border: '1.5px solid rgba(201, 162, 87, 0.3)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}
  >
    <CornerFloralTopLeft
      style={{
        position: 'absolute',
        top: '12px',
        left: '12px',
        width: '50px',
        height: '50px',
        color: 'rgba(201, 162, 87, 0.18)',
      }}
    />
    <CornerFloralBottomRight
      style={{
        position: 'absolute',
        bottom: '12px',
        right: '12px',
        width: '50px',
        height: '50px',
        color: 'rgba(201, 162, 87, 0.18)',
      }}
    />
    <div
      style={{
        width: '55px',
        height: '55px',
        borderRadius: '50%',
        border: '1px solid rgba(201, 162, 87, 0.25)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'var(--font-serif)',
        color: 'var(--color-gold)',
        fontWeight: 'bold',
        fontSize: '1rem',
        marginBottom: '15px'
      }}
    >
      NN
    </div>
    <span
      style={{
        fontFamily: 'var(--font-serif)',
        fontSize: '0.85rem',
        letterSpacing: '0.15em',
        color: 'var(--color-blue-gray)',
        fontWeight: 600
      }}
    >
      ẢNH CÔ DÂU & CHÚ RỂ
    </span>
  </div>
);

export const ProfileSection: React.FC = () => {
  const { couple, images } = weddingData;
  const [coupleImgError, setCoupleImgError] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
  }, []);

  const revealVariants: Variants = {
    hidden: { opacity: 0, scale: prefersReducedMotion ? 1 : 0.97 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 1.0, ease: 'easeOut' }
    }
  };

  return (
    <section
      style={{
        width: '100%',
        backgroundColor: 'transparent', // Trong suốt để lộ hình watermark chìm
        padding: '80px 20px 60px 20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        overflow: 'hidden'
      }}
    >
      <div className="container" style={{ width: '100%', maxWidth: '820px' }}>
        
        {/* KHUNG TRƯNG BÀY ẢNH ĐÔI LỚN */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={revealVariants}
          style={{
            width: '100%',
            textAlign: 'center'
          }}
        >
          <div
            className={prefersReducedMotion ? "" : "shimmer-sweep"}
            style={{
              width: '100%',
              aspectRatio: '3/2', // Sử dụng tỉ lệ 3:2 chuẩn nghệ thuật tránh cắt xén quá mức
              borderRadius: 'var(--radius-md)',
              border: '2.5px solid var(--color-gold)',
              boxShadow: 'var(--shadow-medium)',
              overflow: 'hidden',
              position: 'relative',
              marginBottom: '25px',
              backgroundColor: 'var(--color-cream)'
            }}
          >
            {coupleImgError ? (
              <PhotoPlaceholder />
            ) : (
              <motion.img
                src={images.couple}
                alt="Cô dâu và Chú rể - Văn Nhật & Quỳnh Nga"
                onError={() => setCoupleImgError(true)}
                whileHover={prefersReducedMotion ? {} : { scale: 1.015 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center 15%', // Di chuyển tiêu điểm lên trên để nhìn rõ mặt
                  display: 'block'
                }}
              />
            )}
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.5rem, 6vw, 2.2rem)',
              color: 'var(--color-gold)',
              fontWeight: 400,
              letterSpacing: '0.05em',
              margin: '10px 0 4px 0'
            }}
          >
            {couple.groomShortName} & {couple.brideShortName}
          </h2>
          <span
            style={{
              fontSize: '0.85rem',
              letterSpacing: '0.25em',
              color: 'var(--color-blue-gray)',
              fontWeight: 600,
              display: 'block'
            }}
          >
            08.08.2026
          </span>
        </motion.div>

      </div>
    </section>
  );
};
