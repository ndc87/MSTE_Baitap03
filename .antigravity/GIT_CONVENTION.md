# Quy tắc Push Code

Tài liệu này quy định các tiêu chuẩn về đặt tên nhánh và cấu trúc commit để đảm bảo tính nhất quán và dễ quản lý trong quá trình phát triển dự án.

## 1. Quy tắc đặt tên Nhánh (Branching Strategy)

Sử dụng mô hình Git Flow đơn giản hóa để phân loại công việc:

- **main / master**: Nhánh chứa code ổn định nhất, dùng để deploy lên production.
- **develop**: Nhánh tích hợp các tính năng mới từ các thành viên.
- **feature/<tên-tính-năng>**: Nhánh phát triển một tính năng cụ thể.
    *   *Ví dụ:* `feature/login-module`, `feature/cart-functionality`
- **fix/<tên-lỗi>**: Nhánh sửa lỗi.
    *   *Ví dụ:* `fix/db-connection-leak`, `fix/ui-responsive-issue`
- **hotfix/<tên-lỗi-gấp>**: Sửa lỗi trực tiếp trên nhánh `main` khi có sự cố nghiêm trọng cần xử lý ngay lập tức.

## 2. Quy tắc Commit (Conventional Commits)

Một commit chất lượng phải trả lời được câu hỏi: **Nó làm gì và tại sao?**

### Cấu trúc chuẩn:
`<type>: <description>`

### Các loại Type phổ biến:

| Type | Ý nghĩa | Ví dụ |
| :--- | :--- | :--- |
| **feat** | Thêm một tính năng mới | `feat: add mongoose schema for orders` |
| **fix** | Sửa một lỗi (bug) | `fix: handle null token in auth middleware` |
| **docs** | Thay đổi tài liệu (README, documentation...) | `docs: update database ERD description` |
| **style** | Thay đổi format code (không đổi logic) | `style: run prettier for user controller` |
| **refactor** | Cấu trúc lại code (không thêm feat/fix) | `refactor: optimize mongo query for products` |
| **test** | Thêm hoặc sửa các file test | `test: add unit test for coin balance` |
