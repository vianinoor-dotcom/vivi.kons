// KONFIGURASI EMAILJS
// Isi tiga nilai ini dari dashboard https://dashboard.emailjs.com/
// Public Key aman digunakan di browser. Jangan pernah memasukkan Private Key.
const EMAIL = "vianinoor@gmail.com";
const EMAILJS_CONFIG = {
  publicKey: "2aNDKCPTHHWIQetJD",
  serviceId: "service_314bm5r",
  templateId: "template_iegh9n8",
};

// Jam yang ditawarkan di formulir.
const JAM = ["08.00", "09.00", "10.00", "11.00", "13.00", "14.00", "15.00"];
const JUMLAH_HARI = 10;

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const tanggal = (d, opsi) => new Intl.DateTimeFormat("id-ID", opsi).format(d);
const tanggalPanjang = (d) => tanggal(d, { weekday: "long", day: "numeric", month: "long", year: "numeric" });

async function salin(teks, sumber) {
  try {
    await navigator.clipboard.writeText(teks);
    return true;
  } catch {
    if (!sumber) return false;
    sumber.focus();
    sumber.select();
    return document.execCommand("copy");
  }
}

const menu = $(".menu");
const nav = $(".nav");
function setMenu(buka) {
  nav.classList.toggle("open", buka);
  menu.setAttribute("aria-expanded", String(buka));
  menu.textContent = buka ? "Tutup" : "Menu";
}
if (menu && nav) {
  menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) {
      setMenu(false);
      menu.focus();
    }
  });
  // Menu tertutup lagi setelah memilih tautan (berguna untuk tautan # pada halaman yang sama).
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) setMenu(false);
  });
}

if (document.documentElement.classList.contains("gerak") && $(".hero")) {
  const kelompok = [".profile h2, .profile .body p", ".facts div", ".voices h2, .voices > .soft", ".voice-list a", ".seats-head > *", ".seat-row a", ".trust > *"];
  const semua = kelompok.flatMap((sel) => {
    const els = $$(sel);
    els.forEach((el, i) => el.style.setProperty("--i", i));
    return els;
  });
  let belum = semua;
  const tampil = (el) => el.classList.add("tampil");
  // Dihitung saat gulir, bukan IntersectionObserver, supaya bagian yang terlompati ikut tampil.
  const tampilkan = () => {
    const siap = belum.filter((el) => el.getBoundingClientRect().top < innerHeight * 0.86);
    siap.forEach(tampil);
    belum = belum.filter((el) => !siap.includes(el));
  };
  // Fokus Tab bisa berhenti di tepi bawah layar sebelum batas tampil.
  document.addEventListener("focusin", (e) => {
    const el = e.target.closest(kelompok.join(","));
    if (el) tampil(el);
  });

  const pita = $(".belief");
  const kalimat = $("p", pita);
  const kata = kalimat.textContent.trim().split(/\s+/).map((w) => {
    const s = document.createElement("span");
    s.className = "kata";
    s.textContent = w;
    return s;
  });
  kalimat.replaceChildren(...kata.flatMap((s, i) => (i ? [" ", s] : [s])));

  const cetak = $(".print");
  const jepit = (n) => Math.min(1, Math.max(0, n));
  let antre = false;
  const gulir = () => {
    antre = false;
    tampilkan();
    const r = pita.getBoundingClientRect();
    pita.style.setProperty("--p", jepit((innerHeight - r.top) / (innerHeight * 0.6)).toFixed(3));
    const baca = jepit((innerHeight * 0.85 - r.top) / (innerHeight * 0.35 + r.height * 0.5));
    kata.forEach((s, i) => s.classList.toggle("terang", i < Math.round(baca * kata.length)));
    cetak.style.setProperty("--geser", `${(jepit(scrollY / innerHeight) * 5).toFixed(2)}%`);
  };
  const minta = () => {
    if (!antre) requestAnimationFrame(gulir);
    antre = true;
  };
  addEventListener("scroll", minta, { passive: true });
  addEventListener("resize", minta);
  addEventListener("load", minta);
  minta();
}

const side = $(".side");
if (side) {
  const links = $$("a", side);
  const areas = links.map((a) => $(a.hash)).filter(Boolean);
  const tandai = () => {
    let aktif = 0;
    areas.forEach((el, i) => {
      if (el.getBoundingClientRect().top < innerHeight * 0.4) aktif = i;
    });
    // Bagian terakhir bisa terlalu pendek untuk mencapai batas di atas.
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) aktif = areas.length - 1;
    links.forEach((a, i) => (i === aktif ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
  };
  addEventListener("scroll", tandai, { passive: true });
  addEventListener("resize", tandai);
  tandai();
}

const pesan = $("#pesan-aku");
if (pesan) {
  const hasil = $("#hasil-pesan");
  const tombol = $("#salin-pesan");
  const status = $("#status-pesan");
  const susun = () => {
    const [rasa, saat, butuh] = ["rasa", "saat", "butuh"].map((n) => pesan.elements[n].value.trim().replace(/[.\s]+$/, ""));
    const lengkap = rasa && saat && butuh;
    hasil.textContent = lengkap
      ? `“Aku merasa ${rasa} ketika ${saat}. Aku berharap ${butuh}.”`
      : "Kalimatmu muncul di sini setelah ketiga kolom terisi.";
    hasil.classList.toggle("voice", Boolean(lengkap));
    tombol.disabled = !lengkap;
    status.textContent = "";
  };
  pesan.addEventListener("input", susun);
  pesan.addEventListener("submit", (e) => e.preventDefault());
  tombol.addEventListener("click", async () => {
    const teks = hasil.textContent.replace(/[“”]/g, "");
    status.textContent = (await salin(teks)) ? "Kalimat tersalin." : "Browser menolak menyalin. Blok kalimatnya, lalu salin manual.";
  });
  susun();
}

const ulang = $("#tanggal-belajar");
if (ulang) {
  const daftar = $("#jadwal-ulang");
  const kosong = $("#ulang-kosong");
  const JARAK = [[1, "Tutup buku, tulis semua yang kamu ingat."], [3, "Kerjakan soal tanpa melihat catatan."], [7, "Jelaskan materinya dengan kata-katamu sendiri."], [14, "Ulangi hanya bagian yang masih salah."]];
  const isi = () => {
    const mulai = ulang.value ? new Date(`${ulang.value}T00:00`) : null;
    kosong.hidden = Boolean(mulai);
    daftar.replaceChildren();
    if (!mulai) return;
    JARAK.forEach(([n, tugas]) => {
      const d = new Date(mulai);
      d.setDate(d.getDate() + n);
      const li = document.createElement("li");
      const b = document.createElement("b");
      b.textContent = tanggal(d, { weekday: "long", day: "numeric", month: "long" });
      const s = document.createElement("span");
      s.textContent = tugas;
      li.append(b, s);
      daftar.append(li);
    });
  };
  const h = new Date();
  ulang.value = `${h.getFullYear()}-${String(h.getMonth() + 1).padStart(2, "0")}-${String(h.getDate()).padStart(2, "0")}`;
  ulang.addEventListener("input", isi);
  isi();
}

const form = $("#form-daftar");
if (form) {
  const pilihan = (nama, nilai, ...isi) => {
    const label = document.createElement("label");
    const input = document.createElement("input");
    Object.assign(input, { type: "radio", name: nama, value: nilai });
    label.append(input, ...isi);
    return label;
  };

  const hari = $("#hari");
  const d = new Date();
  for (let n = 0; n < JUMLAH_HARI; ) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() === 0 || d.getDay() === 6) continue;
    const angka = document.createElement("strong");
    angka.textContent = d.getDate();
    hari.append(pilihan("tanggal", tanggalPanjang(d), tanggal(d, { weekday: "long" }), angka, tanggal(d, { month: "short" })));
    n++;
  }
  JAM.forEach((j) => $("#jam").append(pilihan("jam", `${j} WIB`, j)));

  const nilai = (n) => String(new FormData(form).get(n) ?? "").trim();
  const anggota = $("#anggota");
  // Setiap pemeriksa mengembalikan pesan galat, atau string kosong bila isian sudah benar.
  const ada = (n, pesan) => () => (nilai(n) ? "" : pesan);
  const WAJIB = {
    layanan: ada("layanan", "Pilih konseling individu atau konseling kelompok."),
    tanggal: ada("tanggal", "Pilih salah satu tanggal."),
    jam: ada("jam", "Pilih salah satu jam."),
    nama: ada("nama", "Tulis namamu supaya konselor tahu siapa yang mendaftar."),
    kelas: ada("kelas", "Tulis kelasmu, contohnya 8B."),
    wa: () => {
      const angka = nilai("wa").replace(/[\s.-]/g, "");
      if (!angka) return "Tulis nomor WhatsApp yang aktif.";
      return /^(\+?62|0)8\d{7,11}$/.test(angka) ? "" : "Nomor belum sesuai. Awali dengan 08 atau +628, lalu cek jumlah angkanya.";
    },
    bidang: ada("bidang", "Pilih bidang yang paling dekat. Kalau ragu, pilih Belum yakin."),
    cerita: () => (nilai("cerita").length >= 10 ? "" : "Tulis sedikitnya satu kalimat tentang hal yang ingin dibicarakan."),
    setuju: ada("setuju", "Centang persetujuan ini sebelum melanjutkan."),
  };
  const cek = (n) => {
    const galat = WAJIB[n]();
    $(`#galat-${n}`).textContent = galat;
    const el = $(`[name="${n}"]`, form);
    const sasaran = el.type === "radio" ? el.closest("[role=radiogroup]") : el;
    if (galat) sasaran.setAttribute("aria-invalid", "true");
    else sasaran.removeAttribute("aria-invalid");
    return !galat;
  };

  let pernahKirim = false;
  const ringkas = () => {
    $$(".pick input", form).forEach((i) => i.parentElement.classList.toggle("pilih", i.checked));
    anggota.hidden = nilai("layanan") !== "Konseling kelompok";
    $$("[data-r]").forEach((dd) => {
      const v = nilai(dd.dataset.r);
      dd.textContent = v || "Belum dipilih";
      dd.classList.toggle("none", !v);
    });
    $("#sisa").textContent = `${600 - form.elements.cerita.value.length} karakter tersisa.`;
  };
  form.addEventListener("input", (e) => {
    ringkas();
    if (pernahKirim && e.target.name in WAJIB) cek(e.target.name);
  });

  const kueri = new URLSearchParams(location.search);
  for (const n of ["layanan", "bidang"]) {
    const el = $$(`[name="${n}"]`, form).find((x) => x.value === kueri.get(n));
    if (el) el.checked = true;
  }
  ringkas();

  const selesai = $("#selesai");
  const isiTeks = $("#isi-pendaftaran");
  const statusSalin = $("#status-salin");
  const susunTeks = () => {
    const baris = [
      ["Bentuk layanan", nilai("layanan")],
      ["Tanggal usulan", nilai("tanggal")],
      ["Jam usulan", nilai("jam")],
      ["Nama", nilai("nama")],
      ["Kelas", nilai("kelas")],
      ["WhatsApp", nilai("wa")],
      ["Bidang", nilai("bidang")],
    ];
    if (nilai("layanan") === "Konseling kelompok") {
      baris.splice(1, 0, ["Jumlah anggota", nilai("jumlah")]);
      if (nilai("teman")) baris.splice(2, 0, ["Anggota lain", nilai("teman")]);
    }
    return `${baris.map(([a, b]) => `${a}: ${b}`).join("\n")}\n\nYang ingin dibicarakan:\n${nilai("cerita")}`;
  };

  const KIRIM_LABEL = "Kirim pendaftaran";
  const COOLDOWN_MS = 30000;
  let terakhirKirim = 0;
  let berhasil = false;
  const tombolKirim = $("button[type=submit]", form);
  const statusForm = $("#status-form");
  const linkEmail = $("#kirim-email");
  tombolKirim.textContent = KIRIM_LABEL;

  const tautanEmail = (judul, teks) =>
    `mailto:${EMAIL}?subject=${encodeURIComponent(judul)}&body=${encodeURIComponent(teks.replace(/\n/g, "\r\n"))}`;

  // Tampilkan panel hasil. ok=true: terkirim. ok=false: gagal, sediakan jalur cadangan lewat email.
  const tampilHasil = (ok, judul, teks, pesanHasil) => {
    berhasil = ok;
    $("#j-selesai").textContent = ok ? "Pendaftaran berhasil dikirim" : "Pendaftaran belum terkirim";
    $("#pesan-selesai").textContent = pesanHasil;
    linkEmail.hidden = ok;
    $("#salin-daftar").hidden = ok;
    if (!ok) linkEmail.href = tautanEmail(judul, teks);
    $("#ubah").textContent = ok ? "Buat pendaftaran baru" : "Ubah isian";
    $("#isian").hidden = true;
    selesai.hidden = false;
    $("h2", selesai).focus();
    selesai.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const denganBatas = (janji, ms) =>
    Promise.race([janji, new Promise((_, tolak) => setTimeout(() => tolak(new Error("Waktu habis")), ms))]);

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    pernahKirim = true;
    const salah = Object.keys(WAJIB).filter((n) => !cek(n));
    if (salah.length) {
      statusForm.textContent = `${salah.length} isian perlu dilengkapi. Periksa tulisan merah di atas.`;
      $(`[name="${salah[0]}"]`, form).focus();
      return;
    }
    // Kolom jebakan untuk bot: manusia tidak melihatnya, jadi tidak pernah mengisinya.
    if (form.elements.website && form.elements.website.value) return;
    if (Date.now() - terakhirKirim < COOLDOWN_MS) {
      statusForm.textContent = "Pendaftaran baru saja dikirim. Tunggu setengah menit sebelum mengirim lagi.";
      return;
    }

    const teks = susunTeks();
    const judul = `Pendaftaran ${nilai("layanan").toLowerCase()}: ${nilai("nama")}, ${nilai("kelas")}`;
    isiTeks.value = teks;
    statusSalin.textContent = "";

    const belumDiatur = Object.values(EMAILJS_CONFIG).some((v) => !v || v.startsWith("GANTI_DENGAN_"));
    if (belumDiatur || !window.emailjs) {
      // Tanpa EmailJS, formulir tetap berguna: siapkan email siap kirim.
      statusForm.textContent = "";
      tampilHasil(false, judul, teks, belumDiatur
        ? "Pengiriman otomatis belum aktif. Kirim lewat email dengan tombol di bawah."
        : "Layanan pengiriman otomatis tidak termuat (cek koneksi internet). Kirim lewat email dengan tombol di bawah, atau muat ulang halaman.");
      return;
    }

    tombolKirim.disabled = true;
    tombolKirim.textContent = "Mengirim pendaftaran…";
    statusForm.textContent = "Sedang mengirim pendaftaran. Mohon tunggu.";
    try {
      window.emailjs.init({ publicKey: EMAILJS_CONFIG.publicKey });
      await denganBatas(window.emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, {
        to_email: EMAIL,
        email_to: EMAIL,
        subject: judul,
        title: judul,
        from_name: nilai("nama"),
        name: nilai("nama"),
        nama: nilai("nama"),
        kelas: nilai("kelas"),
        layanan: nilai("layanan"),
        tanggal: nilai("tanggal"),
        jam: nilai("jam"),
        whatsapp: nilai("wa"),
        bidang: nilai("bidang"),
        jumlah_anggota: nilai("jumlah") || "-",
        anggota_lain: nilai("teman") || "-",
        cerita: nilai("cerita"),
        message: teks,
        reply_to: EMAIL,
      }), 20000);
      terakhirKirim = Date.now();
      statusForm.textContent = "";
      tampilHasil(true, judul, teks, `Terima kasih, ${nilai("nama")}. Pendaftaranmu sudah dikirim ke konselor. Jadwal masih menunggu konfirmasi lewat WhatsApp.`);
    } catch (err) {
      console.error("EmailJS send error:", err);
      statusForm.textContent = "";
      tampilHasil(false, judul, teks, "Pendaftaran belum berhasil dikirim otomatis. Isianmu aman di halaman ini: kirim lewat email dengan tombol di bawah, atau salin isinya.");
    } finally {
      tombolKirim.disabled = false;
      tombolKirim.textContent = KIRIM_LABEL;
    }
  });

  $("#salin-daftar").addEventListener("click", async () => {
    statusSalin.textContent = (await salin(isiTeks.value, isiTeks))
      ? `Tersalin. Tempel di email untuk ${EMAIL}.`
      : "Browser menolak menyalin. Blok teks di atas, lalu salin manual.";
  });
  $("#ubah").addEventListener("click", () => {
    selesai.hidden = true;
    $("#isian").hidden = false;
    if (berhasil) {
      form.reset();
      pernahKirim = false;
      $$("[aria-invalid]", form).forEach((el) => el.removeAttribute("aria-invalid"));
      $$(".error", form).forEach((el) => (el.textContent = ""));
      ringkas();
      $("[name=layanan]", form).focus();
    } else {
      ($("[name=layanan]:checked", form) || $("[name=layanan]", form)).focus();
    }
  });
}
