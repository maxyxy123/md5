# NestJS — 6 bài tập DTO và REST API

## Chạy trên Windows
Cài Node.js 22 LTS hoặc mới hơn. Giải nén ZIP, mở folder nestjs-dto-lab trong VS Code, mở Terminal (PowerShell).

```powershell
npm install
npm run start:dev
```
Server: http://localhost:3000. Giữ terminal đang chạy. Có thể dùng `npm run build` để kiểm tra biên dịch.

## Test bằng Postman
Import file `NestJS-Lab.postman_collection.json`. Mở từng request, bấm Send. Với bài 6, vào Body > form-data, chọn lại file từ folder samples trên máy bạn, key avatar, kiểu File. Không tự đặt Content-Type multipart; Postman tự tạo boundary.

| Bài | Request | Kết quả dự kiến | Tên ảnh |
|---|---|---|---|
| 1 | POST /users, password 123456 | 400, lỗi tiếng Việt | 01-validation.png |
| 2 | GET /users?page=1&limit=2&sortBy=name&sortOrder=desc | 200, terminal hiện number cho page và limit | 02-pagination-terminal.png |
| 3 | PATCH /posts/1 | 200, đủ title, content, role, canPublish | 03-intersection.png |
| 4 | POST /events, endDate trước startDate | 400, lỗi tiếng Việt | 04-custom-validator.png |
| 5 | GET /products/1 | 200, _links gồm 4 hành động | 05-hateoas.png |
| 6 | POST /users/1/avatar, avatar.png | 201, file lưu trong uploads | 06-upload-success.png |
| 6 | POST /users/1/avatar, invalid.pdf | 400 | 06-upload-invalid.png |
| 6 | POST /users/1/avatar, large.png | 413 | 06-upload-large.png |

## Nộp bài
Dùng Win+Shift+S chụp ảnh thật sau khi test. Lưu ảnh vào screenshots theo tên trên. Bài 3 nên hiện cả request body và response. Bài 2 chụp terminal VS Code. Nén cả folder thành ZIP, bỏ node_modules, dist, uploads (có thể giữ ảnh upload nếu giáo viên yêu cầu). Giữ package.json, package-lock.json nếu npm install đã tạo, src, samples, collection, README và screenshots. Nộp ZIP lên hệ thống lớp theo yêu cầu giảng viên.

## Phạm vi
Dữ liệu mẫu, không dùng DB. Quyền trong bài 3 chỉ là dữ liệu validation, không phải cơ chế cấp quyền thật. Bài 5 mô phỏng mua hàng, không thanh toán. Bài 6 kiểm tra phần mở rộng, MIME, chữ ký đầu file và kích thước; chưa phải hệ thống kiểm duyệt ảnh production. Chỉ hỗ trợ .jpg và .png theo đề. Số điện thoại kiểm tra định dạng di động phổ biến, không xác minh thuê bao. Các kết quả trên là dự kiến; cần chạy thực tế để chụp minh chứng.
