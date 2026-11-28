/* ============================================================
   WHATSAPP NUMARASI
   Ülke koduyla, boşluksuz ve başında + olmadan yazın.
   Örnek: "905321234567"
   Boş bırakılırsa WhatsApp kişi seçme ekranıyla açılır.
   ============================================================ */
var WHATSAPP_NUMBER = "";

function waLink(text) {
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);
}

document.addEventListener("DOMContentLoaded", function () {
  // Mobil menü
  var btn = document.querySelector(".menu-btn");
  var nav = document.querySelector(".nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); });
    });
  }

  // WhatsApp bağlantıları
  document.querySelectorAll("[data-wa]").forEach(function (a) {
    a.href = waLink(a.getAttribute("data-wa") || "Merhaba, Rose Yönetim ve Gayrimenkul web sitesinden yazıyorum. Bilgi almak istiyorum.");
    a.target = "_blank";
    a.rel = "noopener";
  });

  // Teklif formları → WhatsApp
  document.querySelectorAll("form.wa-form").forEach(function (form) {
    var err = form.querySelector(".form-err");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var kvkk = form.querySelector("input[type=checkbox]");
      if (kvkk && !kvkk.checked) { err.textContent = "Lütfen KVKK Aydınlatma Metni onay kutusunu işaretleyin."; err.style.display = "block"; return; }
      var lines = ["Merhaba, web sitenizden teklif almak istiyorum.", ""], filled = false;
      form.querySelectorAll("[data-label]").forEach(function (f) {
        var v = (f.value || "").trim();
        if (!v) return;
        filled = true;
        lines.push(f.getAttribute("data-label") + ": " + v);
      });
      if (!filled) { err.textContent = "Lütfen formu doldurun."; err.style.display = "block"; return; }
      err.style.display = "none";
      window.open(waLink(lines.join("\n")), "_blank");
    });
  });

  // Yıl
  document.querySelectorAll(".year").forEach(function (el) { el.textContent = new Date().getFullYear(); });
});
