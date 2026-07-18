import React from 'react';
import { motion } from 'framer-motion';
import { useGuestName } from '../hooks/useGuestName';


// Nhẫn cưới chéo dùng cho Lễ cưới
const RingsLineArt: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 100 50"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    style={style}
  >
    <circle cx="42" cy="25" r="16" />
    <path d="M42,9 A4,4 0 0,1 46,13 L42,13 Z" fill="currentColor" stroke="none" />
    <circle cx="58" cy="25" r="16" />
    <path d="M58,9 A4,4 0 0,1 62,13 L58,13 Z" fill="currentColor" stroke="none" />
  </svg>
);

export const InvitationCard: React.FC = () => {
  const { displayName } = useGuestName();

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        height: '100dvh', // Chiều cao tối ưu di động tránh thanh địa chỉ
        padding: '12px 10px',
        boxSizing: 'border-box',
        backgroundColor: 'transparent',
        overflow: 'hidden'
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="gold-foil-card" // Tích hợp lớp lướt ánh kim vàng sang trọng
        style={{
          width: '100%',
          maxWidth: '390px',
          height: '100%',
          maxHeight: '680px',
          backgroundColor: 'var(--color-cream)',
          border: '1.2px solid rgba(201, 162, 87, 0.22)',
          borderRadius: '10px',
          boxShadow: '0 10px 30px rgba(40, 37, 33, 0.08)',
          padding: '1.5vh 16px 1.5vh 16px', // Đồng bộ padding dọc cân đối trên dưới
          position: 'relative',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          overflow: 'hidden'
        }}
      >
        {/* Óng ánh hạt bụi vàng (12 hạt bay ngẫu nhiên lên trên cực kỳ tinh tế) */}
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', overflow: 'hidden', zIndex: 1 }}>
          <div className="gold-sparkle" style={{ left: '8%', width: '4px', height: '4px', animationDelay: '0s', animationDuration: '6s' }} />
          <div className="gold-sparkle" style={{ left: '22%', width: '3px', height: '3px', animationDelay: '1.5s', animationDuration: '5s' }} />
          <div className="gold-sparkle" style={{ left: '38%', width: '5px', height: '5px', animationDelay: '3s', animationDuration: '7s' }} />
          <div className="gold-sparkle" style={{ left: '52%', width: '3px', height: '3px', animationDelay: '0.8s', animationDuration: '4s' }} />
          <div className="gold-sparkle" style={{ left: '68%', width: '4px', height: '4px', animationDelay: '2.2s', animationDuration: '6.5s' }} />
          <div className="gold-sparkle" style={{ left: '82%', width: '5px', height: '5px', animationDelay: '4.1s', animationDuration: '5.5s' }} />
          <div className="gold-sparkle" style={{ left: '16%', width: '3px', height: '3px', animationDelay: '5s', animationDuration: '6s' }} />
          <div className="gold-sparkle" style={{ left: '34%', width: '4px', height: '4px', animationDelay: '1.1s', animationDuration: '4.5s' }} />
          <div className="gold-sparkle" style={{ left: '46%', width: '3px', height: '3px', animationDelay: '2.7s', animationDuration: '5.2s' }} />
          <div className="gold-sparkle" style={{ left: '62%', width: '5px', height: '5px', animationDelay: '3.6s', animationDuration: '6.2s' }} />
          <div className="gold-sparkle" style={{ left: '76%', width: '3px', height: '3px', animationDelay: '1.9s', animationDuration: '4.8s' }} />
          <div className="gold-sparkle" style={{ left: '90%', width: '4px', height: '4px', animationDelay: '0.3s', animationDuration: '5.8s' }} />
        </div>

        {/* Nút hoa văn góc mờ nhẹ */}
        <div className="corner-border corner-top-left" style={{ width: '12px', height: '12px', zIndex: 3 }} />
        <div className="corner-border corner-top-right" style={{ width: '12px', height: '12px', zIndex: 3 }} />
        <div className="corner-border corner-bottom-left" style={{ width: '12px', height: '12px', zIndex: 3 }} />
        <div className="corner-border corner-bottom-right" style={{ width: '12px', height: '12px', zIndex: 3 }} />

        {/* Tiêu đề thiệp */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', zIndex: 3 }}>
          <span
            style={{
              fontSize: '0.72rem',
              letterSpacing: '0.3em',
              color: 'var(--color-blue-gray)',
              fontWeight: 600,
              fontFamily: 'var(--font-sans)',
              marginBottom: '2px'
            }}
          >
            THIỆP MỜI
          </span>
          <h1
            style={{
              fontFamily: 'var(--font-script)',
              fontSize: 'clamp(2.3rem, 7.5vh, 2.9rem)',
              color: 'var(--color-gold)',
              lineHeight: 0.9,
              margin: '2px 0 10px 0',
              fontWeight: 400,
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}
          >
            Wedding
            <span
              style={{
                display: 'block',
                fontSize: '0.4em',
                fontFamily: 'var(--font-serif)',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                color: 'var(--color-blue-gray)',
                marginTop: '4px',
                fontWeight: 400
              }}
            >
              Invitation ♡
            </span>
          </h1>
        </div>

        {/* Lời ngỏ mời cưới vui nhộn */}
        <div style={{ textAlign: 'center', padding: '0 5px', width: '100%', zIndex: 3 }}>
          <p style={{ fontSize: '0.82rem', color: 'var(--color-dark)', margin: '0 0 2px 0', fontFamily: 'var(--font-sans)', fontWeight: 600 }}>
            📦 Đơn hàng đặc biệt nhất năm:
          </p>
          <p style={{ fontSize: '0.8rem', color: 'var(--color-dark)', margin: '0 0 2px 0', fontFamily: 'var(--font-sans)', lineHeight: 1.4 }}>
            Bao năm làm tráp cưới cho thiên hạ,
          </p>
          <p style={{ fontSize: '0.8rem', color: 'var(--color-dark)', margin: '0 0 10px 0', fontFamily: 'var(--font-sans)', lineHeight: 1.4 }}>
            cuối cùng cũng tới lượt mình "lên đơn". 😆
          </p>
          <p style={{ fontSize: '0.82rem', color: 'var(--color-blue-gray)', margin: '0 0 4px 0', fontFamily: 'var(--font-sans)' }}>
            Vì vậy, mình trân trọng kính mời
          </p>
          <span
            style={{
              fontSize: '1.15rem',
              color: 'var(--color-gold)',
              margin: '2px 0 6px 0',
              fontFamily: 'var(--font-serif)',
              fontWeight: 600,
              fontStyle: 'italic',
              display: 'block',
              lineHeight: '1.2'
            }}
          >
            {displayName || 'Quý Khách'}
          </span>
          <p style={{ fontSize: '0.82rem', color: 'var(--color-blue-gray)', margin: '0', fontFamily: 'var(--font-sans)' }}>
            đến tham dự ngày vui của mình:
          </p>
        </div>

        {/* Cụm 3 ảnh cưới Polaroid xếp hình quạt nghệ thuật (Không tách nền) */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '8px',
            width: '100%',
            position: 'relative',
            height: '155px', // Thiết kế chiều cao vừa vặn cho 3 ảnh nằm trọn
            alignItems: 'flex-end',
            zIndex: 3,
            marginBottom: '4px'
          }}
        >
          {/* Polaroid 1 (Bên Trái - Chú rể VNL_3089.JPG) */}
          <motion.div
            whileHover={{ scale: 1.08, rotate: 0, zIndex: 10 }}
            style={{
              width: '92px',
              backgroundColor: '#fff',
              padding: '5px 5px 15px 5px',
              boxShadow: '0 4px 12px rgba(40, 37, 33, 0.1)',
              border: '1px solid rgba(0,0,0,0.04)',
              transform: 'rotate(-6deg) translateY(4px)',
              transition: 'transform 0.3s ease, z-index 0.3s ease',
              position: 'relative',
              cursor: 'pointer'
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: '-6px',
                left: '50%',
                transform: 'translateX(-50%) rotate(-15deg)',
                width: '32px',
                height: '10px',
                background: 'rgba(216, 210, 195, 0.45)',
                borderLeft: '1px dashed rgba(0,0,0,0.05)',
                borderRight: '1px dashed rgba(0,0,0,0.05)'
              }}
            />
            <img
              src="/images/chú rể/VNL_3089.JPG"
              alt="Groom"
              style={{ width: '100%', height: '85px', objectFit: 'cover', objectPosition: 'center 15%', display: 'block' }}
            />
          </motion.div>

          {/* Polaroid 2 (Ở Giữa - Cặp đôi VNL_4344.JPG) */}
          <motion.div
            whileHover={{ scale: 1.08, rotate: 0, zIndex: 10 }}
            style={{
              width: '98px',
              backgroundColor: '#fff',
              padding: '5px 5px 15px 5px',
              boxShadow: '0 5px 14px rgba(40, 37, 33, 0.12)',
              border: '1px solid rgba(0,0,0,0.04)',
              transform: 'translateY(-2px) rotate(0deg)',
              transition: 'transform 0.3s ease, z-index 0.3s ease',
              position: 'relative',
              cursor: 'pointer',
              zIndex: 2
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: '-6px',
                left: '50%',
                transform: 'translateX(-50%) rotate(2deg)',
                width: '34px',
                height: '10px',
                background: 'rgba(216, 210, 195, 0.45)',
                borderLeft: '1px dashed rgba(0,0,0,0.05)',
                borderRight: '1px dashed rgba(0,0,0,0.05)'
              }}
            />
            <img
              src="/images/both/trắng/VNL_4344.JPG"
              alt="Couple"
              style={{ width: '100%', height: '90px', objectFit: 'cover', objectPosition: 'center 15%', display: 'block' }}
            />
          </motion.div>

          {/* Polaroid 3 (Bên Phải - Cô dâu VNL_3792.JPG) */}
          <motion.div
            whileHover={{ scale: 1.08, rotate: 0, zIndex: 10 }}
            style={{
              width: '92px',
              backgroundColor: '#fff',
              padding: '5px 5px 15px 5px',
              boxShadow: '0 4px 12px rgba(40, 37, 33, 0.1)',
              border: '1px solid rgba(0,0,0,0.04)',
              transform: 'rotate(6deg) translateY(4px)',
              transition: 'transform 0.3s ease, z-index 0.3s ease',
              position: 'relative',
              cursor: 'pointer'
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: '-6px',
                left: '50%',
                transform: 'translateX(-50%) rotate(12deg)',
                width: '32px',
                height: '10px',
                background: 'rgba(216, 210, 195, 0.45)',
                borderLeft: '1px dashed rgba(0,0,0,0.05)',
                borderRight: '1px dashed rgba(0,0,0,0.05)'
              }}
            />
            <img
              src="/images/cô dâu/VNL_3792.JPG"
              alt="Bride"
              style={{ width: '100%', height: '85px', objectFit: 'cover', objectPosition: 'center 15%', display: 'block' }}
            />
          </motion.div>
        </div>

        {/* Tên cô dâu và chú rể viết hoa vàng kim */}
        <div style={{ textAlign: 'center', margin: '4px 0 8px 0', zIndex: 3 }}>
          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.2rem',
              color: 'var(--color-gold)',
              fontWeight: 600,
              letterSpacing: '1.5px',
              textTransform: 'uppercase'
            }}
          >
            Văn Nhật — Quỳnh Nga
          </h2>
        </div>

        {/* Lịch sự kiện (Chỉ có Hôn lễ ở chính giữa theo yêu cầu của bạn) */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', zIndex: 3 }}>
          <div style={{ color: 'var(--color-gold)', fontSize: '0.9rem', marginBottom: '4px' }}>
            ♥
          </div>

          <div style={{ textAlign: 'center', width: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'center', color: 'var(--color-gold)', marginBottom: '3px' }}>
              <RingsLineArt style={{ width: '36px', height: '22px' }} />
            </div>
            <span style={{ fontSize: '0.7rem', letterSpacing: '0.15em', color: 'var(--color-blue-gray)', fontWeight: 600, display: 'block' }}>
              HÔN LỄ
            </span>
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', color: 'var(--color-gold)', fontWeight: 500, display: 'block', margin: '2px 0' }}>
              11h00
            </span>
            <span style={{ fontSize: '0.72rem', color: 'var(--color-dark)', fontWeight: 600, display: 'block' }}>
              NGÀY 08/08/2026
            </span>
          </div>
        </div>

        {/* Địa điểm cưới */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', width: '100%', gap: '4px', zIndex: 3 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--color-gold)' }}>
            <span style={{ fontSize: '0.85rem' }}>📍</span>
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: '0.95rem', fontStyle: 'italic', color: 'var(--color-gold)', fontWeight: 500 }}>
              Địa điểm:
            </span>
          </div>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.05rem', color: '#c4a45a', margin: '1px 0', fontWeight: 600, letterSpacing: '0.5px' }}>
            TƯ GIA NHÀ TRAI
          </h3>
          <p style={{ fontSize: '0.75rem', color: 'var(--color-blue-gray)', fontStyle: 'italic', margin: '0 0 6px 0', padding: '0 5px', lineHeight: 1.3 }}>
            (Buôn Krai, Xã Eahiao, Tỉnh Đăk Lăk)
          </p>

          {/* Nút chỉ đường Google Maps dẫn trực tiếp tới link bản đồ của người dùng */}
          <a
            href="https://maps.app.goo.gl/bRKzLm6PxcDsKZxa9?g_st=ic"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '5px',
              backgroundColor: 'transparent',
              color: 'var(--color-gold)',
              border: '1.2px solid var(--color-gold)',
              padding: '4px 15px',
              borderRadius: '20px',
              fontFamily: 'var(--font-sans)',
              fontWeight: 600,
              fontSize: '0.68rem',
              letterSpacing: '0.03em',
              textDecoration: 'none',
              transition: 'all 0.3s ease',
              outline: 'none',
              cursor: 'pointer',
              height: '28px',
              boxSizing: 'border-box'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--color-gold)';
              e.currentTarget.style.color = 'var(--color-cream)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = 'var(--color-gold)';
            }}
          >
            Chỉ đường Google Maps
          </a>
        </div>

        {/* Lời cảm ơn/chúc mừng cuối thiệp */}
        <div
          style={{
            textAlign: 'center',
            width: '100%',
            borderTop: '1px solid rgba(201, 162, 87, 0.12)',
            paddingTop: '12px',
            paddingBottom: '10px', // Thêm khoảng đệm bottom để chữ và hình tim không bị sát viền dưới
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '6px', // Tăng nhẹ khoảng cách để bố cục thoáng đãng hơn
            zIndex: 3
          }}
        >
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.02rem', fontStyle: 'italic', color: 'var(--color-gold)', margin: 0 }}>
            Nhớ đến chung vui cùng Nhật & Nga nhé 🥰
          </p>
          <span style={{ color: 'var(--color-gold)', fontSize: '0.75rem' }}>
            ♡
          </span>
        </div>

      </motion.div>
    </div>
  );
};
