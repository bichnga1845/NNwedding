# Website Thiệp Cưới Online - Văn Nhật & Quỳnh Nga (Cập nhật Giai đoạn 2)

Một trang web thiệp cưới online cao cấp, lãng mạn và thanh lịch được viết bằng **React + TypeScript + Vite** và **Vanilla CSS**. Website được thiết kế tối ưu trên các thiết bị di động (mobile-first), đi kèm hiệu ứng cổng chào nhập tên, mở phong bì 3D có sáp niêm phong, âm nhạc nền tự động phát sau khi mở, đồng hồ đếm ngược thời gian thực, lưới sự kiện 4 card cân đối cho cả hai bên gia đình và hiệu ứng cánh hoa bay.

---

## 1. Cài đặt Dự án

Để chạy được dự án này trên máy tính của bạn, hãy đảm bảo đã cài đặt [Node.js](https://nodejs.org/). Sau đó thực hiện các bước sau:

1. Mở terminal tại thư mục dự án và cài đặt các phụ thuộc:
   ```bash
   npm install
   ```

2. Cài đặt các thư viện bổ sung nếu cần thiết (đã được cấu hình tự động trong `package.json`):
   ```bash
   npm install framer-motion lucide-react
   ```

---

## 2. Chạy Dự án ở Môi trường Local (Phát triển)

Khởi động máy chủ phát triển cục bộ:
```bash
npm run dev
```
Sau khi chạy lệnh, truy cập địa chỉ hiển thị trong terminal (mặc định là `http://localhost:5173`) trên trình duyệt để kiểm tra giao diện.

---

## 3. Biên dịch dự án (Build Production)

Biên dịch dự án ra các tệp tĩnh tối ưu hóa (HTML/CSS/JS) để sẵn sàng triển khai thực tế:
```bash
npm run build
```
Các tệp sau khi build sẽ nằm trong thư mục `/dist`. Bạn có thể chạy thử bản build bằng lệnh:
```bash
npm run preview
```

---

## 4. Hướng dẫn Thay đổi Thông tin Đám cưới

Toàn bộ thông tin cô dâu, chú rể, ngày giờ cử hành hôn lễ và tiệc mừng được quản lý tập trung tại tệp:
`src/data/wedding.ts`

Bạn chỉ cần chỉnh sửa các nội dung văn bản bên trong tệp này để cập nhật thông tin:
- Họ tên cô dâu chú rể, logo, thông tin cha mẹ hai bên gia đình.
- Thông tin 4 sự kiện cưới: Tiệc cưới nhà trai, Tiệc cưới nhà gái, Tiệc thân mật nhà trai, Tiệc thân mật nhà gái.
*(Lưu ý: Thời gian lưu dưới dạng định dạng ngày `YYYY-MM-DD` để đồng hồ đếm ngược và tính năng lưu lịch hoạt động chính xác).*

---

## 5. Hướng dẫn Thay thế Nhạc nền & Cơ chế Fallback

Nhạc nền mặc định được liên kết đến tệp:
`public/audio/nhac.mp4`

Để thay thế nhạc nền của bạn:
1. Chuẩn bị một tệp âm thanh định dạng `.mp4` (hoặc `.mp3` dự phòng).
2. Đổi tên tệp thành `nhac.mp4` (và `nhac.mp3` nếu có).
3. Sao chép và dán đè vào thư mục `public/audio/`.

### Lưu ý quan trọng về định dạng âm thanh:
- Hệ thống hỗ trợ tính năng **Tự động Fallback**: Trình phát sẽ thử tải tệp `nhac.mp4` trước. Nếu trình duyệt của khách mời không hỗ trợ giải mã codec âm thanh trong tệp MP4 hoặc tệp không tồn tại, hệ thống sẽ tự động thử tệp dự phòng `/audio/nhac.mp3`, và cuối cùng là `/audio/wedding-music.mp3` mà không làm treo website hoặc hiển thị lỗi console nghiêm trọng.
- **Khuyến nghị**: Tệp `.mp3` thường có mức độ tương thích trình duyệt di động tốt hơn và nhẹ hơn so với `.mp4` âm thanh. Nên chuẩn bị sẵn tệp `.mp3` dự phòng trong thư mục `public/audio/`.

---

## 6. Hướng dẫn Thay thế Hình ảnh Cưới (Groom, Bride, Couple, Logo)

Trang web đã được thiết kế sẵn các khung hiển thị ảnh nghệ thuật với bo góc oval mềm mại, viền vàng champagne và hiệu ứng quét sáng ánh kim. 

Hãy thay thế các file ảnh của bạn vào các đường dẫn tương ứng sau:
1. **Ảnh chân dung chú rể**: `public/images/groom.jpg`
2. **Ảnh chân dung cô dâu**: `public/images/bride.jpg`
3. **Ảnh đôi cô dâu & chú rể**: `public/images/couple.jpg`
4. **Logo cưới**: `public/images/logo.png`

*Lưu ý: Nếu hình ảnh thực tế chưa được thêm vào các thư mục trên hoặc bị lỗi tải, hệ thống sẽ tự động hiển thị khung Placeholder mỹ thuật có kèm hoa văn line-art tinh tế cùng nhãn chỉ dẫn để giao diện không bao giờ bị lỗi hoặc vỡ layout.*

---

## 7. Cổng Nhập Tên & Logic Cá nhân hóa Khách Mời

Website tích hợp custom hook `useGuestName` để tự động thu thập và đồng bộ hóa tên khách mời trên toàn bộ các vị trí thư mời trong website theo thứ tự ưu tiên sau:

1. **Tên khách vừa nhập trong ô input**: Khách tự gõ tên tại cổng chào và bấm "XEM THIỆP" (Hệ thống sẽ trim khoảng trắng thừa, giới hạn tối đa 60 ký tự, hỗ trợ Enter và hiển thị validation lỗi nếu tên trống).
2. **Tên trên URL**: Nhận diện tham số `?guest=...` trên đường dẫn URL (Ví dụ: `/?guest=Nguyễn%20Văn%20An`).
3. **Tên đã lưu trong sessionStorage**: Đọc lại từ `sessionStorage.getItem('weddingGuestName')` để giữ tên khách nếu họ tải lại trang trong cùng phiên truy cập.
4. **Yêu cầu nhập tên**: Nếu trống hoàn toàn, hệ thống sẽ yêu cầu người dùng nhập tên trước khi mở thiệp.

*Tất cả các tên khách hiển thị đều được tự động định dạng Viết Hoa Chữ Cái Đầu tiên của mỗi từ để đảm bảo sự trang trọng và sử dụng phông chữ co giãn động CSS `clamp()` giúp tên không bị tràn khung kể cả khi tên cực dài.*

---

## 8. Hướng dẫn Triển khai lên Môi trường Live (Deploy)

Bạn có thể đưa trang web lên internet hoàn toàn miễn phí và nhanh chóng:

### Triển khai lên Vercel:
1. Tải lên mã nguồn dự án lên GitHub của bạn (ở chế độ Private hoặc Public).
2. Truy cập [Vercel](https://vercel.com/) và đăng nhập bằng tài khoản GitHub.
3. Chọn **Add New** -> **Project** -> Chọn repository thiệp cưới của bạn.
4. Giữ nguyên cấu trúc cấu hình mặc định (Vercel sẽ tự nhận diện dự án Vite) và nhấn **Deploy**.

### Triển khai lên Netlify:
1. Thực hiện tương tự như Vercel hoặc truy cập [Netlify](https://www.netlify.com/).
2. Kéo thả trực tiếp thư mục `dist` (đã chạy `npm run build` trước đó) vào khung tải lên của Netlify để triển khai ngay lập tức.
