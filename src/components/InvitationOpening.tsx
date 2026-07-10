import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useGuestName } from '../hooks/useGuestName';
import { CornerFloralTopLeft, CornerFloralBottomRight } from './SVGDecorations';

interface InvitationOpeningProps {
  onOpen: () => void;
  onStartMusic: () => void;
}

export const InvitationOpening: React.FC<InvitationOpeningProps> = ({ onOpen, onStartMusic }) => {
  const { guestName, updateGuestName } = useGuestName();
  const [inputName, setInputName] = useState('');
  const [validationError, setValidationError] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [isFaded, setIsFaded] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  // Điền sẵn tên khách theo thứ tự ưu tiên từ hook
  useEffect(() => {
    if (guestName) {
      setInputName(guestName);
    }
  }, [guestName]);

  const handleOpenInvitation = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (isOpen) return;

    const trimmed = inputName.trim();
    if (!trimmed) {
      setValidationError('Vui lòng nhập tên khách mời.');
      return;
    }
    if (trimmed.length > 60) {
      setValidationError('Tên khách mời không vượt quá 60 ký tự.');
      return;
    }

    setValidationError('');
    updateGuestName(trimmed);
    
    // Mở phong bì và chạy nhạc
    setIsOpen(true);
    onStartMusic();

    // Hiệu ứng chuyển cảnh biến mất dần
    setTimeout(() => {
      setIsFaded(true);
      setTimeout(() => {
        setIsVisible(false);
        onOpen(); // Chuyển sang trang thiệp cưới chính
      }, 800);
    }, 2400);
  };

  if (!isVisible) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: 'var(--color-ivory)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        transition: 'opacity 0.8s cubic-bezier(0.25, 1, 0.5, 1)',
        opacity: isFaded ? 0 : 1,
        visibility: isFaded ? 'hidden' : 'visible',
        overflow: 'hidden'
      }}
    >
      {/* Họa tiết hoa văn vẽ nét vàng mờ ở 4 góc màn hình giống mẫu */}
      <CornerFloralTopLeft
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 'clamp(140px, 35vw, 290px)',
          height: 'clamp(140px, 35vw, 290px)',
          color: 'rgba(201, 162, 87, 0.08)',
          pointerEvents: 'none'
        }}
      />
      <CornerFloralBottomRight
        style={{
          position: 'absolute',
          bottom: 0,
          right: 0,
          width: 'clamp(140px, 35vw, 290px)',
          height: 'clamp(140px, 35vw, 290px)',
          color: 'rgba(201, 162, 87, 0.08)',
          pointerEvents: 'none'
        }}
      />

      {/* Cụm trung tâm: Phong bì ngang & Form nhập tên phía dưới */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '25px',
          width: '100%',
          zIndex: 10
        }}
      >
        {/* Wrapper phong bì mở thiệp ngang */}
        <div className="envelope-wrapper">
          <div className="envelope-body">
            {/* Nắp phong bì dẹt ngang */}
            <div className={`envelope-flap ${isOpen ? 'open' : ''}`}>
              {/* Logo monogram hình oval đính chữ NN nghệ thuật in trên nắp phong bì giống hình mẫu */}
              {!isOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                  style={{
                    position: 'absolute',
                    top: '18%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    pointerEvents: 'none',
                    zIndex: 6
                  }}
                >
                  <svg
                    viewBox="0 0 100 100"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    style={{
                      width: '42px',
                      height: '42px',
                      color: 'var(--color-gold)',
                      opacity: 0.85
                    }}
                  >
                    <ellipse cx="50" cy="50" rx="34" ry="44" strokeWidth="0.8" strokeDasharray="3,3" />
                    <ellipse cx="50" cy="50" rx="31" ry="41" strokeWidth="0.6" />
                    <text
                      x="50"
                      y="56"
                      textAnchor="middle"
                      fontFamily="var(--font-serif)"
                      fontSize="17"
                      fill="var(--color-gold)"
                      letterSpacing="1"
                      fontWeight="300"
                    >
                      NN
                    </text>
                  </svg>
                </motion.div>
              )}
            </div>

            {/* Tấm thiệp bên trong (Chỉ chứa thông tin xem trước tinh tế khi kéo lên) */}
            <div
              className={`envelope-card ${isOpen ? 'slide-out' : ''}`}
              style={{
                justifyContent: 'center',
                padding: '20px',
                boxSizing: 'border-box',
                height: '92%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '12px'
              }}
            >
              <CornerFloralTopLeft
                className="decor-gold"
                style={{
                  position: 'absolute',
                  top: '10px',
                  left: '10px',
                  width: '45px',
                  height: '45px',
                  color: 'rgba(201, 162, 87, 0.22)',
                }}
              />
              <CornerFloralBottomRight
                className="decor-gold"
                style={{
                  position: 'absolute',
                  bottom: '10px',
                  right: '10px',
                  width: '45px',
                  height: '45px',
                  color: 'rgba(201, 162, 87, 0.22)',
                }}
              />

              <span style={{ fontSize: '0.62rem', letterSpacing: '0.15em', color: 'var(--color-blue-gray)', fontWeight: 600 }}>
                TRÂN TRỌNG KÍNH MỜI
              </span>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', color: 'var(--color-gold)', fontStyle: 'italic', fontWeight: 500, margin: '2px 0' }}>
                {inputName || 'Quý Khách'}
              </span>
              <div style={{ width: '30px', height: '1px', backgroundColor: 'var(--color-gold)', opacity: 0.4 }} />
              <span style={{ fontSize: '0.68rem', color: 'var(--color-blue-gray)', letterSpacing: '0.1em' }}>
                TỚI DỰ BUỔI TIỆC THÀNH HÔN CỦA
              </span>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.0rem', color: 'var(--color-dark)', fontWeight: 600, letterSpacing: '0.5px' }}>
                VĂN NHẬT & QUỲNH NGA
              </span>
              <span style={{ fontSize: '0.62rem', color: 'var(--color-blue-gray)', opacity: 0.85 }}>
                08.08.2026
              </span>
            </div>

            {/* Túi phong bì bên dưới */}
            <div className="envelope-pocket" />

            {/* Sáp niêm phong trang trí ở chính giữa */}
            <div
              className={`envelope-seal-container ${isOpen ? 'open' : ''}`}
              onClick={() => handleOpenInvitation()}
            >
              <img
                src="/images/logo.png"
                alt="Seal Logo"
                className="envelope-seal-btn"
                style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  border: '2.5px solid var(--color-gold)',
                  backgroundColor: 'var(--color-cream)',
                  boxShadow: 'var(--shadow-gold), 0 4px 12px rgba(40, 37, 33, 0.15)',
                  padding: '4px',
                  objectFit: 'contain',
                  cursor: 'pointer',
                  display: 'block'
                }}
              />
            </div>
          </div>
        </div>

        {/* Form nhập tên khách mời & Nút Mở Thiệp nằm bên dưới phong bì giống mẫu */}
        <div
          style={{
            width: '90%',
            maxWidth: '320px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '12px',
            textAlign: 'center',
            marginTop: '10px'
          }}
        >
          <span
            style={{
              fontSize: '0.72rem',
              letterSpacing: '0.2em',
              color: 'var(--color-blue-gray)',
              fontWeight: 600,
              marginBottom: '2px'
            }}
          >
            TRÂN TRỌNG KÍNH MỜI
          </span>

          {/* Ô nhập tên khách mời gạch chân nét vẽ thanh lịch */}
          <input
            type="text"
            value={inputName}
            onChange={(e) => {
              setInputName(e.target.value);
              if (e.target.value.trim()) setValidationError('');
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleOpenInvitation();
              }
            }}
            disabled={isOpen}
            placeholder="Nhập tên của bạn"
            maxLength={65}
            style={{
              width: '90%',
              maxWidth: '280px',
              height: '35px',
              padding: '2px 0',
              border: 'none',
              borderBottom: '1.5px solid var(--color-gold)',
              backgroundColor: 'transparent',
              color: 'var(--color-dark)',
              fontFamily: 'var(--font-serif)',
              fontSize: '1.25rem',
              fontWeight: 500,
              fontStyle: 'italic',
              textAlign: 'center',
              outline: 'none',
              borderRadius: 0,
              transition: 'border-color 0.3s ease'
            }}
            onFocus={(e) => {
              e.target.style.borderColor = 'var(--color-gold-hover)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = 'var(--color-gold)';
            }}
          />

          {/* Hộp thông báo lỗi xác thực */}
          <div style={{ height: '14px', marginTop: '-4px' }}>
            {validationError && (
              <span
                style={{
                  fontSize: '0.7rem',
                  color: '#d32f2f',
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 500,
                }}
              >
                {validationError}
              </span>
            )}
          </div>

          {/* Nút bấm trực tiếp nhận sự kiện Click của iOS Safari */}
          <button
            type="button"
            onClick={() => handleOpenInvitation()}
            disabled={isOpen}
            style={{
              backgroundColor: 'var(--color-cream)',
              color: 'var(--color-gold)',
              border: '1.5px solid var(--color-gold)',
              padding: '10px 42px',
              borderRadius: '4px',
              fontFamily: 'var(--font-serif)',
              fontWeight: 500,
              fontSize: '0.9rem',
              letterSpacing: '0.18em',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 2px 8px rgba(201, 162, 87, 0.08)',
              outline: 'none',
              marginTop: '5px',
              minWidth: '180px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: '42px',
              boxSizing: 'border-box'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--color-gold)';
              e.currentTarget.style.color = 'var(--color-cream)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--color-cream)';
              e.currentTarget.style.color = 'var(--color-gold)';
            }}
          >
            MỞ THIỆP
          </button>

          <span
            style={{
              fontSize: '0.68rem',
              color: 'var(--color-blue-gray)',
              fontStyle: 'italic',
              opacity: 0.8,
              marginTop: '2px'
            }}
          >
            Chạm để mở
          </span>

          <span
            style={{
              fontSize: '0.6rem',
              color: 'var(--color-gold)',
              opacity: 0.75,
              marginTop: '5px',
              display: 'block',
              lineHeight: '1.4'
            }}
          >
            * Vui lòng bật âm lượng hoặc tắt chế độ im lặng trên điện thoại để nghe nhạc.
          </span>
        </div>
      </div>
    </div>
  );
};
