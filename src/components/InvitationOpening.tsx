import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useGuestName } from '../hooks/useGuestName';
import { weddingData } from '../data/wedding';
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
  const [logoError, setLogoError] = useState(false);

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
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        transition: 'opacity 0.8s cubic-bezier(0.25, 1, 0.5, 1)',
        opacity: isFaded ? 0 : 1,
        visibility: isFaded ? 'hidden' : 'visible',
      }}
    >
      {/* Wrapper phong bì mở thiệp */}
      <div className="envelope-wrapper">
        <div className="envelope-body">
          {/* Nắp phong bì tam giác (Đặt ở trạng thái mở để lộ thiệp nhập tên bên trong) */}
          <div className={`envelope-flap ${isOpen ? 'open' : 'open'}`} />

          {/* Tấm thiệp bên trong */}
          <div
            className={`envelope-card ${isOpen ? 'slide-out' : ''}`}
            style={{
              justifyContent: 'space-between',
              padding: '18px 20px 20px 20px', // Thu nhỏ padding top để đẩy nội dung lên
              boxSizing: 'border-box',
              height: '90%'
            }}
          >
            <CornerFloralTopLeft
              className="decor-gold"
              style={{
                position: 'absolute',
                top: '12px',
                left: '12px',
                width: '55px',
                height: '55px',
                color: 'rgba(201, 162, 87, 0.25)',
              }}
            />
            <CornerFloralBottomRight
              className="decor-gold"
              style={{
                position: 'absolute',
                bottom: '12px',
                right: '12px',
                width: '55px',
                height: '55px',
                color: 'rgba(201, 162, 87, 0.25)',
              }}
            />

            {/* Nhóm trên cùng: Logo & Cổng nhập tên */}
            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', zIndex: 4 }}>
              {/* Logo ở chính giữa phía trên */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  width: '100%',
                  zIndex: 4,
                }}
              >
                {!logoError ? (
                  <img
                    src={weddingData.couple.logo}
                    alt="Logo Cưới"
                    onError={() => setLogoError(true)}
                    style={{
                      maxHeight: '45px', // Thu nhỏ nhẹ chiều cao logo
                      maxWidth: '160px',
                      objectFit: 'contain',
                    }}
                  />
                ) : (
                  /* Fallback nếu file logo chưa tồn tại hoặc bị lỗi tải */
                  <div
                    style={{
                      width: '45px',
                      height: '45px',
                      borderRadius: '50%',
                      border: '1.5px solid var(--color-gold)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'var(--font-serif)',
                      color: 'var(--color-gold)',
                      fontWeight: 'bold',
                      fontSize: '1.1rem',
                      backgroundColor: 'var(--color-cream)',
                      boxShadow: 'var(--shadow-light)',
                      letterSpacing: '1px',
                    }}
                  >
                    NN
                  </div>
                )}
              </motion.div>

              {/* Form nhập tên khách mời */}
              <form
                onSubmit={handleOpenInvitation}
                style={{
                  width: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  zIndex: 4,
                  padding: '0 10px',
                }}
              >
                <span
                  style={{
                    fontSize: '0.72rem',
                    letterSpacing: '0.2em',
                    color: 'var(--color-blue-gray)',
                    fontWeight: 600,
                    marginBottom: '8px', // Giảm margin bottom
                  }}
                >
                  TRÂN TRỌNG KÍNH MỜI
                </span>

                {/* Ô nhập tên gạch chân nét vẽ thanh lịch */}
                <input
                  type="text"
                  value={inputName}
                  onChange={(e) => {
                    setInputName(e.target.value);
                    if (e.target.value.trim()) setValidationError('');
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
                    transition: 'border-color 0.3s ease',
                    borderRadius: 0,
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = 'var(--color-gold-hover)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'var(--color-gold)';
                  }}
                />

                {/* Validation message ngay bên dưới ô nhập */}
                <div style={{ height: '18px', marginTop: '4px' }}>
                  {validationError && (
                    <span
                      style={{
                        fontSize: '0.72rem',
                        color: '#d32f2f',
                        fontFamily: 'var(--font-sans)',
                        fontWeight: 500,
                      }}
                    >
                      {validationError}
                    </span>
                  )}
                </div>
              </form>
            </div>

            {/* Nút Xem thiệp lấp lánh */}
            <button
              onClick={() => handleOpenInvitation()}
              disabled={isOpen}
              className="shimmer-btn"
              style={{
                backgroundColor: 'var(--color-gold)',
                color: 'var(--color-cream)',
                border: 'none',
                padding: '10px 25px',
                borderRadius: '30px',
                fontFamily: 'var(--font-sans)',
                fontWeight: 600,
                fontSize: '0.8rem',
                letterSpacing: '0.15em',
                cursor: 'pointer',
                boxShadow: 'var(--shadow-gold)',
                zIndex: 4,
                outline: 'none',
                transition: 'all 0.3s ease',
                width: '150px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '5px',
              }}
            >
              XEM THIỆP
            </button>
          </div>

          {/* Túi phong bì bên dưới */}
          <div className="envelope-pocket" />

          {/* Sáp niêm phong trang trí bằng logo.png thực tế */}
          <div
            className={`envelope-seal-container ${isOpen ? 'open' : ''}`}
            onClick={() => handleOpenInvitation()}
          >
            <img
              src="/images/logo.png"
              alt="Seal Logo"
              className="envelope-seal-btn"
              style={{
                width: '65px',
                height: '65px',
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
    </div>
  );
};
