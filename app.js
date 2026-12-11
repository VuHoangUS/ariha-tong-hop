/* Dựng thẻ ứng dụng + huy hiệu số đỏ + danh sách "Việc cần làm" từ window.UNG_DUNG (ung-dung.js). */
(function () {
  "use strict";

  const SAP_HET_HAN_NGAY = 7; // còn ≤ 7 ngày thì tô cam

  function svg(ten, lop) {
    const p = (window.BIEU_TUONG || {})[ten];
    if (!p) return "";
    return `<svg class="${lop || "bt"}" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">${p}</svg>`;
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function soNgayConLai(han) {
    const homNay = new Date();
    homNay.setHours(0, 0, 0, 0);
    const h = new Date(han + "T00:00:00");
    return Math.round((h - homNay) / 86400000);
  }

  function ghiChuHan(han) {
    const n = soNgayConLai(han);
    const ngay = new Date(han + "T00:00:00").toLocaleDateString("vi-VN");
    if (n < 0) return { lop: "qua-han", chu: `Quá hạn ${-n} ngày (${ngay})` };
    if (n === 0) return { lop: "qua-han", chu: `Hết hạn hôm nay (${ngay})` };
    if (n <= SAP_HET_HAN_NGAY) return { lop: "sap-han", chu: `Còn ${n} ngày (${ngay})` };
    return { lop: "", chu: `Hạn ${ngay}` };
  }

  /** Hỏi một ứng dụng xem người dùng có bao nhiêu việc. Luôn trả về mảng (lỗi → mảng rỗng). */
  async function layViec(ud) {
    const nguon = ud.nguonViec;
    if (!nguon) return [];
    if (nguon.loai === "minh-hoa") return nguon.viec || [];
    if (nguon.loai === "api") {
      try {
        const r = await fetch(nguon.url, { credentials: "include" });
        if (!r.ok) return [];
        const du = await r.json();
        return Array.isArray(du.viec) ? du.viec : [];
      } catch {
        return [];
      }
    }
    return [];
  }

  function veThe(ud, viec) {
    const so = viec.length;
    const quaHan = viec.some((v) => soNgayConLai(v.han) <= 0);
    const the = document.createElement(ud.sapCo ? "div" : "a");
    the.className = "the-ud" + (ud.sapCo ? " sap-co" : "");
    if (!ud.sapCo) {
      the.href = ud.link;
      the.target = "_blank";
      the.rel = "noopener";
    }
    const nhanSo = so > 0
      ? `<span class="huy-hieu${quaHan ? " nhay" : ""}" title="${so} việc cần xử lý" aria-label="${so} việc cần xử lý">${so > 99 ? "99+" : so}</span>`
      : "";
    const dongViec = so > 0
      ? `<p class="viec-gan-nhat ${ghiChuHan(viec[0].han).lop}">${svg("ph-clock", "bt nho")}${esc(ghiChuHan(viec[0].han).chu)}</p>`
      : "";
    the.innerHTML = `
      <div class="o-bieu-tuong">${svg(ud.bieuTuong, "bt lon")}${nhanSo}</div>
      <div class="noi-dung">
        <h3>${esc(ud.ten)} ${ud.sapCo ? '<span class="nhan-sap-co">Sắp có</span>' : ""}</h3>
        <p>${esc(ud.moTa)}</p>
        ${dongViec}
      </div>
      ${ud.sapCo ? "" : svg("ph-arrow-up-right", "bt mui-ten")}`;
    return the;
  }

  function veDanhSachViec(tatCa) {
    const ol = document.querySelector("[data-ds-viec]");
    if (!tatCa.length) {
      ol.innerHTML = '<li class="trong">Bạn không có việc nào cần xử lý. 🎉</li>';
      return;
    }
    tatCa.sort((a, b) => a.han.localeCompare(b.han));
    ol.innerHTML = tatCa
      .map((v) => {
        const g = ghiChuHan(v.han);
        return `<li class="${g.lop}">
          <span class="nguon">${esc(v.ud)}</span>
          <a href="${esc(v.link)}" target="_blank" rel="noopener">${esc(v.tieuDe)}</a>
          <span class="han">${svg("ph-clock", "bt nho")}${esc(g.chu)}</span>
        </li>`;
      })
      .join("");
  }

  function capNhatTong(tatCa) {
    const so = tatCa.length;
    const quaHan = tatCa.filter((v) => soNgayConLai(v.han) <= 0).length;
    document.querySelectorAll("[data-tong]").forEach((el) => {
      el.textContent = so;
      el.hidden = so === 0;
    });
    document.querySelector("[data-tong-so]").textContent = so;
    document.querySelector("[data-tong-ghi-chu]").textContent =
      so === 0 ? "Không có việc tồn đọng" : quaHan > 0 ? `${quaHan} việc đã quá hạn` : "Chưa có việc quá hạn";
    document.title = (so > 0 ? `(${so}) ` : "") + document.title.replace(/^\(\d+\)\s*/, "");
  }

  async function khoiDong() {
    document.querySelectorAll("[data-bt]").forEach((el) => {
      el.outerHTML = svg(el.dataset.bt, "bt nho");
    });

    const ds = window.UNG_DUNG || [];
    const ketQua = await Promise.all(ds.map(layViec));
    const tatCa = [];

    ds.forEach((ud, i) => {
      const viec = ketQua[i].slice().sort((a, b) => a.han.localeCompare(b.han));
      const luoi = document.querySelector(`[data-nhom="${ud.nhom}"]`);
      if (luoi) luoi.appendChild(veThe(ud, viec));
      viec.forEach((v) => tatCa.push({ ...v, ud: ud.ten }));
    });

    veDanhSachViec(tatCa);
    capNhatTong(tatCa);
  }

  document.addEventListener("DOMContentLoaded", khoiDong);
})();
