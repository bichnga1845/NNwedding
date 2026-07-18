import React from 'react';
import { motion } from 'framer-motion';
import { useGuestName } from '../hooks/useGuestName';

// Ly rượu chúc mừng dùng cho Tiệc thân mật
const WineGlassesLineArt: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 100 60"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    style={style}
  >
    <path d="M36,44 L44,44 M40,44 L40,32 M32,16 L48,16 L42,32 L34,32 Z" />
    <path d="M34,22 L46,22" strokeWidth="0.8" strokeDasharray="2,2" />
    <path d="M64,44 L56,44 M60,44 L60,32 M68,16 L52,16 L58,32 L66,32 Z" />
    <path d="M66,22 L54,22" strokeWidth="0.8" strokeDasharray="2,2" />
    <path d="M50,11 L50,15 M48,13 L52,13" strokeWidth="1" />
  </svg>
);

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
    {/* Nhẫn trái */}
    <circle cx="42" cy="25" r="16" />
    <path d="M42,9 A4,4 0 0,1 46,13 L42,13 Z" fill="currentColor" stroke="none" />
    {/* Nhẫn phải lồng chéo */}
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
        minHeight: '100vh',
        padding: '40px 15px',
        boxSizing: 'border-box',
        backgroundColor: 'transparent'
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.0, ease: 'easeOut' }}
        style={{
          width: '100%',
          maxWidth: '430px',
          backgroundColor: 'var(--color-cream)',
          border: '1px solid rgba(201, 162, 87, 0.22)',
          borderRadius: '12px',
          boxShadow: '0 15px 45px rgba(40, 37, 33, 0.1)',
          padding: '45px 25px 35px 25px',
          position: 'relative',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center'
        }}
      >
        {/* Nút hoa văn góc mờ trên thiệp giấy */}
        <div className="corner-border corner-top-left" style={{ width: '15px', height: '15px' }} />
        <div className="corner-border corner-top-right" style={{ width: '15px', height: '15px' }} />
        <div className="corner-border corner-bottom-left" style={{ width: '15px', height: '15px' }} />
        <div className="corner-border corner-bottom-right" style={{ width: '15px', height: '15px' }} />

        {/* Tiêu đề thiệp */}
        <span
          style={{
            fontSize: '0.8rem',
            letterSpacing: '0.35em',
            color: 'var(--color-blue-gray)',
            fontWeight: 600,
            fontFamily: 'var(--font-sans)',
            marginBottom: '6px'
          }}
        >
          THIỆP MỜI
        </span>
        <h1
          style={{
            fontFamily: 'var(--font-script)',
            fontSize: 'clamp(2.8rem, 11vw, 3.6rem)',
            color: 'var(--color-gold)',
            lineHeight: 0.9,
            margin: '5px 0 25px 0',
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
              fontSize: '0.42em',
              fontFamily: 'var(--font-serif)',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              color: 'var(--color-blue-gray)',
              marginTop: '6px',
              fontWeight: 400
            }}
          >
            Invitation ♡
          </span>
        </h1>

        {/* Lời ngỏ mời cưới vui nhộn */}
        <div style={{ textAlign: 'center', marginBottom: '30px', padding: '0 10px' }}>
          <p style={{ fontSize: '0.88rem', color: 'var(--color-dark)', margin: '0 0 6px 0', fontFamily: 'var(--font-sans)', lineHeight: 1.5 }}>
            Sau nhiều năm cân nhắc và đắn đo,
          </p>
          <p style={{ fontSize: '0.88rem', color: 'var(--color-dark)', margin: '0 0 16px 0', fontFamily: 'var(--font-sans)', lineHeight: 1.5 }}>
            mình quyết định chốt đơn lấy vợ! 😂
          </p>
          <p style={{ fontSize: '0.9rem', color: 'var(--color-blue-gray)', margin: '0 0 6px 0', fontFamily: 'var(--font-sans)', lineHeight: 1.5 }}>
            Vì vậy, mình trân trọng kính mời
          </p>
          <span
            style={{
              fontSize: '1.25rem',
              color: 'var(--color-gold)',
              margin: '2px 0 8px 0',
              fontFamily: 'var(--font-serif)',
              fontWeight: 600,
              fontStyle: 'italic',
              display: 'block'
            }}
          >
            {displayName || 'Quý Khách'}
          </span>
          <p style={{ fontSize: '0.9rem', color: 'var(--color-blue-gray)', margin: '0', fontFamily: 'var(--font-sans)', lineHeight: 1.5 }}>
            đến tham dự ngày vui của mình:
          </p>
        </div>

        {/* Cặp ảnh Polaroid dán băng dính nghiêng nghệ thuật */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '12px',
            width: '100%',
            marginBottom: '35px',
            position: 'relative',
            height: '190px',
            alignItems: 'center'
          }}
        >
          {/* Polaroid 1 (Nghiêng trái) */}
          <motion.div
            whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
            style={{
              width: '135px',
              backgroundColor: '#fff',
              padding: '8px 8px 24px 8px',
              boxShadow: '0 8px 20px rgba(40, 37, 33, 0.12)',
              border: '1px solid rgba(0,0,0,0.04)',
              transform: 'rotate(-3deg) translateY(4px)',
              transition: 'transform 0.3s ease, z-index 0.3s ease',
              position: 'relative',
              cursor: 'pointer'
            }}
          >
            {/* Băng dính dán xéo */}
            <div
              style={{
                position: 'absolute',
                top: '-9px',
                left: '50%',
                transform: 'translateX(-50%) rotate(-12deg)',
                width: '45px',
                height: '14px',
                background: 'rgba(216, 210, 195, 0.45)',
                borderLeft: '1px dashed rgba(0,0,0,0.05)',
                borderRight: '1px dashed rgba(0,0,0,0.05)'
              }}
            />
            <img
              src="/images/both/VNL_3109.JPG"
              alt="Ảnh cưới 1"
              style={{ width: '100%', height: '130px', objectFit: 'cover', display: 'block' }}
            />
          </motion.div>

          {/* Polaroid 2 (Nghiêng phải) */}
          <motion.div
            whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
            style={{
              width: '135px',
              backgroundColor: '#fff',
              padding: '8px 8px 24px 8px',
              boxShadow: '0 8px 20px rgba(40, 37, 33, 0.12)',
              border: '1px solid rgba(0,0,0,0.04)',
              transform: 'rotate(3deg) translateY(-4px)',
              transition: 'transform 0.3s ease, z-index 0.3s ease',
              position: 'relative',
              cursor: 'pointer'
            }}
          >
            {/* Băng dính dán xéo */}
            <div
              style={{
                position: 'absolute',
                top: '-9px',
                left: '50%',
                transform: 'translateX(-50%) rotate(8deg)',
                width: '45px',
                height: '14px',
                background: 'rgba(216, 210, 195, 0.45)',
                borderLeft: '1px dashed rgba(0,0,0,0.05)',
                borderRight: '1px dashed rgba(0,0,0,0.05)'
              }}
            />
            <img
              src="/images/both/VNL_3110.JPG"
              alt="Ảnh cưới 2"
              style={{ width: '100%', height: '130px', objectFit: 'cover', display: 'block' }}
            />
          </motion.div>
        </div>

        {/* Lịch sự kiện (2 cột kèm tim nhỏ ở giữa) */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', marginBottom: '25px' }}>
          <div style={{ color: 'var(--color-gold)', fontSize: '1.1rem', marginBottom: '12px' }}>
            ♥
          </div>

          <div style={{ display: 'flex', width: '100%', justifyContent: 'space-between', alignItems: 'center', position: 'relative' }}>
            {/* Cột Trái: Tiệc thân mật */}
            <div style={{ flex: 1, textAlign: 'center' }}>
              <div style={{ display: 'flex', justifyContent: 'center', color: 'var(--color-gold)', marginBottom: '5px' }}>
                <WineGlassesLineArt style={{ width: '40px', height: '24px' }} />
              </div>
              <span style={{ fontSize: '0.72rem', letterSpacing: '0.15em', color: 'var(--color-blue-gray)', fontWeight: 600, display: 'block' }}>
                TIỆC TỐI
              </span>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', color: 'var(--color-gold)', fontWeight: 500, display: 'block', margin: '4px 0' }}>
                17h00
              </span>
              <span style={{ fontSize: '0.7rem', color: 'var(--color-dark)', fontWeight: 600, display: 'block' }}>
                NGÀY 07/08/2026
              </span>
            </div>

            {/* Vạch chia đứng ở giữa */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', height: '60px', justifyContent: 'center' }}>
              <div style={{ width: '1px', height: '22px', backgroundColor: 'rgba(201, 162, 87, 0.25)' }} />
              <span style={{ color: 'var(--color-gold)', fontSize: '0.6rem', margin: '2px 0' }}>♥</span>
              <div style={{ width: '1px', height: '22px', backgroundColor: 'rgba(201, 162, 87, 0.25)' }} />
            </div>

            {/* Cột Phải: Hôn Lễ */}
            <div style={{ flex: 1, textAlign: 'center' }}>
              <div style={{ display: 'flex', justifyContent: 'center', color: 'var(--color-gold)', marginBottom: '5px' }}>
                <RingsLineArt style={{ width: '40px', height: '24px' }} />
              </div>
              <span style={{ fontSize: '0.72rem', letterSpacing: '0.15em', color: 'var(--color-blue-gray)', fontWeight: 600, display: 'block' }}>
                HÔN LỄ
              </span>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', color: 'var(--color-gold)', fontWeight: 500, display: 'block', margin: '4px 0' }}>
                11h00
              </span>
              <span style={{ fontSize: '0.7rem', color: 'var(--color-dark)', fontWeight: 600, display: 'block' }}>
                NGÀY 08/08/2026
              </span>
            </div>
          </div>
        </div>

        {/* Địa điểm cưới */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', width: '100%', gap: '6px', marginBottom: '30px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--color-gold)' }}>
            <span style={{ fontSize: '0.95rem' }}>📍</span>
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.05rem', fontStyle: 'italic', color: 'var(--color-gold)', fontWeight: 500 }}>
              Địa điểm:
            </span>
          </div>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', color: '#c4a45a', margin: '2px 0', fontWeight: 600, letterSpacing: '0.5px' }}>
            TƯ GIA NHÀ TRAI
          </h3>
          <p style={{ fontSize: '0.78rem', color: 'var(--color-blue-gray)', fontStyle: 'italic', margin: '0 0 12px 0', padding: '0 10px', lineHeight: 1.4 }}>
            (Buôn Krái, Xã Ea Hiao, Huyện Ea H'leo, Đắk Lắk)
          </p>

          {/* Nút chỉ đường Google Maps */}
          <a
            href="https://www.google.com/maps/search/?api=1&query=Buôn+Krái+Ea+Hiao+Ea+Hleo+Đắk+Lắk"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              backgroundColor: 'transparent',
              color: 'var(--color-gold)',
              border: '1.5px solid var(--color-gold)',
              padding: '6px 18px',
              borderRadius: '20px',
              fontFamily: 'var(--font-sans)',
              fontWeight: 600,
              fontSize: '0.72rem',
              letterSpacing: '0.05em',
              textDecoration: 'none',
              transition: 'all 0.3s ease',
              outline: 'none',
              cursor: 'pointer',
              height: '32px',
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
            borderTop: '1px solid rgba(201, 162, 87, 0.15)',
            paddingTop: '20px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', fontStyle: 'italic', color: 'var(--color-gold)', margin: 0 }}>
            Nhớ đến chung vui cùng Nhật nha 🥰
          </p>
          <span style={{ color: 'var(--color-gold)', fontSize: '0.85rem', marginTop: '2px' }}>
            ♡
          </span>
        </div>

      </motion.div>
    </div>
  );
};
