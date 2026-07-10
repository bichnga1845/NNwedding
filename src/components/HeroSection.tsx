import React from 'react';
import { motion, type Variants } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { FlourishLine } from './SVGDecorations';
import { weddingData } from '../data/wedding';

export const HeroSection: React.FC = () => {
  // Animation variants cho việc hiện chữ (reveal)
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.25,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.0, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const dateVariants: Variants = {
    hidden: { opacity: 0, x: 15 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '60px 20px 140px 20px', // Tăng padding-bottom để nhường chỗ cho ảnh nổi
        overflow: 'hidden',
        // Hình nền cưới cỡ lớn chìm kết hợp overlay tối màu sang trọng
        backgroundImage: 'linear-gradient(rgba(40, 37, 33, 0.45), rgba(40, 37, 33, 0.45)), url("/images/hero-bg.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center 18%', // Tiêu điểm 18% chiều cao ảnh để luôn thấy mặt cô dâu chú rể trên di động
        backgroundAttachment: 'scroll',
      }}
    >
      {/* Ngày tháng xếp dọc góc trên bên phải (bản màu trắng đồng bộ nền ảnh) */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          visible: { transition: { staggerChildren: 0.15 } },
        }}
        style={{
          position: 'absolute',
          top: '40px',
          right: 'clamp(20px, 6vw, 60px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          fontFamily: 'var(--font-serif)',
          fontSize: '1.6rem',
          fontWeight: 500,
          color: '#fff',
          lineHeight: '1.2',
          letterSpacing: '0.1em',
          borderLeft: '1.5px solid rgba(255, 255, 255, 0.4)',
          paddingLeft: '10px',
          zIndex: 5,
        }}
      >
        <motion.span variants={dateVariants}>08</motion.span>
        <motion.span variants={dateVariants} style={{ fontSize: '1rem', opacity: 0.6, margin: '2px 0' }}>/</motion.span>
        <motion.span variants={dateVariants}>08</motion.span>
        <motion.span variants={dateVariants} style={{ fontSize: '1rem', opacity: 0.6, margin: '2px 0' }}>/</motion.span>
        <motion.span variants={dateVariants}>26</motion.span>
      </motion.div>

      {/* Khung nội dung chính giữa */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{
          textAlign: 'center',
          zIndex: 3,
          maxWidth: '650px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          marginTop: '-40px'
        }}
      >
        {/* Dòng chữ phụ trên cùng */}
        <motion.span
          variants={itemVariants}
          style={{
            fontSize: '0.8rem',
            letterSpacing: '0.25em',
            color: 'rgba(255, 255, 255, 0.9)',
            fontWeight: 600,
            marginBottom: '15px',
          }}
        >
          SAVE THE DATE
        </motion.span>

        {/* Tên Chú Rể */}
        <motion.h1
          variants={itemVariants}
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2.2rem, 8vw, 3.8rem)',
            fontWeight: 400,
            letterSpacing: '0.05em',
            color: '#fff',
            lineHeight: 1.1,
          }}
        >
          {weddingData.couple.groomShortName}
        </motion.h1>

        {/* Chữ and viết tay nối hai tên */}
        <motion.span
          variants={itemVariants}
          className="script-text"
          style={{
            fontSize: 'clamp(2.5rem, 9vw, 4rem)',
            margin: '6px 0',
            fontStyle: 'italic',
            color: '#fff'
          }}
        >
          and
        </motion.span>

        {/* Tên Cô Dâu */}
        <motion.h1
          variants={itemVariants}
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2.2rem, 8vw, 3.8rem)',
            fontWeight: 400,
            letterSpacing: '0.05em',
            color: '#fff',
            lineHeight: 1.1,
          }}
        >
          {weddingData.couple.brideShortName}
        </motion.h1>

        {/* Nét vẽ nghệ thuật vàng tự vẽ dưới tên */}
        <div style={{ width: '220px', height: '30px', margin: '15px 0' }}>
          <FlourishLine className="decor-gold" delay={1.0} style={{ filter: 'brightness(1.2)' }} />
        </div>

        {/* Lời dẫn ngắn thân mật */}
        <motion.p
          variants={itemVariants}
          style={{
            fontSize: 'clamp(0.85rem, 4vw, 0.95rem)',
            color: 'rgba(255, 255, 255, 0.92)',
            maxWidth: '380px',
            lineHeight: '1.6',
            margin: '8px 0 20px 0',
            padding: '0 15px',
          }}
        >
          Chúng mình trân trọng mời bạn đến chung vui trong ngày hạnh phúc nhất của hai chúng mình.
        </motion.p>

        {/* Ngày tháng trang trọng */}
        <motion.h3
          variants={itemVariants}
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1rem, 5vw, 1.25rem)',
            letterSpacing: '0.15em',
            color: 'var(--color-gold)',
            fontWeight: 500,
            filter: 'brightness(1.1)'
          }}
        >
          08 THÁNG 08 NĂM 2026
        </motion.h3>
      </motion.div>

      {/* Ảnh cô dâu & chú rể dạng thẻ nổi (Polaroid cards) đè chồng mép dưới */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        style={{
          position: 'absolute',
          bottom: '-110px',
          display: 'flex',
          justifyContent: 'center',
          gap: 'clamp(12px, 3.5vw, 30px)',
          width: '100%',
          padding: '0 20px',
          zIndex: 10,
        }}
      >
        {/* Thẻ Chú Rể */}
        <motion.div
          variants={itemVariants}
          whileHover={{ y: -6, transition: { duration: 0.3 } }}
          style={{
            width: 'clamp(125px, 35vw, 175px)',
            backgroundColor: '#fff',
            padding: '6px 6px 12px 6px',
            borderRadius: '4px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.16)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <div style={{ width: '100%', aspectRatio: '3/4', overflow: 'hidden', borderRadius: '2px' }}>
            <img 
              src="/images/groom.jpg" 
              alt="Chú rể Văn Nhật" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
            />
          </div>
          <span style={{ fontSize: '0.62rem', color: 'var(--color-blue-gray)', letterSpacing: '0.1em', fontWeight: 600, marginTop: '8px' }}>
            CHÚ RỂ
          </span>
          <span style={{ fontFamily: 'var(--font-serif)', fontSize: '0.9rem', color: 'var(--color-dark)', fontWeight: 600, marginTop: '1px' }}>
            {weddingData.couple.groomShortName}
          </span>
        </motion.div>

        {/* Thẻ Cô Dâu */}
        <motion.div
          variants={itemVariants}
          whileHover={{ y: -6, transition: { duration: 0.3 } }}
          style={{
            width: 'clamp(125px, 35vw, 175px)',
            backgroundColor: '#fff',
            padding: '6px 6px 12px 6px',
            borderRadius: '4px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.16)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <div style={{ width: '100%', aspectRatio: '3/4', overflow: 'hidden', borderRadius: '2px' }}>
            <img 
              src="/images/bride.jpg" 
              alt="Cô dâu Quỳnh Nga" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
            />
          </div>
          <span style={{ fontSize: '0.62rem', color: 'var(--color-blue-gray)', letterSpacing: '0.1em', fontWeight: 600, marginTop: '8px' }}>
            CÔ DÂU
          </span>
          <span style={{ fontFamily: 'var(--font-serif)', fontSize: '0.9rem', color: 'var(--color-dark)', fontWeight: 600, marginTop: '1px' }}>
            {weddingData.couple.brideShortName}
          </span>
        </motion.div>
      </motion.div>

      {/* Chỉ dẫn kéo xuống dưới cùng */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="bounce-animation"
        style={{
          position: 'absolute',
          bottom: '125px', // Đẩy lên cao hơn ảnh thẻ nổi
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '4px',
          color: 'rgba(255, 255, 255, 0.8)',
          fontSize: '0.75rem',
          letterSpacing: '0.15em',
          cursor: 'pointer',
          zIndex: 5,
        }}
        onClick={() => {
          window.scrollTo({
            top: window.innerHeight,
            behavior: 'smooth',
          });
        }}
      >
        <span>Kéo xuống</span>
        <ChevronDown size={14} style={{ color: 'var(--color-gold)', filter: 'brightness(1.2)' }} />
      </motion.div>
    </section>
  );
};
