import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useGuestName } from '../hooks/useGuestName';
import { weddingData } from '../data/wedding';
import { RingsLineArt } from './SVGDecorations';

// Icon line-art ly rượu va chạm dùng cho Tiệc thân mật
const WineGlassesLineArt: React.FC<{ className?: string; style?: React.CSSProperties }> = ({ className, style }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 100 60"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    className={className}
    style={style}
  >
    {/* Ly trái */}
    <path d="M36,44 L44,44 M40,44 L40,32 M32,16 L48,16 L42,32 L34,32 Z" />
    <path d="M34,22 L46,22" strokeWidth="0.8" strokeDasharray="2,2" />
    {/* Ly phải nghiêng nhẹ chạm ly */}
    <path d="M64,44 L56,44 M60,44 L60,32 M68,16 L52,16 L58,32 L66,32 Z" />
    <path d="M66,22 L54,22" strokeWidth="0.8" strokeDasharray="2,2" />
    {/* Đốm sáng lung linh lúc cụm ly */}
    <path d="M50,11 L50,15 M48,13 L52,13" strokeWidth="1" />
  </svg>
);

interface EventData {
  title: string;
  date: string;
  time: string;
  weekday: string;
  lunarDate: string;
  venue: string;
  address: string;
}

interface WeddingEventCardProps {
  data: EventData;
  isGroom: boolean;
  isWedding: boolean;
  slideDirection: 'left' | 'right';
  isMobile: boolean;
}

const WeddingEventCard: React.FC<WeddingEventCardProps> = ({ data, isGroom, isWedding, slideDirection, isMobile }) => {
  const { displayName } = useGuestName();
  const [showOptions, setShowOptions] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
  }, []);

  // Lấy tông màu chi tiết theo nhà Trai/nhà Gái
  // Nhà trai: Xanh xám nhẹ + Vàng Champagne
  // Nhà gái: Beige hồng nhẹ + Vàng Champagne
  const accentColor = isGroom ? 'var(--color-blue-gray)' : 'rgba(216, 187, 172, 1)';
  const badgeBg = isGroom ? 'rgba(113, 128, 139, 0.08)' : 'rgba(230, 213, 189, 0.22)';

  // Hàm tạo link Google Calendar
  const getGoogleCalendarUrl = () => {
    const gCalTitle = encodeURIComponent(`${data.title} - Đám cưới Văn Nhật & Quỳnh Nga`);
    const details = encodeURIComponent(
      `Trân trọng kính mời quý khách đến dự ${data.title} cùng gia đình chúng tôi tại ${data.venue}.`
    );
    const gCalLocation = encodeURIComponent(`${data.venue} - ${data.address}`);
    
    // Xử lý múi giờ Việt Nam (UTC+7)
    // Giờ bắt đầu: 11:00 hoặc 17:00. Giờ kết thúc cộng 4 tiếng
    const cleanDate = data.date.replace(/-/g, ''); // "20260808"
    const startHour = data.time.startsWith('17') ? '100000' : '040000'; // 17h = 10h UTC, 11h = 04h UTC
    const endHour = data.time.startsWith('17') ? '140000' : '080000';

    const dates = `${cleanDate}T${startHour}Z/${cleanDate}T${endHour}Z`;

    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${gCalTitle}&dates=${dates}&details=${details}&location=${gCalLocation}&ctz=Asia/Ho_Chi_Minh`;
  };

  // Hàm tải file lịch ICS
  const handleDownloadICS = () => {
    const cleanDate = data.date.replace(/-/g, '');
    const startStr = data.time.replace(/:/g, '') + '00'; // "110000" hoặc "170000"
    const endHourNum = Number(data.time.split(':')[0]) + 4;
    const endStr = `${String(endHourNum).padStart(2, '0')}0000`; // "150000" hoặc "210000"

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Wedding Invitation//EN',
      'BEGIN:VEVENT',
      `UID:wedding-${cleanDate}-${startStr}-${isGroom ? 'groom' : 'bride'}`,
      'DTSTAMP:20260702T000000Z',
      `DTSTART;TZID=Asia/Ho_Chi_Minh:${cleanDate}T${startStr}`,
      `DTEND;TZID=Asia/Ho_Chi_Minh:${cleanDate}T${endStr}`,
      `SUMMARY:${data.title} - Đám cưới Văn Nhật & Quỳnh Nga`,
      `DESCRIPTION:Trân trọng kính mời quý khách đến dự ${data.title} cùng gia đình chúng tôi tại ${data.venue}.`,
      `LOCATION:${data.venue} - ${data.address}`,
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${data.title.replace(/\s+/g, '_')}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setShowOptions(false);
  };

  // Variants chuyển động trượt nhẹ từ 2 bên (hoặc fade-up trên mobile)
  const cardVariants: Variants = {
    hidden: {
      opacity: 0,
      x: prefersReducedMotion ? 0 : (isMobile ? 0 : (slideDirection === 'left' ? -35 : 35)),
      y: prefersReducedMotion ? 0 : (isMobile ? 35 : 0)
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' }
    }
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={cardVariants}
      className="paper-card"
      style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '40px 20px',
        backgroundColor: 'var(--color-cream)',
        border: '1px solid rgba(201, 162, 87, 0.22)',
        boxShadow: 'var(--shadow-medium)',
        minHeight: '430px'
      }}
    >
      <div className="corner-border corner-top-left" style={{ width: '18px', height: '18px' }} />
      <div className="corner-border corner-top-right" style={{ width: '18px', height: '18px' }} />
      <div className="corner-border corner-bottom-left" style={{ width: '18px', height: '18px' }} />
      <div className="corner-border corner-bottom-right" style={{ width: '18px', height: '18px' }} />

      {/* Tiêu đề & Icon */}
      <div style={{ width: '100%', textAlign: 'center' }}>
        <div style={{ color: accentColor, marginBottom: '14px', display: 'flex', justifyContent: 'center' }}>
          {isWedding ? (
            <RingsLineArt style={{ width: '70px', height: '35px' }} />
          ) : (
            <WineGlassesLineArt style={{ width: '70px', height: '35px' }} />
          )}
        </div>
        
        <h3
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '1.25rem',
            letterSpacing: '0.08em',
            color: 'var(--color-gold)',
            fontWeight: 500,
            marginBottom: '8px'
          }}
        >
          {data.title}
        </h3>

        <div
          style={{
            display: 'inline-block',
            backgroundColor: badgeBg,
            padding: '3px 12px',
            borderRadius: '12px',
            fontSize: '0.75rem',
            color: accentColor,
            fontWeight: 600,
            letterSpacing: '0.05em',
            marginBottom: '18px'
          }}
        >
          {isGroom ? 'NHÀ TRAI' : 'NHÀ GÁI'}
        </div>
      </div>

      {/* Nội dung thư mời */}
      <div style={{ textAlign: 'center', width: '100%', margin: '10px 0' }}>
        <span style={{ fontSize: '0.75rem', color: 'var(--color-blue-gray)', letterSpacing: '0.1em', display: 'block', marginBottom: '6px' }}>
          Trân trọng kính mời
        </span>
        <h4
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '1.15rem',
            color: 'var(--color-dark)',
            fontWeight: 600,
            marginBottom: '10px',
            padding: '0 10px',
            wordBreak: 'break-word'
          }}
        >
          {displayName || 'Quý khách'}
        </h4>
        <p style={{ fontSize: '0.82rem', color: 'var(--color-blue-gray)', lineHeight: 1.5, padding: '0 10px' }}>
          Đến chung vui và dùng bữa cơm thân mật cùng gia đình chúng tôi tại
        </p>
      </div>

      {/* Chi tiết Địa điểm & Thời gian */}
      <div style={{ textAlign: 'center', width: '100%', marginBottom: '20px' }}>
        <h4
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '1.05rem',
            color: 'var(--color-gold)',
            fontWeight: 500,
            marginBottom: '2px'
          }}
        >
          {data.venue}
        </h4>
        <p
          style={{
            fontSize: '0.78rem',
            color: 'var(--color-blue-gray)',
            fontStyle: 'italic',
            lineHeight: 1.4,
            padding: '0 12px',
            marginBottom: '15px'
          }}
        >
          {data.address}
        </p>

        <div
          style={{
            fontSize: '0.85rem',
            color: 'var(--color-dark)',
            fontWeight: 600,
            borderTop: '1px solid rgba(201, 162, 87, 0.15)',
            borderBottom: '1px solid rgba(201, 162, 87, 0.15)',
            display: 'inline-block',
            padding: '6px 20px',
            margin: '2px 0'
          }}
        >
          VÀO LÚC: {data.time} – {data.weekday}
        </div>
        <p style={{ fontSize: '0.8rem', color: 'var(--color-gold)', fontWeight: 500, marginTop: '5px' }}>
          Ngày {data.date.split('-')[2]}/{data.date.split('-')[1]}/{data.date.split('-')[0]}
        </p>
        <p style={{ fontSize: '0.75rem', color: 'var(--color-blue-gray)', marginTop: '2px' }}>
          (Nhằm ngày {data.lunarDate})
        </p>
      </div>

      {/* Nút tác vụ */}
      <div style={{ position: 'relative', zIndex: 10 }}>
        <button
          onClick={() => setShowOptions(!showOptions)}
          style={{
            backgroundColor: 'transparent',
            color: 'var(--color-gold)',
            border: '1px solid var(--color-gold)',
            padding: '8px 20px',
            borderRadius: '20px',
            fontFamily: 'var(--font-sans)',
            fontWeight: 600,
            fontSize: '0.75rem',
            letterSpacing: '0.05em',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            outline: 'none',
            transition: 'all 0.3s ease',
            height: '38px'
          }}
        >
          Thêm vào lịch
          <ChevronDown size={12} style={{ transform: showOptions ? 'rotate(180deg)' : 'rotate(0)' }} />
        </button>

        <AnimatePresence>
          {showOptions && (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 5 }}
              transition={{ duration: 0.15 }}
              style={{
                position: 'absolute',
                bottom: '44px',
                left: '50%',
                transform: 'translateX(-50%)',
                backgroundColor: 'var(--color-cream)',
                border: '1px solid rgba(201, 162, 87, 0.3)',
                borderRadius: 'var(--radius-md)',
                boxShadow: 'var(--shadow-medium)',
                width: '180px',
                padding: '6px 0',
                textAlign: 'left',
                zIndex: 25
              }}
            >
              <a
                href={getGoogleCalendarUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setShowOptions(false)}
                style={{
                  display: 'block',
                  padding: '8px 14px',
                  color: 'var(--color-dark)',
                  textDecoration: 'none',
                  fontSize: '0.75rem',
                  fontWeight: 500,
                  transition: 'background-color 0.2s ease',
                  borderBottom: '1px solid rgba(201, 162, 87, 0.08)'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(201, 162, 87, 0.06)')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
              >
                Google Calendar
              </a>
              <button
                onClick={handleDownloadICS}
                style={{
                  display: 'block',
                  width: '100%',
                  padding: '8px 14px',
                  color: 'var(--color-dark)',
                  background: 'none',
                  border: 'none',
                  textAlign: 'left',
                  fontSize: '0.75rem',
                  fontWeight: 500,
                  cursor: 'pointer',
                  transition: 'background-color 0.2s ease',
                  outline: 'none'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(201, 162, 87, 0.06)')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
              >
                Lịch Apple / Outlook
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export const EventGrid: React.FC = () => {
  const { groomWedding, brideWedding, groomIntimateParty, brideIntimateParty } = weddingData;
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section
      style={{
        width: '100%',
        backgroundColor: 'var(--color-ivory)',
        padding: '80px 20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        overflow: 'hidden'
      }}
    >
      <div className="container" style={{ width: '100%', maxWidth: '900px' }}>
        
        {/* TIÊU ĐỀ SECTION */}
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <span style={{ fontSize: '0.8rem', letterSpacing: '0.2em', color: 'var(--color-blue-gray)', fontWeight: 600 }}>
            LỊCH TRÌNH SỰ KIỆN
          </span>
          <h2 style={{ fontSize: '2rem', color: 'var(--color-gold)', marginTop: '8px', fontFamily: 'var(--font-serif)' }}>
            THỜI GIAN & ĐỊA ĐIỂM
          </h2>
          <div style={{ width: '40px', height: '1px', backgroundColor: 'var(--color-gold)', margin: '15px auto 0' }} />
        </div>

        {/* LƯỚI CARD */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '30px',
            width: '100%'
          }}
        >
          {/* HÀNG 1: Tiệc Cưới */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(285px, 1fr))',
              gap: '30px',
              width: '100%'
            }}
          >
            {/* 1. Tiệc cưới nhà trai */}
            <WeddingEventCard
              data={groomWedding}
              isGroom={true}
              isWedding={true}
              slideDirection="left"
              isMobile={isMobile}
            />
            {/* 2. Tiệc cưới nhà gái */}
            <WeddingEventCard
              data={brideWedding}
              isGroom={false}
              isWedding={true}
              slideDirection="right"
              isMobile={isMobile}
            />
          </div>

          {/* HÀNG 2: Tiệc Thân Mật */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(285px, 1fr))',
              gap: '30px',
              width: '100%'
            }}
          >
            {/* 3. Tiệc thân mật nhà trai */}
            <WeddingEventCard
              data={groomIntimateParty}
              isGroom={true}
              isWedding={false}
              slideDirection="left"
              isMobile={isMobile}
            />
            {/* 4. Tiệc thân mật nhà gái */}
            <WeddingEventCard
              data={brideIntimateParty}
              isGroom={false}
              isWedding={false}
              slideDirection="right"
              isMobile={isMobile}
            />
          </div>
        </div>

      </div>
    </section>
  );
};
