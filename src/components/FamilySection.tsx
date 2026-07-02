import React from 'react';
import { motion, type Variants } from 'framer-motion';
import { weddingData } from '../data/wedding';
import { RingsLineArt } from './SVGDecorations';

export const FamilySection: React.FC = () => {
  const { couple, groomFamily, brideFamily, groomWedding } = weddingData;

  const fadeUpVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.25, 1, 0.5, 1] }
    }
  };

  return (
    <section
      style={{
        position: 'relative',
        width: '100%',
        padding: '160px 20px 100px 20px',
        backgroundColor: 'var(--color-ivory)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        overflow: 'hidden'
      }}
    >
      <div className="container" style={{ width: '100%', maxWidth: '900px' }}>
        
        {/* Tiêu đề Section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUpVariants}
          style={{ textAlign: 'center', marginBottom: '60px' }}
        >
          <span style={{ fontSize: '0.8rem', letterSpacing: '0.2em', color: 'var(--color-blue-gray)', fontWeight: 600 }}>TIN VUI CHUNG ĐÔI</span>
          <h2 style={{ fontSize: '2rem', color: 'var(--color-gold)', marginTop: '8px', fontFamily: 'var(--font-serif)' }}>
            LỄ TÂN HÔN
          </h2>
          <div style={{ width: '40px', height: '1px', backgroundColor: 'var(--color-gold)', margin: '15px auto 0' }} />
        </motion.div>

        {/* Khung chia 2 bên gia đình */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '40px',
            marginBottom: '60px',
            width: '100%'
          }}
        >
          {/* NHÀ TRAI */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUpVariants}
            className="paper-card"
            style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
          >
            <div className="corner-border corner-top-left" />
            <div className="corner-border corner-top-right" />
            <div className="corner-border corner-bottom-left" />
            <div className="corner-border corner-bottom-right" />
            
            <div>
              <h3 style={{ color: 'var(--color-gold)', fontSize: '1.25rem', letterSpacing: '0.1em', marginBottom: '20px' }}>
                NHÀ TRAI
              </h3>
              <div style={{ margin: '15px 0', fontSize: '0.95rem', color: 'var(--color-dark)' }}>
                <p style={{ marginBottom: '6px' }}>Ông: <strong style={{ fontWeight: 600 }}>{groomFamily.father}</strong></p>
                <p>Bà: <strong style={{ fontWeight: 600 }}>{groomFamily.mother}</strong></p>
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--color-blue-gray)', fontStyle: 'italic', padding: '0 15px', marginTop: '10px' }}>
                {groomFamily.address}
              </p>
            </div>
            
            <div style={{ marginTop: '30px' }}>
              <div style={{ fontSize: '0.75rem', letterSpacing: '0.15em', color: 'var(--color-blue-gray)', fontWeight: 600 }}>
                {groomFamily.birthOrder}
              </div>
              <h4 style={{ fontSize: '1.5rem', color: 'var(--color-gold)', marginTop: '8px', fontFamily: 'var(--font-serif)', fontWeight: 500 }}>
                {couple.groomName}
              </h4>
            </div>
          </motion.div>

          {/* NHÀ GÁI */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUpVariants}
            className="paper-card"
            style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
          >
            <div className="corner-border corner-top-left" />
            <div className="corner-border corner-top-right" />
            <div className="corner-border corner-bottom-left" />
            <div className="corner-border corner-bottom-right" />

            <div>
              <h3 style={{ color: 'var(--color-gold)', fontSize: '1.25rem', letterSpacing: '0.1em', marginBottom: '20px' }}>
                NHÀ GÁI
              </h3>
              <div style={{ margin: '15px 0', fontSize: '0.95rem', color: 'var(--color-dark)' }}>
                <p style={{ marginBottom: '6px' }}>Ông: <strong style={{ fontWeight: 600 }}>{brideFamily.father}</strong></p>
                <p>Bà: <strong style={{ fontWeight: 600 }}>{brideFamily.mother}</strong></p>
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--color-blue-gray)', fontStyle: 'italic', padding: '0 15px', marginTop: '10px' }}>
                {brideFamily.address}
              </p>
            </div>

            <div style={{ marginTop: '30px' }}>
              <div style={{ fontSize: '0.75rem', letterSpacing: '0.15em', color: 'var(--color-blue-gray)', fontWeight: 600 }}>
                {brideFamily.birthOrder}
              </div>
              <h4 style={{ fontSize: '1.5rem', color: 'var(--color-gold)', marginTop: '8px', fontFamily: 'var(--font-serif)', fontWeight: 500 }}>
                {couple.brideName}
              </h4>
            </div>
          </motion.div>
        </div>

        {/* Biểu tượng liên kết line-art giữa hai bên gia đình */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUpVariants}
          style={{ display: 'flex', justifyContent: 'center', margin: '30px 0 50px 0', color: 'var(--color-gold)' }}
        >
          <RingsLineArt style={{ width: '80px', height: '40px' }} />
        </motion.div>

        {/* Nội dung báo tin & địa điểm cử hành hôn lễ */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUpVariants}
          style={{
            textAlign: 'center',
            backgroundColor: 'var(--color-cream)',
            border: '1px solid rgba(201, 162, 87, 0.2)',
            borderRadius: 'var(--radius-md)',
            padding: '40px 20px',
            boxShadow: 'var(--shadow-light)'
          }}
        >
          <span style={{ fontSize: '0.8rem', letterSpacing: '0.15em', color: 'var(--color-blue-gray)', fontWeight: 600 }}>
            TRÂN TRỌNG BÁO TIN
          </span>
          <p style={{ fontSize: '1.05rem', margin: '10px 0 30px 0', fontFamily: 'var(--font-serif)' }}>
            Lễ tân hôn của con chúng tôi
          </p>

          <span style={{ fontSize: '0.75rem', letterSpacing: '0.15em', color: 'var(--color-blue-gray)', fontWeight: 600 }}>
            HÔN LỄ ĐƯỢC CỬ HÀNH TẠI
          </span>
          <h3 style={{ fontSize: '1.4rem', color: 'var(--color-gold)', margin: '8px 0 4px 0', fontFamily: 'var(--font-serif)', fontWeight: 500 }}>
            {groomWedding.venue}
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--color-blue-gray)', fontStyle: 'italic', marginBottom: '25px' }}>
            ({groomFamily.address})
          </p>

          <div
            style={{
              display: 'inline-block',
              borderTop: '1px solid rgba(201, 162, 87, 0.3)',
              borderBottom: '1px solid rgba(201, 162, 87, 0.3)',
              padding: '12px 30px',
              margin: '5px 0'
            }}
          >
            <h4 style={{ fontSize: '1.25rem', color: 'var(--color-dark)', fontWeight: 600, fontFamily: 'var(--font-serif)' }}>
              11 GIỜ 00 | 08.08.2026
            </h4>
          </div>

          <p style={{ fontSize: '0.85rem', color: 'var(--color-blue-gray)', marginTop: '12px' }}>
            Nhằm ngày {groomWedding.lunarDate}
          </p>
        </motion.div>

      </div>
    </section>
  );
};
