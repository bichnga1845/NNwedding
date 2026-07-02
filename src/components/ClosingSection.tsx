import React from 'react';
import { motion, type Variants } from 'framer-motion';
import { FlourishLine, CornerFloralTopLeft, CornerFloralBottomRight } from './SVGDecorations';
import { weddingData } from '../data/wedding';

export const ClosingSection: React.FC = () => {
  const fadeUpVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' }
    }
  };

  return (
    <section
      style={{
        position: 'relative',
        width: '100%',
        padding: '120px 20px 60px 20px',
        backgroundColor: 'var(--color-cream)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        overflow: 'hidden',
        borderTop: '1px solid rgba(201, 162, 87, 0.15)'
      }}
    >
      {/* Họa tiết góc mờ tinh tế */}
      <CornerFloralTopLeft
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 'clamp(80px, 20vw, 150px)',
          height: 'clamp(80px, 20vw, 150px)',
          color: 'rgba(201, 162, 87, 0.15)',
          pointerEvents: 'none'
        }}
      />
      <CornerFloralBottomRight
        style={{
          position: 'absolute',
          bottom: 0,
          right: 0,
          width: 'clamp(80px, 20vw, 150px)',
          height: 'clamp(80px, 20vw, 150px)',
          color: 'rgba(201, 162, 87, 0.15)',
          pointerEvents: 'none'
        }}
      />

      <div className="container" style={{ width: '100%', maxWidth: '600px', zIndex: 3, textAlign: 'center' }}>
        
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeUpVariants}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        >
          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '2.2rem',
              color: 'var(--color-gold)',
              marginBottom: '15px',
              letterSpacing: '0.05em'
            }}
          >
            CẢM ƠN BẠN
          </h2>

          <p
            style={{
              fontSize: '0.95rem',
              color: 'var(--color-blue-gray)',
              lineHeight: 1.7,
              maxWidth: '440px',
              marginBottom: '20px',
              padding: '0 10px'
            }}
          >
            Vì đã dành thời gian đến chung vui và chứng kiến khoảnh khắc đặc biệt của chúng mình.
          </p>

          <h3
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.4rem',
              color: 'var(--color-dark)',
              fontWeight: 500,
              letterSpacing: '0.05em',
              marginTop: '10px'
            }}
          >
            {weddingData.couple.groomShortName} & {weddingData.couple.brideShortName}
          </h3>

          <span
            style={{
              fontSize: '0.85rem',
              letterSpacing: '0.15em',
              color: 'var(--color-gold)',
              fontWeight: 500,
              marginTop: '4px',
              display: 'block'
            }}
          >
            08.08.2026
          </span>

          {/* Đường vẽ flourish ở kết */}
          <div style={{ width: '160px', height: '24px', margin: '20px 0 60px 0' }}>
            <FlourishLine className="decor-gold" delay={0.2} />
          </div>
        </motion.div>

        {/* Chân trang (Footer) tối giản và trang nhã */}
        <div
          style={{
            borderTop: '1px solid rgba(201, 162, 87, 0.15)',
            paddingTop: '25px',
            fontSize: '0.75rem',
            color: 'var(--color-blue-gray)',
            letterSpacing: '0.1em',
            opacity: 0.8
          }}
        >
          Wedding Invitation of {weddingData.couple.groomShortName} & {weddingData.couple.brideShortName}
        </div>

      </div>
    </section>
  );
};
