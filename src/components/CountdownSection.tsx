import React, { useState, useEffect } from 'react';
import { motion, type Variants } from 'framer-motion';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export const CountdownSection: React.FC = () => {
  const targetDate = new Date('2026-08-08T11:00:00+07:00').getTime();
  
  const calculateTimeLeft = (): TimeLeft | null => {
    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference <= 0) {
      return null;
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
      minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
      seconds: Math.floor((difference % (1000 * 60)) / 1000),
    };
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const fadeUpVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' }
    }
  };

  // Các đốm sáng lung linh trôi chậm phía sau
  const spots = [
    { id: 1, x: '10%', y: '80%', size: '100px', duration: 15, delay: 0 },
    { id: 2, x: '80%', y: '20%', size: '120px', duration: 18, delay: 2 },
    { id: 3, x: '25%', y: '15%', size: '80px', duration: 20, delay: 4 },
    { id: 4, x: '75%', y: '75%', size: '140px', duration: 22, delay: 1 },
    { id: 5, x: '50%', y: '50%', size: '90px', duration: 16, delay: 3 },
  ];

  return (
    <section
      style={{
        position: 'relative',
        width: '100%',
        padding: '100px 20px',
        backgroundColor: 'var(--color-cream)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        overflow: 'hidden'
      }}
    >
      {/* Đốm sáng champagne lơ lửng */}
      {spots.map((spot) => (
        <motion.div
          key={spot.id}
          animate={{
            y: [0, -60, 0],
            x: [0, 20, 0],
            opacity: [0.08, 0.22, 0.08]
          }}
          transition={{
            duration: spot.duration,
            repeat: Infinity,
            delay: spot.delay,
            ease: 'easeInOut'
          }}
          style={{
            position: 'absolute',
            left: spot.x,
            top: spot.y,
            width: spot.size,
            height: spot.size,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(201, 162, 87, 0.2) 0%, rgba(201, 162, 87, 0) 70%)',
            pointerEvents: 'none',
            zIndex: 1
          }}
        />
      ))}

      <div className="container" style={{ width: '100%', maxWidth: '650px', zIndex: 3 }}>
        
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUpVariants}
          style={{ textAlign: 'center', marginBottom: '40px' }}
        >
          <span style={{ fontSize: '0.8rem', letterSpacing: '0.2em', color: 'var(--color-blue-gray)', fontWeight: 600 }}>ĐỒNG HỒ ĐẾM NGƯỢC</span>
          <h2 style={{ fontSize: '2rem', color: 'var(--color-gold)', marginTop: '8px', fontFamily: 'var(--font-serif)' }}>
            NGÀY CHUNG ĐÔI
          </h2>
          <div style={{ width: '40px', height: '1px', backgroundColor: 'var(--color-gold)', margin: '15px auto 0' }} />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUpVariants}
          style={{
            background: 'rgba(255, 253, 248, 0.65)',
            backdropFilter: 'blur(5px)',
            border: '1px solid rgba(201, 162, 87, 0.3)',
            borderRadius: 'var(--radius-md)',
            padding: '40px 10px',
            boxShadow: 'var(--shadow-light)',
            textAlign: 'center'
          }}
        >
          {timeLeft ? (
            /* Đồng hồ đếm ngược hoạt động */
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '10px',
                maxWidth: '480px',
                margin: '0 auto'
              }}
            >
              {/* NGÀY */}
              <div>
                <span
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(2rem, 8vw, 3.2rem)',
                    color: 'var(--color-gold)',
                    fontWeight: 400,
                    lineHeight: 1.1,
                    display: 'block'
                  }}
                >
                  {String(timeLeft.days).padStart(2, '0')}
                </span>
                <span
                  style={{
                    fontSize: '0.75rem',
                    letterSpacing: '0.1em',
                    color: 'var(--color-blue-gray)',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    marginTop: '8px',
                    display: 'block'
                  }}
                >
                  Ngày
                </span>
              </div>

              {/* GIỜ */}
              <div>
                <span
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(2rem, 8vw, 3.2rem)',
                    color: 'var(--color-gold)',
                    fontWeight: 400,
                    lineHeight: 1.1,
                    display: 'block'
                  }}
                >
                  {String(timeLeft.hours).padStart(2, '0')}
                </span>
                <span
                  style={{
                    fontSize: '0.75rem',
                    letterSpacing: '0.1em',
                    color: 'var(--color-blue-gray)',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    marginTop: '8px',
                    display: 'block'
                  }}
                >
                  Giờ
                </span>
              </div>

              {/* PHÚT */}
              <div>
                <span
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(2rem, 8vw, 3.2rem)',
                    color: 'var(--color-gold)',
                    fontWeight: 400,
                    lineHeight: 1.1,
                    display: 'block'
                  }}
                >
                  {String(timeLeft.minutes).padStart(2, '0')}
                </span>
                <span
                  style={{
                    fontSize: '0.75rem',
                    letterSpacing: '0.1em',
                    color: 'var(--color-blue-gray)',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    marginTop: '8px',
                    display: 'block'
                  }}
                >
                  Phút
                </span>
              </div>

              {/* GIÂY */}
              <div>
                <span
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(2rem, 8vw, 3.2rem)',
                    color: 'var(--color-gold)',
                    fontWeight: 400,
                    lineHeight: 1.1,
                    display: 'block'
                  }}
                >
                  {String(timeLeft.seconds).padStart(2, '0')}
                </span>
                <span
                  style={{
                    fontSize: '0.75rem',
                    letterSpacing: '0.1em',
                    color: 'var(--color-blue-gray)',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    marginTop: '8px',
                    display: 'block'
                  }}
                >
                  Giây
                </span>
              </div>
            </div>
          ) : (
            /* Thông báo hiển thị sau khi ngày cưới đã qua */
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              style={{ padding: '10px 20px' }}
            >
              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(1.2rem, 5vw, 1.6rem)',
                  color: 'var(--color-gold)',
                  fontWeight: 500,
                  lineHeight: 1.5,
                  margin: '10px 0'
                }}
              >
                HÔM NAY LÀ NGÀY HẠNH PHÚC CỦA CHÚNG MÌNH
              </h3>
              <p
                style={{
                  fontSize: '0.9rem',
                  color: 'var(--color-blue-gray)',
                  letterSpacing: '0.05em',
                  marginTop: '10px'
                }}
              >
                CẢM ƠN BẠN ĐÃ ĐẾN CHUNG VUI VÀ CHÚC PHÚC CHO CHÚNG MÌNH!
              </p>
            </motion.div>
          )}
        </motion.div>
        
      </div>
    </section>
  );
};
