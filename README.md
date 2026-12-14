# Ký hiệu tiếng Việt · LB1 v1.0

Trang tĩnh, không backend, không API, không gửi văn bản. Mở index.html cùng các tệp JS/CSS hoặc phục vụ bằng GitHub Pages.

- 27 phụ âm đầu (gồm ∅) × 875 vần mang thanh = 23625 ô; 23597 dạng chữ phân biệt, 6427 dạng ghi nhận trong nguồn.
- Thư viện SVG và ma trận hàng/cột, tìm theo CQN/CVNSS/ID, bộ lọc, phân trang, chi tiết, sao chép.
- Đỏ đậm: sai quy tắc cấu trúc được cài đặt; đỏ nhạt: chưa ghi nhận. Không suy diễn nghĩa độc lập hoặc toàn bộ từ ghép.
- LB1 là ký hiệu thiết kế mới lấy cảm hứng từ Linear B, không phải văn tự lịch sử.

## ABI LB1
Danh sách ID là tập hợp duy nhất của onset × rimes, sắp xếp theo thứ tự UTF-16 JavaScript, đánh số từ 0. Không đổi data.js v1; nếu mở rộng phải phát hành namespace/version mới. SVG 16 bit (bit thấp trước), mỗi ID một hình. Không sử dụng Unicode Linear B hay PUA thay thế âm tiết. Khung dạng LB1|g:id:cvss[:utf16hex]|u:utf16hex. Mã CVSS được encodeURIComponent; trường utf16hex tùy chọn phục hồi chữ hoa, NFD, v.v.; raw u lưu ký tự ngoài bảng. Giải mã xác thực ID, CVSS, metadata và dạng canonical. CVNSS gốc không 1:1, LB1 mới có tính khả nghịch. Không phải mã hóa bảo mật.

## Kiểm thử
node test.cjs

## Nguồn
Xem SOURCES.md. Long Ngo · CVNSS4.0 (Kiều Trường Lâm và Trần Tư Bình) · UndertheseaNLP (Apache-2.0).
