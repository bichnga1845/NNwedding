import { useState, useEffect, useRef } from 'react';
import { ScrollProgress } from './components/ScrollProgress';
import { PetalEffect } from './components/PetalEffect';
import { InvitationOpening } from './components/InvitationOpening';
import { HeroSection } from './components/HeroSection';
import { ProfileSection } from './components/ProfileSection';
import { FamilySection } from './components/FamilySection';
import { MainInvitation } from './components/MainInvitation';
import { EventGrid } from './components/EventGrid';
import { CoupleGallery } from './components/CoupleGallery';
import { CountdownSection } from './components/CountdownSection';
import { ClosingSection } from './components/ClosingSection';
import { MusicPlayer } from './components/MusicPlayer';
import { weddingData } from './data/wedding';

function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [musicSrc, setMusicSrc] = useState(weddingData.music); // "/audio/nhac.mp4"
  
  // Dùng ref để theo dõi trạng thái nhạc đồng bộ tức thời trong các callback bất đồng bộ
  const isMusicPlayingRef = useRef(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const setPlayingState = (playing: boolean) => {
    setIsMusicPlaying(playing);
    isMusicPlayingRef.current = playing;
  };

  // Đồng bộ phát tiếp khi đổi nguồn (ví dụ khi bị lỗi codec tự động chuyển sang tệp fallback)
  useEffect(() => {
    if (videoRef.current && isMusicPlaying) {
      videoRef.current.load();
      videoRef.current.play().catch((err) => {
        console.warn("Lỗi phát tệp nhạc dự phòng:", err);
      });
    }
  }, [musicSrc]);

  // Xử lý khi nạp file nhạc bị lỗi codec hoặc 404
  const handleVideoError = () => {
    if (musicSrc === '/audio/nhac.mp4') {
      console.warn("Lỗi tải tệp nhạc chính nhac.mp4. Thử fallback sang nhac.mp3...");
      setMusicSrc('/audio/nhac.mp3');
    } else if (musicSrc === '/audio/nhac.mp3') {
      console.warn("Lỗi tải tệp nhac.mp3. Thử fallback sang wedding-music.mp3...");
      setMusicSrc('/audio/wedding-music.mp3');
    } else {
      console.warn("Tất cả các nguồn nhạc nền đều không tải được.");
      setPlayingState(false);
    }
  };

  // Bắt đầu phát nhạc sau khi khách click "MỞ THIỆP"
  const handleStartMusic = () => {
    const isMuted = sessionStorage.getItem('music_muted') === 'true';
    setPlayingState(true); // Đánh dấu là nhạc đã kích hoạt phát
    if (isMuted) return;

    if (videoRef.current) {
      videoRef.current.play()
        .then(() => {
          setPlayingState(true);
        })
        .catch((err) => {
          console.warn("Autoplay bị chặn hoặc đang nạp dữ liệu từ mạng:", err);
          // Trạng thái chơi nhạc vẫn giữ true để đĩa CD quay hoạt động, nhạc sẽ tự phát khi tải xong
          setPlayingState(true); 
        });
    }
  };

  // Bật/tắt nhạc bằng nút nổi CD
  const handleToggleMusic = () => {
    if (!videoRef.current) return;

    if (isMusicPlaying) {
      videoRef.current.pause();
      setPlayingState(false);
      sessionStorage.setItem('music_muted', 'true');
    } else {
      videoRef.current.play()
        .then(() => {
          setPlayingState(true);
          sessionStorage.setItem('music_muted', 'false');
        })
        .catch((err) => {
          console.warn("Không thể bật nhạc nền:", err);
          setPlayingState(false);
        });
    }
  };

  return (
    <div className="main-container">
      {/* 
        Phần tử video ẩn dùng để nạp nhạc nền MP4.
        Yêu cầu quan trọng của iOS Safari:
        - Phải có playsInline và kích thước thực tế lớn hơn 0 (ví dụ 320x180) và nằm trong viewport hoạt động.
        - Không dùng display: none (sẽ bị Safari ngắt phát để tiết kiệm năng lượng).
        - Ta đưa video về vị trí chính giữa màn hình (fixed), thu nhỏ cực đại bằng opacity, đặt z-index dưới cùng và vô hiệu hóa tương tác click.
      */}
      <video
        ref={videoRef}
        src={musicSrc}
        loop
        playsInline
        preload="auto"
        onError={handleVideoError}
        style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '320px',
          height: '180px',
          opacity: 0.001,
          zIndex: -9999,
          pointerEvents: 'none'
        }}
      />

      {/* Thanh cuộn tiến độ ở đầu trang */}
      {isOpened && <ScrollProgress />}

      {/* Hiệu ứng cánh hoa bay chậm rãi trên trang thiệp chính */}
      {isOpened && <PetalEffect />}

      {/* Màn hình nhập tên khách mời và mở phong bì cưới */}
      {!isOpened && (
        <InvitationOpening
          onOpen={() => setIsOpened(true)}
          onStartMusic={handleStartMusic}
        />
      )}

      {/* Toàn bộ nội dung thiệp cưới chính */}
      {isOpened && (
        <main>
          <HeroSection />
          <ProfileSection />
          <FamilySection />
          <MainInvitation />
          <EventGrid />
          <CoupleGallery />
          <CountdownSection />
          <ClosingSection />
          
          {/* Nút điều khiển trình nhạc nổi góc phải dưới */}
          <MusicPlayer isPlaying={isMusicPlaying} onToggle={handleToggleMusic} />
        </main>
      )}
    </div>
  );
}

export default App;
