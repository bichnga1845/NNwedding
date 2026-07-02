import React from 'react';
import { motion, type Variants } from 'framer-motion';
import { useGuestName } from '../hooks/useGuestName';

export const MainInvitation: React.FC = () => {
  const { displayName } = useGuestName();

  // Kích thước chữ động cho tên khách mời để giữ layout cân đối
  const getGuestFontSize = (name: string) => {
    if (name.length > 25) return 'clamp(1.2rem, 5vw, 1.5rem)';
    if (name.length > 15) return 'clamp(1.4rem, 6vw, 1.8rem)';
    return 'clamp(1.6rem, 7vw, 2.2rem)';
  };

  const scaleUpVariants: Variants = {
    hidden: { opacity: 0, scale: 0.96 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 1.0, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section
      style={{
        position: 'relative',
        width: '100%',
        padding: '80px 20px',
        backgroundColor: 'var(--color-cream)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        overflow: 'hidden'
      }}
    >
      <div className="container" style={{ width: '100%', maxWidth: '650px' }}>
        
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={scaleUpVariants}
          className="paper-card"
          style={{
            textAlign: 'center',
            padding: '50px 30px',
            border: '1px solid rgba(201, 162, 87, 0.3)',
            boxShadow: 'var(--shadow-medium)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
          }}
        >
          {/* Họa tiết các góc */}
          <div className="corner-border corner-top-left" style={{ width: '25px', height: '25px' }} />
          <div className="corner-border corner-top-right" style={{ width: '25px', height: '25px' }} />
          <div className="corner-border corner-bottom-left" style={{ width: '25px', height: '25px' }} />
          <div className="corner-border corner-bottom-right" style={{ width: '25px', height: '25px' }} />

          <span
            style={{
              fontSize: '0.8rem',
              letterSpacing: '0.25em',
              color: 'var(--color-blue-gray)',
              fontWeight: 600,
              display: 'block',
              marginBottom: '15px'
            }}
          >
            TRÂN TRỌNG KÍNH MỜI
          </span>

          {/* Tên khách mời cá nhân hóa hoặc đường chấm chấm */}
          <div style={{ margin: '20px 0', minHeight: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%' }}>
            {displayName ? (
              <h2
                style={{
                  fontFamily: 'var(--font-serif)',
                  color: 'var(--color-gold)',
                  fontWeight: 600,
                  fontSize: getGuestFontSize(displayName),
                  lineHeight: 1.3,
                  maxWidth: '100%',
                  wordBreak: 'break-word',
                  padding: '0 10px'
                }}
              >
                {displayName}
              </h2>
            ) : (
              <span
                style={{
                  color: 'var(--color-gold)',
                  fontSize: '1.25rem',
                  letterSpacing: '3px',
                  opacity: 0.6,
                  userSelect: 'none'
                }}
              >
                ............................................................
              </span>
            )}
          </div>

          <p
            style={{
              fontSize: 'clamp(0.9rem, 4.5vw, 1.05rem)',
              color: 'var(--color-dark)',
              maxWidth: '460px',
              lineHeight: 1.7,
              marginBottom: '35px'
            }}
          >
            Đến dự buổi tiệc chung vui cùng gia đình chúng tôi
          </p>

          <div
            style={{
              width: '80%',
              height: '1px',
              backgroundColor: 'rgba(201, 162, 87, 0.2)',
              margin: '0 auto 25px auto'
            }}
          />
          <p
            style={{
              fontSize: '0.85rem',
              color: 'var(--color-blue-gray)',
              fontStyle: 'italic',
              maxWidth: '380px',
              lineHeight: 1.6,
              marginBottom: '20px'
            }}
          >
            “Sự hiện diện của quý khách là niềm vinh hạnh cho gia đình chúng tôi.”
          </p>
          <span
            style={{
              fontSize: '0.9rem',
              letterSpacing: '0.2em',
              color: 'var(--color-gold)',
              fontWeight: 600
            }}
          >
            TRÂN TRỌNG KÍNH MỜI!
          </span>

        </motion.div>
        
      </div>
    </section>
  );
};
