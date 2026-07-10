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

  // Khởi động và tải trước nhạc nền (Preload) ngay khi trang vừa tải
  useEffect(() => {
    const isMuted = sessionStorage.getItem('music_muted') === 'true';
    if (!audioRef.current && !isMuted) {
      const audio = new Audio(weddingData.music); // "/audio/nhac.m4a"
      audio.loop = true;
      audio.volume = 0.45;
      audio.preload = 'auto'; // Cho phép trình duyệt tải trước nhạc
      audioRef.current = audio;

      // Xử lý lỗi và chuyển nguồn nhạc dự phòng
      const handleAudioError = () => {
        console.warn("Lỗi tải tệp nhạc chính nhac.m4a. Đang thử nạp tệp dự phòng...");
        const fallback = new Audio('/audio/nhac.mp3');
        fallback.loop = true;
        fallback.volume = 0.45;
        fallback.preload = 'auto';

        const handleFallbackError = () => {
          console.warn("Tệp nhạc dự phòng nhac.mp3 lỗi. Chuyển sang tệp mặc định...");
          const defaultFallback = new Audio('/audio/wedding-music.mp3');
          defaultFallback.loop = true;
          defaultFallback.volume = 0.45;
          defaultFallback.preload = 'auto';

          defaultFallback.addEventListener('error', () => {
            setPlayingState(false);
          });

          if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current = defaultFallback;
            if (isMusicPlayingRef.current) {
              defaultFallback.play().catch(() => setPlayingState(false));
            }
          }
        };

        fallback.addEventListener('error', handleFallbackError);

        if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current = fallback;
          if (isMusicPlayingRef.current) {
            fallback.play().catch(() => setPlayingState(false));
          }
        }
      };

      audio.addEventListener('error', handleAudioError);
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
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
      const audio = new Audio(weddingData.music);
      audio.loop = true;
      audio.volume = 0.45;
      audio.preload = 'auto';
      audioRef.current = audio;
    }

    // Phát nhạc ngay lập tức (được kích hoạt trực tiếp từ click handler)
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
