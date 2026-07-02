import React from 'react';
import { motion } from 'framer-motion';

interface SVGDecorProps {
  className?: string;
  style?: React.CSSProperties;
}

// Hoa góc trái trên (Line art vàng Champagne)
export const CornerFloralTopLeft: React.FC<SVGDecorProps> = ({ className, style }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 120 120"
    fill="none"
    stroke="currentColor"
    strokeWidth="1"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    style={style}
  >
    <motion.path
      d="M10,10 C30,10 60,20 70,40 C80,60 50,80 30,70 C10,60 10,30 20,20"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 2, ease: "easeInOut" }}
    />
    <motion.path
      d="M35,35 C50,20 80,10 100,10 C110,25 90,60 70,70"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 2.2, ease: "easeInOut", delay: 0.3 }}
    />
    <motion.path
      d="M20,20 C10,40 10,80 30,100 C45,110 70,90 60,60"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 2.4, ease: "easeInOut", delay: 0.5 }}
    />
    <motion.path
      d="M45,45 C55,40 60,35 65,30"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 1.5, delay: 0.8 }}
    />
    <motion.path
      d="M35,55 C30,65 25,75 20,80"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 1.5, delay: 1 }}
    />
  </svg>
);

// Hoa góc phải dưới
export const CornerFloralBottomRight: React.FC<SVGDecorProps> = ({ className, style }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 120 120"
    fill="none"
    stroke="currentColor"
    strokeWidth="1"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    style={style}
  >
    <motion.path
      d="M110,110 C90,110 60,100 50,80 C40,60 70,40 90,50 C110,60 110,90 100,100"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 2, ease: "easeInOut" }}
    />
    <motion.path
      d="M85,85 C70,100 40,110 20,110 C10,95 30,60 50,50"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 2.2, ease: "easeInOut", delay: 0.3 }}
    />
    <motion.path
      d="M100,100 C110,80 110,40 90,20 C75,10 50,30 60,60"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 2.4, ease: "easeInOut", delay: 0.5 }}
    />
    <motion.path
      d="M75,75 C65,80 60,85 55,90"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 1.5, delay: 0.8 }}
    />
    <motion.path
      d="M85,65 C90,55 95,45 100,40"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 1.5, delay: 1 }}
    />
  </svg>
);

// Đường Flourish uốn lượn uốn dẻo tự vẽ (SVG stroke animation)
export const FlourishLine: React.FC<SVGDecorProps & { delay?: number }> = ({ className, style, delay = 0 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 300 30"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.2"
    strokeLinecap="round"
    className={className}
    style={{ ...style, overflow: 'visible' }}
  >
    <motion.path
      d="M10,15 Q50,5 90,15 T170,15 T250,15 Q270,15 290,10 M140,15 C145,5 155,5 160,15 C155,25 145,25 140,15 Z"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 2.5, ease: "easeInOut", delay }}
    />
  </svg>
);

// Hai chiếc nhẫn cưới lồng vào nhau (Line art)
export const RingsLineArt: React.FC<SVGDecorProps> = ({ className, style }) => (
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
    {/* Nhẫn trái */}
    <circle cx="40" cy="30" r="18" />
    <circle cx="40" cy="30" r="15" strokeDasharray="2,2" strokeWidth="0.8" />
    {/* Nhẫn phải */}
    <circle cx="60" cy="30" r="18" />
    <circle cx="60" cy="30" r="15" strokeDasharray="2,2" strokeWidth="0.8" />
    {/* Điểm lấp lánh (Sparkle) */}
    <path d="M50,10 L50,14 M48,12 L52,12" strokeWidth="1" />
  </svg>
);

// Hai bàn tay chạm nhau/chăm sóc nhau lồng nhẹ (Line art)
export const HandsLineArt: React.FC<SVGDecorProps> = ({ className, style }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 100 60"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    style={style}
  >
    {/* Tay trái đưa ra */}
    <path d="M15,45 C25,45 35,40 45,35 C48,33 55,25 50,22 C47,20 42,26 38,28 C30,32 25,35 15,35" />
    {/* Tay phải chào đón, ngón tay nâng đỡ nhẹ */}
    <path d="M85,35 C75,35 65,30 55,27 C52,26 48,22 47,24 C45,26 48,31 52,33 C60,37 68,40 85,40" />
    {/* Trái tim nhỏ ở giữa hai bàn tay */}
    <path d="M47,15 C47,15 48.5,13.5 50,15 C51.5,13.5 53,15 53,15 C53,15 53,17.5 50,20 C47,17.5 47,15 47,15 Z" fill="currentColor" stroke="none" />
  </svg>
);

// Monogram cưới NQ tròn cho sáp niêm phong
export const MonogramSeal: React.FC<SVGDecorProps> = ({ className, style }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 100 100"
    fill="none"
    className={className}
    style={style}
  >
    <circle cx="50" cy="50" r="46" fill="#FFFDF8" stroke="#C9A257" strokeWidth="2.5" />
    <circle cx="50" cy="50" r="41" fill="none" stroke="#C9A257" strokeWidth="0.8" strokeDasharray="3,3" />
    {/* Monogram Text */}
    <text
      x="50"
      y="57"
      fontFamily="'Playfair Display', serif"
      fontSize="24"
      fontWeight="600"
      fill="#C9A257"
      textAnchor="middle"
      letterSpacing="1"
    >
      NQ
    </text>
    {/* Cành ô liu nhỏ trang trí bên dưới */}
    <path
      d="M35,68 Q50,72 65,68"
      stroke="#C9A257"
      strokeWidth="1"
      strokeLinecap="round"
    />
  </svg>
);
