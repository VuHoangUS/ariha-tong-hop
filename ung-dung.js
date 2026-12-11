/* ============================================================================
   DANH SÁCH ỨNG DỤNG HIỆN TRÊN CỔNG — sửa ở đây là đủ, không cần đụng file khác.

   Mỗi ứng dụng có:
   - ten, moTa, link, bieuTuong (tên biểu tượng Phosphor, xem https://phosphoricons.com)
   - nhom: "lam-viec" (có tài khoản, có việc phải làm) hoặc "tra-cuu" (xem thông tin công khai)
   - sapCo: true  → hiện nhãn "Sắp có", chưa bấm được
   - nguonViec: nơi cổng hỏi "người này đang có bao nhiêu việc cần làm"
       { loai: "minh-hoa", viec: [...] }   → số giả để xem thử giao diện (hiện tại)
       { loai: "api", url: "https://..." } → sau này: gọi hàm đếm việc của app đó
     Mỗi việc: { tieuDe, han: "YYYY-MM-DD", link }
   ========================================================================== */

window.UNG_DUNG = [
  {
    ma: "ncccs",
    ten: "Đề tài cấp cơ sở",
    moTa: "Đăng ký đề cương, thẩm định, nộp nghiệm thu và báo cáo tiến độ đề tài NCKH cấp cơ sở.",
    link: "https://nckh.bvtn.edu.vn/",
    bieuTuong: "ph-flask",
    nhom: "lam-viec",
    nguonViec: {
      loai: "minh-hoa",
      viec: [
        { tieuDe: "Báo cáo tiến độ 6 tháng — đề tài “Đánh giá nguy cơ té ngã ở người cao tuổi”", han: "2026-12-15", link: "https://nckh.bvtn.edu.vn/de-tai-cua-toi" },
        { tieuDe: "Chấm phiếu nhận xét đề cương (1 đề tài được phân công)", han: "2026-12-20", link: "https://nckh.bvtn.edu.vn/viec-can-cham" },
      ],
    },
  },
  {
    ma: "de-tai-cac-cap",
    ten: "Đề tài các cấp",
    moTa: "Đề tài cấp Sở, Bộ Y tế, Đại học Quốc gia, cấp Nhà nước và nhiệm vụ khoa học – công nghệ.",
    link: "#",
    bieuTuong: "ph-medal",
    nhom: "lam-viec",
    sapCo: true,
    nguonViec: {
      loai: "minh-hoa",
      viec: [
        { tieuDe: "Báo cáo định kỳ 6 tháng — nhiệm vụ cấp Bộ Y tế (đã quá hạn)", han: "2026-12-05", link: "#" },
      ],
    },
  },
  {
    ma: "hoi-thao",
    ten: "Hội thảo khoa học",
    moTa: "Tra cứu chương trình, báo cáo viên và tài liệu Sinh hoạt khoa học – Hội thảo 2026.",
    link: "https://vuhoangus.github.io/shkh-2026/",
    bieuTuong: "ph-presentation-chart",
    nhom: "tra-cuu",
  },
  {
    ma: "cme",
    ten: "Đào tạo liên tục (CME)",
    moTa: "Tra cứu khoá học, số tiết và chứng nhận đào tạo y khoa liên tục.",
    link: "https://cme.ariha.org.vn/",
    bieuTuong: "ph-graduation-cap",
    nhom: "tra-cuu",
  },
];
