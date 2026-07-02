import { useState, useEffect } from 'react';

// Bộ lưu trữ ngoài component để đồng bộ hóa trạng thái tức thì giữa các component khác nhau
let globalGuestName = '';

const getInitialGuestName = (): string => {
  if (globalGuestName) return globalGuestName;

  // 1. Kiểm tra tham số URL (?guest=...)
  const params = new URLSearchParams(window.location.search);
  const urlGuest = params.get('guest');
  if (urlGuest) {
    try {
      const decoded = decodeURIComponent(urlGuest).trim();
      if (decoded) {
        globalGuestName = decoded;
        sessionStorage.setItem('weddingGuestName', decoded);
        return decoded;
      }
    } catch (e) {
      const trimmed = urlGuest.trim();
      if (trimmed) {
        globalGuestName = trimmed;
        sessionStorage.setItem('weddingGuestName', trimmed);
        return trimmed;
      }
    }
  }

  // 2. Kiểm tra bộ nhớ phiên sessionStorage
  const sessionGuest = sessionStorage.getItem('weddingGuestName');
  if (sessionGuest) {
    globalGuestName = sessionGuest.trim();
    return globalGuestName;
  }

  return '';
};

// Danh sách đăng ký các callback cập nhật của component sử dụng hook
const listeners = new Set<(name: string) => void>();

export const useGuestName = () => {
  const [guestName, setGuestName] = useState<string>(getInitialGuestName());

  useEffect(() => {
    const handleChange = (name: string) => {
      setGuestName(name);
    };
    listeners.add(handleChange);
    return () => {
      listeners.delete(handleChange);
    };
  }, []);

  const updateGuestName = (name: string) => {
    // Làm sạch khoảng trắng ở đầu và cuối chuỗi
    const cleaned = name.trim();
    
    globalGuestName = cleaned;
    if (cleaned) {
      sessionStorage.setItem('weddingGuestName', cleaned);
    } else {
      sessionStorage.removeItem('weddingGuestName');
    }

    // Kích hoạt cập nhật cho tất cả component đang sử dụng hook này
    listeners.forEach((listener) => listener(cleaned));
  };

  // Định dạng viết hoa chữ cái đầu tiên của mỗi từ (Ví dụ: nguyễn văn an -> Nguyễn Văn An)
  const formatTitleCase = (str: string): string => {
    if (!str) return '';
    return str
      .split(/\s+/)
      .map((word) => {
        if (!word) return '';
        return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
      })
      .join(' ');
  };

  return {
    guestName, // Tên gốc (chưa định dạng)
    displayName: guestName ? formatTitleCase(guestName) : '', // Tên viết hoa các chữ cái đầu
    updateGuestName,
    hasGuestName: !!guestName,
  };
};
