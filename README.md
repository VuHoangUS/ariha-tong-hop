# Cổng Khoa học – Đào tạo (ARiHA tổng hợp)

Trang trung gian gom các ứng dụng của Viện ARiHA – Bệnh viện Thống Nhất vào một chỗ, kèm
**huy hiệu số đỏ** báo người dùng đang có việc / có hạn cần xử lý.

| Ứng dụng | Địa chỉ | Có huy hiệu việc? |
|---|---|---|
| Đề tài cấp cơ sở (NCCCS) | https://nckh.bvtn.edu.vn/ | Có — chấm thẩm định, báo cáo tiến độ, nghiệm thu |
| Đề tài các cấp (Sở, Bộ Y tế, ĐHQG, Nhà nước, nhiệm vụ KH&CN) | chưa có | Có — báo cáo định kỳ 6 tháng |
| Hội thảo khoa học | https://vuhoangus.github.io/shkh-2026/ | Không (tra cứu) |
| CME | https://cme.ariha.org.vn/ | Không (tra cứu) |

> **Trạng thái: bản xem thử.** Số việc đang là dữ liệu minh hoạ (ghi trong `ung-dung.js`),
> chưa nối với tài khoản thật.

## File

| File | Chứa gì |
|---|---|
| `index.html` | Khung trang: đầu trang, hero, lưới ứng dụng, danh sách "Việc cần làm", chân trang |
| `ung-dung.js` | **Danh sách ứng dụng** — thêm/bớt/sửa link ở đây |
| `app.js` | Vẽ thẻ, đếm việc, tô màu theo hạn (quá hạn = đỏ, ≤ 7 ngày = cam) |
| `styles.css` | Giao diện, theo màu xanh BV Thống Nhất `#2272b8` của NCCCS |
| `bieu-tuong.js` | Biểu tượng Phosphor nhúng sẵn |
| `xem-truoc/` | Ảnh chụp màn hình máy tính / điện thoại |

## Số đỏ lấy từ đâu (kế hoạch)

Huy hiệu **không cần** các app chung một repo — chỉ cần mỗi app có một "cửa" trả lời câu hỏi
*"người đang đăng nhập có những việc gì, hạn khi nào?"* theo cùng một mẫu:

```json
{ "viec": [ { "tieuDe": "Báo cáo tiến độ 6 tháng – …", "han": "2026-12-15", "link": "https://…" } ] }
```

Với NCCCS (và app "Đề tài các cấp" nếu dùng chung dự án Supabase), "cửa" đó là một hàm SQL
`viec_cua_toi()` — cổng gọi bằng phiên đăng nhập của chính người dùng, nên mỗi người chỉ thấy việc
của mình (luật quyền RLS giữ nguyên).

## Chạy thử

Mở thẳng `index.html` bằng trình duyệt, hoặc triển khai thư mục này lên Vercel (không cần build).
