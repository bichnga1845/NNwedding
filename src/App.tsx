import { useState, useEffect, useRef } from 'react';
import { PetalEffect } from './components/PetalEffect';
import { InvitationOpening } from './components/InvitationOpening';
import { InvitationCard } from './components/InvitationCard';
import { MusicPlayer } from './components/MusicPlayer';
import { weddingData } from './data/wedding';

function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [musicSrc, setMusicSrc] = useState(weddingData.music); // "/audio/nhac.mp3"
  
  // Dùng ref để theo dõi trạng thái nhạc đồng bộ tức thời trong các callback bất đồng bộ
  const isMusicPlayingRef = useRef(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const setPlayingState = (playing: boolean) => {
    setIsMusicPlaying(playing);
    isMusicPlayingRef.current = playing;
  };

  // Đồng bộ phát tiếp khi đổi nguồn (ví dụ khi bị lỗi tự động chuyển sang tệp fallback)
  useEffect(() => {
    if (audioRef.current && isMusicPlaying) {
      audioRef.current.load();
      audioRef.current.play().catch((err) => {
        console.warn("Lỗi phát tệp nhạc dự phòng:", err);
      });
    }
  }, [musicSrc]);

  // Xử lý khi nạp file nhạc bị lỗi
  const handleAudioError = () => {
    if (musicSrc === '/audio/nhac.mp3') {
      console.warn("Lỗi tải tệp nhạc chính nhac.mp3. Thử fallback sang wedding-music.mp3...");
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

    if (audioRef.current) {
      audioRef.current.play()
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
    if (!audioRef.current) return;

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
          console.warn("Không thể bật nhạc nền:", err);
          setPlayingState(false);
        });
    }
  };

  return (
    <div className="main-container">
      {/* 
        Phần tử Audio ẩn dùng để nạp nhạc nền MP3 chất lượng cao.
        Với tệp MP3 chuẩn hóa, iOS Safari và tất cả các trình duyệt di động (bao gồm Messenger/Zalo)
        đều được hỗ trợ giải mã phần cứng bản địa, phát lập tức qua sự kiện click.
      */}
      <audio
        ref={audioRef}
        src={`${musicSrc}?v=2`}
        loop
        preload="auto"
        onError={handleAudioError}
      />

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
          {/* Tấm thiệp dẹt đơn giản sang trọng giống hình mẫu của nhà trai */}
          <InvitationCard />
          
          {/* Nút điều khiển trình nhạc nổi góc phải dưới */}
          <MusicPlayer isPlaying={isMusicPlaying} onToggle={handleToggleMusic} />
        </main>
      )}
    </div>
  );
}

export default App;
