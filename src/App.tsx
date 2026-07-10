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

  // Dọn dẹp trình chơi nhạc khi component unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  // Bắt đầu phát nhạc sau khi khách click "XEM THIỆP"
  const handleStartMusic = () => {
    const isMuted = sessionStorage.getItem('music_muted') === 'true';
    setPlayingState(true); // Đánh dấu là nhạc đã bắt đầu chạy
    if (isMuted) return;

    // Khởi tạo Audio hoặc Video trực tiếp trong phạm vi click của người dùng để iOS/Android cho phép phát
    if (!audioRef.current) {
      const isMp4 = weddingData.music.endsWith('.mp4');
      let media: HTMLAudioElement;

      if (isMp4) {
        // iOS Safari chặn phát tệp .mp4 trong thẻ Audio. Ta dùng thẻ Video ẩn và bật playsInline để phát nhạc nền.
        const video = document.createElement('video');
        video.src = weddingData.music;
        video.loop = true;
        video.volume = 0.45;
        video.playsInline = true;
        video.setAttribute('playsinline', 'true');
        video.setAttribute('webkit-playsinline', 'true');
        video.style.display = 'none';
        document.body.appendChild(video);
        media = video as unknown as HTMLAudioElement;
      } else {
        media = new Audio(weddingData.music);
        media.loop = true;
        media.volume = 0.45;
      }
      
      audioRef.current = media;

      // Cơ chế xử lý lỗi và chuyển nguồn nhạc dự phòng
      const handleAudioError = () => {
        console.warn("Lỗi hoặc trình duyệt không hỗ trợ tệp nhac.mp4. Đang tự động thử tệp dự phòng nhac.mp3...");
        
        // Khởi tạo tệp dự phòng nhac.mp3
        const fallback = new Audio('/audio/nhac.mp3');
        fallback.loop = true;
        fallback.volume = 0.45;

        // Lắng nghe lỗi tiếp theo của tệp fallback nhac.mp3
        const handleFallbackError = () => {
          console.warn("Tệp nhạc dự phòng nhac.mp3 cũng bị lỗi. Đang chuyển sang tệp wedding-music.mp3...");
          const defaultFallback = new Audio('/audio/wedding-music.mp3');
          defaultFallback.loop = true;
          defaultFallback.volume = 0.45;

          defaultFallback.addEventListener('error', () => {
            console.warn("Tất cả các nguồn nhạc nền đều không tải được. Trình phát nhạc sẽ tắt.");
            setPlayingState(false);
          });

          if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current = defaultFallback;
            
            // Phát tiếp nếu trạng thái lúc đó là bật nhạc
            const stillMuted = sessionStorage.getItem('music_muted') === 'true';
            if (!stillMuted && isMusicPlayingRef.current) {
              defaultFallback.play()
                .then(() => setPlayingState(true))
                .catch(() => setPlayingState(false));
            }
          }
        };

        fallback.addEventListener('error', handleFallbackError);

        if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current = fallback;
          
          const stillMuted = sessionStorage.getItem('music_muted') === 'true';
          if (!stillMuted && isMusicPlayingRef.current) {
            fallback.play()
              .then(() => setPlayingState(true))
              .catch(() => setPlayingState(false));
          }
        }
      };

      media.addEventListener('error', handleAudioError);
    }

    // Phát nhạc
    audioRef.current.play()
      .then(() => {
        setPlayingState(true);
      })
      .catch((err) => {
        console.warn("Hệ thống di động chặn phát nhạc tự động:", err);
        setPlayingState(false);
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
