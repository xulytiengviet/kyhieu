# Ký hiệu tiếng Việt · LB1 v1.1 (ABI v1 bất biến)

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

## Ma trận 6 thanh (v1.1)

Phụ âm đầu × vần không thanh × 6 thanh; 38880 ô sau khi nạp hai nguồn cố định. Chính: 6653 dạng phân biệt; mở rộng: 7884. Đỏ = ngoài cả hai danh sách, vàng = chỉ nguồn mở rộng, xanh = danh sách chính. Tra cứu chính xác cho cả các dạng không ráp được. Không suy diễn nghĩa hoặc khẩu ngữ chỉ từ membership. Nạp trực tiếp qua GitHub raw ở commit 3ce1108c934ef69f9a57a4f5d40c9da32f428d38, hoặc chọn hai tệp TXT cục bộ; không sao chép danh sách vào repo vì upstream không có giấy phép rõ ràng. Font Google Noto Sans/Noto Serif có fallback offline. ABI LB1 và data.js không đổi; các dạng mới ngoài ID dùng khung raw.

Kiểm thử: node test-atlas.cjs vietnamesesyllable.txt vietnamesesyllable_7884.txt
