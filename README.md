# Mini Academy API

## Mô tả
Mini Academy API là một RESTful API đơn giản cho nền tảng e-learning, hỗ trợ quản lý khóa học và xác thực người dùng.

## Cài đặt
1. Cài đặt dependencies:
   ```bash
   npm install
   ```
2. Tạo file .env hoặc dùng file hiện có.
3. Chạy server:
   ```bash
   npm run dev
   ```

## API chính
- GET / → kiểm tra server
- GET /api/courses → lấy danh sách khóa học
- GET /api/courses/:id → lấy khóa học theo ID
- POST /api/courses → tạo khóa học (cần JWT)
- PUT /api/courses/:id → cập nhật khóa học (cần JWT)
- DELETE /api/courses/:id → xóa khóa học (chỉ admin)
- POST /api/auth/register → đăng ký tài khoản
- POST /api/auth/login → đăng nhập và nhận JWT

## Test
```bash
npm test
```
