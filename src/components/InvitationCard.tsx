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
        height: '100dvh', // Chiều cao tối ưu trên di động tránh thanh địa chỉ trình duyệt
        padding: '12px 10px',
        boxSizing: 'border-box',
        backgroundColor: 'transparent',
        overflow: 'hidden' // Khóa cuộn tuyệt đối trên toàn trang
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        style={{
          width: '100%',
          maxWidth: '390px', // Đặt vừa khít màn hình rộng của điện thoại (360-430px)
          height: '100%', // Đạt tối đa chiều cao khung màn hình
          maxHeight: '680px', // Khóa giới hạn chiều cao tối đa của thiệp
          backgroundColor: 'var(--color-cream)',
          border: '1.2px solid rgba(201, 162, 87, 0.22)',
          borderRadius: '10px',
          boxShadow: '0 10px 30px rgba(40, 37, 33, 0.08)',
          padding: '2.5vh 20px 2vh 20px', // Khoảng đệm dọc co giãn theo chiều cao màn hình di động
          position: 'relative',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between', // Phân bổ khoảng cách đều đặn dọc theo thiệp
          overflow: 'hidden'
        }}
      >
        {/* Nút hoa văn góc mờ nhẹ */}
        <div className="corner-border corner-top-left" style={{ width: '12px', height: '12px' }} />
        <div className="corner-border corner-top-right" style={{ width: '12px', height: '12px' }} />
        <div className="corner-border corner-bottom-left" style={{ width: '12px', height: '12px' }} />
        <div className="corner-border corner-bottom-right" style={{ width: '12px', height: '12px' }} />

        {/* Tiêu đề thiệp */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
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
              fontSize: 'clamp(2.3rem, 7.5vh, 2.9rem)', // Chữ tự co giãn theo chiều dọc điện thoại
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
        <div style={{ textAlign: 'center', padding: '0 5px', width: '100%' }}>
          <p style={{ fontSize: '0.8rem', color: 'var(--color-dark)', margin: '0 0 4px 0', fontFamily: 'var(--font-sans)', lineHeight: 1.4 }}>
            Sau nhiều năm cân nhắc và đắn đo,
          </p>
          <p style={{ fontSize: '0.8rem', color: 'var(--color-dark)', margin: '0 0 10px 0', fontFamily: 'var(--font-sans)', lineHeight: 1.4 }}>
            mình quyết định chốt đơn lấy vợ! 😂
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

        {/* Cặp ảnh Polaroid dán băng dính thu nhỏ hơn để khớp khung hình */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '10px',
            width: '100%',
            position: 'relative',
            height: '145px', // Giảm chiều cao khung ảnh
            alignItems: 'center'
          }}
        >
          {/* Polaroid 1 */}
          <motion.div
            whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
            style={{
              width: '108px', // Giảm bề rộng ảnh polaroid
              backgroundColor: '#fff',
              padding: '6px 6px 18px 6px',
              boxShadow: '0 6px 15px rgba(40, 37, 33, 0.1)',
              border: '1px solid rgba(0,0,0,0.04)',
              transform: 'rotate(-3deg) translateY(2px)',
              transition: 'transform 0.3s ease, z-index 0.3s ease',
              position: 'relative',
              cursor: 'pointer'
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: '-7px',
                left: '50%',
                transform: 'translateX(-50%) rotate(-12deg)',
                width: '38px',
                height: '11px',
                background: 'rgba(216, 210, 195, 0.4)',
                borderLeft: '1px dashed rgba(0,0,0,0.05)',
                borderRight: '1px dashed rgba(0,0,0,0.05)'
              }}
            />
            <img
              src="/images/both/VNL_3109.JPG"
              alt="Ảnh cưới 1"
              style={{ width: '100%', height: '100px', objectFit: 'cover', display: 'block' }}
            />
          </motion.div>

          {/* Polaroid 2 */}
          <motion.div
            whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
            style={{
              width: '108px',
              backgroundColor: '#fff',
              padding: '6px 6px 18px 6px',
              boxShadow: '0 6px 15px rgba(40, 37, 33, 0.1)',
              border: '1px solid rgba(0,0,0,0.04)',
              transform: 'rotate(3deg) translateY(-2px)',
              transition: 'transform 0.3s ease, z-index 0.3s ease',
              position: 'relative',
              cursor: 'pointer'
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: '-7px',
                left: '50%',
                transform: 'translateX(-50%) rotate(8deg)',
                width: '38px',
                height: '11px',
                background: 'rgba(216, 210, 195, 0.4)',
                borderLeft: '1px dashed rgba(0,0,0,0.05)',
                borderRight: '1px dashed rgba(0,0,0,0.05)'
              }}
            />
            <img
              src="/images/both/VNL_3110.JPG"
              alt="Ảnh cưới 2"
              style={{ width: '100%', height: '100px', objectFit: 'cover', display: 'block' }}
            />
          </motion.div>
        </div>

        {/* Lịch sự kiện (2 cột kèm tim nhỏ ở giữa) */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
          <div style={{ color: 'var(--color-gold)', fontSize: '0.9rem', marginBottom: '8px' }}>
            ♥
          </div>

          <div style={{ display: 'flex', width: '100%', justifyContent: 'space-between', alignItems: 'center' }}>
            {/* Cột Trái: Tiệc tối */}
            <div style={{ flex: 1, textAlign: 'center' }}>
              <div style={{ display: 'flex', justifyContent: 'center', color: 'var(--color-gold)', marginBottom: '3px' }}>
                <WineGlassesLineArt style={{ width: '32px', height: '20px' }} />
              </div>
              <span style={{ fontSize: '0.68rem', letterSpacing: '0.12em', color: 'var(--color-blue-gray)', fontWeight: 600, display: 'block' }}>
                TIỆC TỐI
              </span>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', color: 'var(--color-gold)', fontWeight: 500, display: 'block', margin: '2px 0' }}>
                17h00
              </span>
              <span style={{ fontSize: '0.68rem', color: 'var(--color-dark)', fontWeight: 600, display: 'block' }}>
                07/08/2026
              </span>
            </div>

            {/* Vạch chia đứng ở giữa */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', height: '50px', justifyContent: 'center' }}>
              <div style={{ width: '1px', height: '18px', backgroundColor: 'rgba(201, 162, 87, 0.25)' }} />
              <span style={{ color: 'var(--color-gold)', fontSize: '0.55rem', margin: '1px 0' }}>♥</span>
              <div style={{ width: '1px', height: '18px', backgroundColor: 'rgba(201, 162, 87, 0.25)' }} />
            </div>

            {/* Cột Phải: Hôn Lễ */}
            <div style={{ flex: 1, textAlign: 'center' }}>
              <div style={{ display: 'flex', justifyContent: 'center', color: 'var(--color-gold)', marginBottom: '3px' }}>
                <RingsLineArt style={{ width: '32px', height: '20px' }} />
              </div>
              <span style={{ fontSize: '0.68rem', letterSpacing: '0.12em', color: 'var(--color-blue-gray)', fontWeight: 600, display: 'block' }}>
                HÔN LỄ
              </span>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', color: 'var(--color-gold)', fontWeight: 500, display: 'block', margin: '2px 0' }}>
                11h00
              </span>
              <span style={{ fontSize: '0.68rem', color: 'var(--color-dark)', fontWeight: 600, display: 'block' }}>
                08/08/2026
              </span>
            </div>
          </div>
        </div>

        {/* Địa điểm cưới */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', width: '100%', gap: '4px' }}>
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
            (Buôn Krái, Xã Ea Hiao, Huyện Ea H'leo, Đắk Lắk)
          </p>

          {/* Nút chỉ đường Google Maps nhỏ gọn */}
          <a
            href="https://www.google.com/maps/search/?api=1&query=Buôn+Krái+Ea+Hiao+Ea+Hleo+Đắk+Lắk"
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
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '4px'
          }}
        >
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.02rem', fontStyle: 'italic', color: 'var(--color-gold)', margin: 0 }}>
            Nhớ đến chung vui cùng Nhật nha 🥰
          </p>
          <span style={{ color: 'var(--color-gold)', fontSize: '0.75rem', marginTop: '1px' }}>
            ♡
          </span>
        </div>

      </motion.div>
    </div>
  );
};
