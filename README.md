# REWIND. — Kỷ yếu thanh xuân

Kỷ yếu số tiếng Việt cho lớp 12A... trường THPT Tân Phú, niên khóa 2024–2027. Dự án dùng dữ liệu JSON trong repository, SVG minh họa tự vẽ và tệp media cục bộ. Không cần tài khoản, máy chủ hoặc API.

## Cài đặt

Cài Node.js 20 trở lên, mở terminal ở thư mục dự án rồi chạy:

```sh
npm install
npm run dev
```

Mở địa chỉ Vite hiện trong terminal. Kiểm tra kiểu TypeScript bằng `npm run typecheck`, tạo bản production bằng `npm run build`.

## Đưa lên GitHub Pages

Đưa repository lên GitHub và chọn Settings → Pages → Source: GitHub Actions. Workflow ở `.github/workflows/deploy.yml` tự build khi push nhánh main. Vite dùng base tương đối nên hỗ trợ đường dẫn repository con, kể cả `https://username.github.io/rewind/`.

## Sửa nội dung

JSON là nguồn dữ liệu có thể chỉnh trực tiếp. Các tệp ở `src/data` gồm `config.json`, `students.json`, `memories.json`, `events.json`, `quotes.json`, `timeline.json` và `letters.json`. Tệp TypeScript cùng tên nhập JSON để tiện sử dụng trong ứng dụng.

Sửa `school`, `className`, `years`, `start`, `end`, `tagline` trong `config.json` để đổi tên lớp, trường, niên khóa và lời dẫn. Đặt `demoMode` thành `false` để chỉ hiện bản ghi có `demo: false`. Thay `teachers` để đổi danh sách credit.

Thêm thành viên vào `students.json`. Giữ `id` duy nhất, tăng `number`, điền tên và đường dẫn ảnh tương đối như `assets/images/students/01.jpg`. Các trường hồ sơ gồm `nickname`, `quote`, `tags`, `bio`, `message`, `dream`, `birthday`, `favorite`, `photos`. Bỏ `demo: true` hoặc đặt thành false để bản ghi hiển thị khi tắt chế độ demo.

Thêm kỷ niệm vào `memories.json` với `id`, `title`, `description`, `date` theo YYYY-MM-DD, `category`, `year` là 10, 11 hoặc 12, mảng ID `students`, `location`, `image`, `video` và số `art` từ 0 đến 8. Đường dẫn ảnh và video nằm dưới `public/`, ví dụ `assets/images/memories/san-truong.webp` và `assets/videos/thanh-xuan.mp4`. Để trống ảnh, trang tự hiện artwork SVG. Ảnh kỷ niệm có thể đặt trong `public/assets/images/memories`, ảnh đại diện trong `public/assets/images/students`, ảnh sự kiện trong `public/assets/images/events`, ảnh tốt nghiệp trong `public/assets/images/graduation`.

Đặt âm thanh trong `public/assets/audio`, rồi điền `audio` trong `config.json`, chẳng hạn `assets/audio/nhac-nen.mp3`. Phát nhạc cần thao tác bật âm thanh của người xem. Video phát được trong trình duyệt và dùng poster từ ảnh hoặc artwork.

Sửa danh sách sự kiện ở `events.json`, trích dẫn ở `quotes.json`, chương và ID ký ức ở `timeline.json`, thư và ngày mở ở `letters.json`. Mở Studio tại `#/studio` để thêm kỷ niệm, nhập JSON hoặc tải dữ liệu. Công cụ chạy trong trình duyệt. Với nhiều ảnh, giữ các ảnh cùng JSON tại `public/assets/images/memories`; ZIP là gói dữ liệu để tải về, sau đó chép tệp vào repository. Export không tự commit hay cập nhật GitHub.

Có chín artwork SVG tự vẽ tại `public/assets/placeholders`. Đổi nội dung các SVG này để thay phong cảnh minh họa. Bảng màu và kiểu chữ nằm trong `src/styles/main.css`. Font Be Vietnam Pro, Playfair Display, Caveat và Space Grotesk được đóng gói cùng ứng dụng.

Để bỏ dữ liệu demo, đặt `demoMode: false` trong config rồi xóa các bản ghi có `demo: true` khỏi JSON. Có thể thay đổi cấu hình trực tiếp trong JSON bằng trình soạn thảo văn bản.

## Ảnh và quyền riêng tư

Nén ảnh trước khi thêm. Ảnh web thường nên dùng WebP hoặc JPEG, kích thước cạnh dài khoảng 1600 px là đủ cho ảnh nội dung. Xin phép học sinh và người giám hộ trước khi công khai ảnh nhận diện, tên, ngày sinh hoặc thông tin cá nhân. GitHub Pages là hosting tĩnh công khai. Thư hẹn ngày mở chỉ được ẩn bằng giao diện theo ngày. Tệp vẫn có thể được tải về trước ngày đó, không có mã hóa hay bảo vệ riêng tư.

## Giới hạn hosting tĩnh

GitHub Pages phục vụ tệp tĩnh. Studio tải dữ liệu về thiết bị và không ghi ngược lên GitHub. Không có đăng nhập, cơ sở dữ liệu hoặc đồng bộ cộng tác. Muốn cập nhật website, thêm JSON và media vào repository rồi commit, push nhánh main. Thư mục `dist` được tạo tự động khi build.
