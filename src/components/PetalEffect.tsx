import React, { useEffect, useRef } from 'react';

interface Petal {
  x: number;
  y: number;
  r: number;
  d: number;
  color: string;
  tilt: number;
  tiltAngleIncremental: number;
  tiltAngle: number;
}

export const PetalEffect: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // Tôn trọng preferences-reduced-motion của người dùng
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const maxPetals = 12; // Số lượng ít, bay rất chậm tránh rối mắt
    const petals: Petal[] = [];

    // Bảng màu cánh hoa đồng điệu với design: champagne gold, floral beige, cream
    const colors = [
      'rgba(230, 213, 189, 0.45)', // Soft floral beige
      'rgba(201, 162, 87, 0.3)',   // Champagne gold
      'rgba(255, 253, 248, 0.5)',   // Cream
      'rgba(226, 210, 180, 0.35)'   // Muted gold beige
    ];

    for (let i = 0; i < maxPetals; i++) {
      petals.push({
        x: Math.random() * width,
        y: Math.random() * height - height,
        r: Math.random() * 5 + 3, // đường kính cánh hoa 3px - 8px
        d: Math.random() * 0.6 + 0.3, // tốc độ rơi rất chậm
        color: colors[Math.floor(Math.random() * colors.length)],
        tilt: Math.random() * 8 - 4,
        tiltAngleIncremental: Math.random() * 0.02 + 0.005,
        tiltAngle: Math.random() * Math.PI,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < maxPetals; i++) {
        const p = petals[i];
        
        ctx.save();
        ctx.beginPath();
        ctx.translate(p.x + p.r, p.y + p.r);
        ctx.rotate(p.tiltAngle);
        ctx.fillStyle = p.color;

        // Vẽ cánh hoa hình bầu dục mảnh lãng mạn
        ctx.moveTo(-p.r, 0);
        ctx.bezierCurveTo(-p.r, -p.r * 1.5, p.r, -p.r * 1.5, p.r, 0);
        ctx.bezierCurveTo(p.r, p.r * 1.5, -p.r, p.r * 1.5, -p.r, 0);
        
        ctx.fill();
        ctx.restore();

        // Cập nhật vị trí rơi
        p.y += p.d;
        p.x += Math.sin(p.tiltAngle) * 0.2; // chao lượn nhẹ
        p.tiltAngle += p.tiltAngleIncremental;

        // Trả lại cánh hoa lên trên nếu rơi hết màn hình
        if (p.y > height || p.x > width || p.x < -p.r * 2) {
          p.x = Math.random() * width;
          p.y = -20;
          p.tiltAngle = Math.random() * Math.PI;
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="petal-canvas"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 2,
      }}
      aria-hidden="true"
    />
  );
};
