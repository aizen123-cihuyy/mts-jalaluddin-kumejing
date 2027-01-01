/* ===== KONFIGURASI: GANTI NOMOR WHATSAPP (format internasional tanpa +, mis. 628123456789) ===== */
const NOMOR_WA = "08132648959"; // [ISI_NOMOR_WA]

/* ===== Gambar cadangan bila foto gagal dimuat ===== */
const FALLBACK =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🕌</text></svg>",
  );
document.addEventListener(
  "error",
  (e) => {
    const t = e.target;
    if (t.tagName === "IMG" && !t.dataset.f) {
      t.dataset.f = 1;
      t.src = FALLBACK;
    }
  },
  true,
);

/* ===== Data (sesuai data sekolah; jangan ubah ejaan/gelar) ===== */
const KEPSEK = { nama: "Siti Maesaroh, S.Pd", img: "img/MAESAROH.jpeg" };
const TU = [{ nama: "Tri Wahyuni", img: "img/tri.jpeg" }];
const GURU = [
  { nama: "Ahmad Badrudin, S.Pd.I., M.Pd", img: "img/badrudin.jpeg" },
  { nama: "Muh. Musyafa, M.Pd", img: "img/syafa.jpeg" },
  { nama: "Dewi Afriani, S.Pd", img: "img/afriani.png" },
  { nama: "Neli Mahmudah, S.Pd", img: "img/Neli.jpeg" },
  { nama: "Surati", img: "img/surati.jpeg" },
  { nama: "Indah Fitriyah", img: "img/indah.jpeg" },
  { nama: "Malin Munajah", img: "img/malin.jpeg" },
  { nama: "Kurniawati, S.Pd", img: "img/kurnia.jpeg" },
  { nama: "Yogi Nur Azizah, A.Md.Kom", img: "img/AZIZAH.png" },
];
/* Foto placeholder (masih dipakai galeri): ganti dengan foto asli */
const foto = (seed, w = 400, h = 400) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

/* ===== Navbar & footer (sama di semua halaman) ===== */
const MENU = [
  ["index.html", "Beranda", "beranda"],
  ["profil.html", "Profil", "profil"],
  ["galeri.html", "Galeri", "galeri"],
  ["kontak.html", "Kontak", "kontak"],
];
const halaman = document.body.dataset.page;
document.getElementById("site-header").innerHTML = `
<header class="fixed top-0 inset-x-0 z-50 glass-light shadow-sm">
 <nav class="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between" aria-label="Navigasi utama">
  <a href="index.html" class="font-extrabold text-brand-800 text-lg flex items-center gap-2"><span class="text-2xl" aria-hidden="true"><img src="img/logo.png" alt="Logo MTs Jalaluddin" class="w-10 h-10"></span> MTs Jalaluddin Kumejing</a>
  <ul class="hidden md:flex gap-1">${MENU.map((m) => `<li><a href="${m[0]}" ${halaman === m[2] ? 'aria-current="page"' : ""} class="px-4 py-2 rounded-full font-semibold transition ${halaman === m[2] ? "bg-brand-700 text-white" : "text-brand-900 hover:bg-brand-100"}">${m[1]}</a></li>`).join("")}</ul>
  <button id="burger" class="md:hidden w-11 h-11 rounded-lg text-brand-800 text-xl" aria-label="Buka menu" aria-expanded="false"><i class="fa-solid fa-bars"></i></button>
 </nav>
 <ul id="menu-m" class="hidden md:hidden px-4 pb-4 space-y-1">${MENU.map((m) => `<li><a href="${m[0]}" ${halaman === m[2] ? 'aria-current="page"' : ""} class="block px-4 py-3 rounded-xl font-semibold ${halaman === m[2] ? "bg-brand-700 text-white" : "text-brand-900 bg-brand-50"}">${m[1]}</a></li>`).join("")}</ul>
</header>`;
document.getElementById("site-footer").innerHTML = `
<footer class="relative bg-brand-950 text-brand-100 pola overflow-hidden">
 <div class="max-w-6xl mx-auto px-4 py-12 grid gap-8 md:grid-cols-3">
  <div><h2 class="text-xl font-extrabold text-gold-400">MTs Jalaluddin Kumejing</h2><p class="mt-2 text-sm text-brand-100/80">Madrasah Tsanawiyah swasta, NPSN 69928149. Mendidik generasi beriman, berilmu, dan berakhlak mulia.</p></div>
  <div><h2 class="font-bold text-white">Menu</h2><ul class="mt-2 space-y=1 text-sm">${MENU.map((m) => `<li><a class="hover:text-gold-400" href="${m[0]}">${m[1]}</a></li>`).join("")}</ul></div>
  <div><h2 class="font-bold text-white">Alamat</h2><p class="mt-2 text-sm">RT 09 RW 02, Desa Kumejing, Kec. Wadaslintang, Kab. Wonosobo, Jawa Tengah</p></div>
 </div>
 <p class="text-center text-xs py-4 border-t border-white/10">© <span id="thn"></span> MTs Jalaluddin Kumejing. Seluruh hak cipta dilindungi.</p>
</footer>`;
document.getElementById("thn").textContent = new Date().getFullYear();
const burger = document.getElementById("burger");
burger.addEventListener("click", () => {
  const m = document.getElementById("menu-m");
  const b = m.classList.toggle("hidden");
  burger.setAttribute("aria-expanded", String(!b));
});

/* ===== Struktur organisasi (profil.html) ===== */
const org = document.getElementById("org");
if (org) {
  const kartu = (
    orang,
    peran,
    besar,
  ) => `<article class="glass-light card-hover rounded-2xl p-4 text-center ${besar ? "w-64" : ""}">
    <img src="${orang.img}" alt="Foto ${orang.nama}" loading="lazy" class="${besar ? "w-28 h-28" : "w-20 h-20"} mx-auto rounded-full object-cover object-top ring-4 ring-gold-400">
    <h3 class="mt-3 font-bold text-brand-900 text-sm md:text-base">${orang.nama}</h3><p class="text-xs text-brand-700 font-semibold">${peran}</p></article>`;
  org.innerHTML = `<div class="flex justify-center reveal">${kartu(KEPSEK, "Kepala Sekolah", true)}</div><div class="garis-v"></div>
   <div class="flex justify-center gap-4 reveal">${TU.map((o) => kartu(o, "Tenaga Kependidikan (TU)", true)).join("")}</div><div class="garis-v"></div>
   <div class="org-grid grid grid-cols-2 md:grid-cols-3 gap-4 reveal">${GURU.map((o) => kartu(o, "Guru")).join("")}</div>`;
}

/* ===== Galeri: filter + lightbox (galeri.html) ===== */
const KAT = [
  "Kegiatan Belajar",
  "Ekstrakurikuler",
  "Keagamaan",
  "Acara Sekolah",
];
/* Ganti seed/URL pada foto() dengan foto asli, mis. img/galeri-1.jpg */
const FOTO = [
  // Kegiatan Belajar
  ["Kegiatan pembelajaran siswa", 0],
  ["Belajar di kelas", 0],
  ["Diskusi kelompok", 0],
  // Ekstrakurikuler
  ["Ekstrakurikuler Pramuka", 1],
  ["Ekstrakurikuler Silat Pagar Nusa", 1],
  // Keagamaan
  ["Shalat Dhuha", 2],
  ["Pembiasaan Membaca Al-Qur'an", 2],
  ["Pembiasaan Pembacaan Dziba' Al-Berzanji", 2],
  ["Ziarah", 2],
  // Acara Sekolah
  ["Upacara Bendera", 3],
  ["Upacara Memperingati Hari Kemerdekaan", 3],
  ["Upacara Memperingati Hari Sumpah Pemuda", 3],
  ["Upacara Memperingati Hari Guru", 3],
  ["CKG - Cek Kesehatan Gratis bersama Petugas Puskesmas Wadaslintang", 3],
  ["MATAMUDA (Masa Ta'aruf Murid Madrasah)", 3],
  ["Market Day", 3],
];
const grid = document.getElementById("galeri-grid");
if (grid) {
  grid.innerHTML = FOTO.map(
    (
      f,
      i,
    ) => `<figure class="g-item relative overflow-hidden rounded-2xl group cursor-pointer" data-kat="${f[1]}" tabindex="0" role="button" aria-label="Perbesar foto: ${f[0]}">
    <img src="${foto("galeri" + i, 600, i % 3 === 0 ? 800 : 500)}" alt="${f[0]}" loading="lazy" class="w-full object-cover group-hover:scale-105 transition duration-500">
    <span class="absolute top-3 left-3 bg-gold-400 text-brand-950 text-xs font-bold px-3 py-1 rounded-full">${KAT[f[1]]}</span>
    <figcaption class="absolute inset-x-0 bottom-0 p-4 pt-10 bg-gradient-to-t from-brand-950/90 text-white text-sm font-semibold">${f[0]}</figcaption></figure>`,
  ).join("");
  document.querySelectorAll("[data-filter]").forEach((b) =>
    b.addEventListener("click", () => {
      document.querySelectorAll("[data-filter]").forEach((x) => {
        x.classList.remove("bg-brand-700", "text-white");
        x.setAttribute("aria-pressed", "false");
      });
      b.classList.add("bg-brand-700", "text-white");
      b.setAttribute("aria-pressed", "true");
      const v = b.dataset.filter;
      grid.querySelectorAll(".g-item").forEach((g) => {
        const sembunyi = v !== "all" && g.dataset.kat !== v;
        g.classList.toggle("hide", sembunyi);
        if (!sembunyi) {
          g.style.opacity = 0;
          g.style.transform = "scale(.92)";
          requestAnimationFrame(() =>
            requestAnimationFrame(() => {
              g.style.opacity = 1;
              g.style.transform = "none";
            }),
          );
        }
      });
    }),
  );
  const lb = document.getElementById("lightbox"),
    lbImg = document.getElementById("lb-img"),
    lbCap = document.getElementById("lb-cap"),
    lbClose = document.getElementById("lb-close");
  let idx = 0,
    pemicu = null;
  const tampak = () => [...grid.querySelectorAll(".g-item:not(.hide)")];
  const buka = (i) => {
    const l = tampak();
    idx = (i + l.length) % l.length;
    const g = l[idx];
    lbImg.src = g.querySelector("img").src;
    lbImg.alt = g.querySelector("img").alt;
    lbCap.textContent = g.querySelector("figcaption").textContent;
    if (!lb.classList.contains("open")) {
      pemicu = document.activeElement;
      lb.classList.add("open");
      lbClose.focus();
    }
  };
  const tutup = () => {
    if (!lb.classList.contains("open")) return;
    lb.classList.remove("open");
    if (pemicu && typeof pemicu.focus === "function") pemicu.focus();
    pemicu = null;
  };
  grid.addEventListener("click", (e) => {
    const g = e.target.closest(".g-item");
    if (g) buka(tampak().indexOf(g));
  });
  grid.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const g = e.target.closest(".g-item");
      if (g) {
        e.preventDefault();
        buka(tampak().indexOf(g));
      }
    }
  });
  lbClose.onclick = tutup;
  document.getElementById("lb-next").onclick = () => buka(idx + 1);
  document.getElementById("lb-prev").onclick = () => buka(idx - 1);
  lb.addEventListener("click", (e) => {
    if (e.target === lb) tutup();
  });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") tutup();
    if (e.key === "ArrowRight") buka(idx + 1);
    if (e.key === "ArrowLeft") buka(idx - 1);
  });
}

/* ===== Form kontak -> WhatsApp ===== */
const form = document.getElementById("form-kontak");
if (form)
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = (id) => form.elements[id].value.trim();
    let ok = true;
    ["nama", "subjek", "pesan"].forEach((id) => {
      const kosong = !v(id);
      form.elements[id].setAttribute("aria-invalid", kosong);
      document.getElementById("err-" + id).classList.toggle("hidden", !kosong);
      if (kosong) ok = false;
    });
    if (!ok) return;
    const teks = `Assalamu'alaikum, saya ingin menghubungi MTs Jalaluddin Kumejing.\n\n*Nama:* ${v("nama")}\n*Asal/Instansi:* ${v("asal") || "-"}\n*No. HP:* ${v("hp") || "-"}\n*Subjek:* ${v("subjek")}\n\n*Pesan:*\n${v("pesan")}`;
    window.open(
      `https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(teks)}`,
      "_blank",
      "noopener",
    );
  });

/* ===== Counter angka animasi ===== */
const co = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      co.unobserve(e.target);
      const n = +e.target.dataset.count,
        t0 = performance.now();
      const f = (t) => {
        const p = Math.min((t - t0) / 1200, 1);
        e.target.textContent = Math.round(n * p);
        if (p < 1) requestAnimationFrame(f);
      };
      requestAnimationFrame(f);
    }),
  { threshold: 0.5 },
);
document.querySelectorAll("[data-count]").forEach((el) => co.observe(el));

/* ===== Scroll reveal (dijalankan terakhir agar elemen hasil render ikut teramati) ===== */
const io = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("show");
        io.unobserve(e.target);
      }
    }),
  { threshold: 0.12 },
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
