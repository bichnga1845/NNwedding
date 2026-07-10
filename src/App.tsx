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
  
  // Dùng ref để theo dõi trạng thái nhạc đồng bộ tức thời trong các callback bất đồng bộ
  const isMusicPlayingRef = useRef(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const setPlayingState = (playing: boolean) => {
    setIsMusicPlaying(playing);
    isMusicPlayingRef.current = playing;
  };

  // Khởi động và tải trước nhạc nền dưới dạng video ẩn ngoài màn hình (Preload)
  useEffect(() => {
    const isMuted = sessionStorage.getItem('music_muted') === 'true';
    if (!audioRef.current && !isMuted) {
      // iOS Safari chặn phát tệp .mp4 trong thẻ Audio, nhưng thẻ Video ẩn với display:none sẽ bị tự động dừng (suspend).
      // Giải pháp: Sử dụng thẻ Video đặt ngoài vùng nhìn thấy (off-screen) của màn hình di động.
      const video = document.createElement('video');
      video.src = weddingData.music; // "/audio/nhac.mp4"
      video.loop = true;
      video.volume = 0.45;
      video.preload = 'auto'; // Cho phép tải trước dữ liệu
      video.playsInline = true;
      video.setAttribute('playsinline', 'true');
      video.setAttribute('webkit-playsinline', 'true');
      
      // CSS ẩn video ngoài khung hình nhưng vẫn giữ trong cây DOM để iOS không tắt nguồn phát
      video.style.position = 'fixed';
      video.style.top = '-100px';
      video.style.left = '-100px';
      video.style.width = '1px';
      video.style.height = '1px';
      video.style.opacity = '0.001';
      video.style.pointerEvents = 'none';
      
      document.body.appendChild(video);
      audioRef.current = video as unknown as HTMLAudioElement;

      // Xử lý báo lỗi
      const handleAudioError = (e: any) => {
        console.warn("Lỗi tải tệp nhạc chính nhac.mp4. Điện thoại đang thử xử lý lại...", e);
      };

      video.addEventListener('error', handleAudioError);
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        if (audioRef.current.parentNode) {
          audioRef.current.parentNode.removeChild(audioRef.current);
        }
        audioRef.current = null;
      }
    };
  }, []);

  // Bắt đầu phát nhạc sau khi khách click "MỞ THIỆP"
  const handleStartMusic = () => {
    const isMuted = sessionStorage.getItem('music_muted') === 'true';
    setPlayingState(true); // Đánh dấu là nhạc đã kích hoạt phát
    if (isMuted) return;

    if (!audioRef.current) {
      const video = document.createElement('video');
      video.src = weddingData.music;
      video.loop = true;
      video.volume = 0.45;
      video.preload = 'auto';
      video.playsInline = true;
      video.setAttribute('playsinline', 'true');
      video.setAttribute('webkit-playsinline', 'true');
      video.style.position = 'fixed';
      video.style.top = '-100px';
      video.style.left = '-100px';
      video.style.width = '1px';
      video.style.height = '1px';
      video.style.opacity = '0.001';
      video.style.pointerEvents = 'none';
      document.body.appendChild(video);
      audioRef.current = video as unknown as HTMLAudioElement;
    }

    // Phát nhạc ngay lập tức (được kích hoạt trực tiếp từ click handler đồng bộ)
    audioRef.current.play()
      .then(() => {
        setPlayingState(true);
      })
      .catch((err) => {
        console.warn("Autoplay bị chặn hoặc đang nạp dữ liệu:", err);
        // Trạng thái chơi nhạc vẫn giữ true để nút đĩa quay hoạt động, và âm thanh sẽ tự phát khi tải xong
        setPlayingState(true); 
      });
  };

  // Bật/tắt nhạc bằng nút nổi
  const handleToggleMusic = () => {
    if (!audioRef.current) {
      handleStartMusic();
      return;
    }

    if (isMusicPlaying) {
      audioRef.current.pause();
      setPlayingState(false);
      sessionStorage.setItem('music_muted', 'true');
    } else {
      audioRef.current.play()
        .then(() => {
          setPlayingState(true);
          sessionStorage.setItem('music_muted', 'false');
        })
        .catch((err) => {
          console.warn("Không thể phát nhạc nền:", err);
          setPlayingState(false);
        });
    }
  };

  return (
    <div className="main-container">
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
