const halaman = location.pathname.split('/').pop() || 'index.html';

// carousel
const slides = document.querySelectorAll('.slide');
if (slides.length) {
  const titik = document.querySelector('.titik');
  let i = 0, timer;
  slides.forEach((_, n) => { const s = document.createElement('span'); s.onclick = () => { tampil(n); mulai(); }; titik.appendChild(s); });
  function tampil(n) {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle('aktif', k === i));
    titik.querySelectorAll('span').forEach((t, k) => t.classList.toggle('aktif', k === i));
  }
  function mulai() { clearInterval(timer); timer = setInterval(() => tampil(i + 1), 5000); }
  document.querySelector('.kiri').onclick = () => { tampil(i - 1); mulai(); };
  document.querySelector('.kanan').onclick = () => { tampil(i + 1); mulai(); };
  tampil(0); mulai();
}

// 17 sdgs (kartu flip)
const kotak = document.getElementById('daftar-sdgs');
if (kotak) {
  const g = [
    ["Tanpa Kemiskinan","#e5243b","Mengakhiri kemiskinan dalam segala bentuk di mana pun."],
    ["Tanpa Kelaparan","#dda63a","Mengakhiri kelaparan, menjamin ketahanan pangan dan gizi yang baik, serta mendorong pertanian berkelanjutan."],
    ["Kehidupan Sehat dan Sejahtera","#4c9f38","Menjamin kehidupan yang sehat dan mendorong kesejahteraan bagi semua usia."],
    ["Pendidikan Berkualitas","#c5192d","Menjamin pendidikan yang inklusif dan berkualitas serta kesempatan belajar sepanjang hayat bagi semua."],
    ["Kesetaraan Gender","#ff3a21","Mencapai kesetaraan gender dan memberdayakan semua perempuan dan anak perempuan."],
    ["Air Bersih dan Sanitasi Layak","#26bde2","Menjamin ketersediaan dan pengelolaan air bersih serta sanitasi yang layak bagi semua."],
    ["Energi Bersih dan Terjangkau","#fcc30b","Menjamin akses energi yang terjangkau, andal, berkelanjutan, dan modern bagi semua."],
    ["Pekerjaan Layak dan Pertumbuhan Ekonomi","#a21942","Mendorong pertumbuhan ekonomi yang inklusif dan berkelanjutan serta pekerjaan yang layak bagi semua."],
    ["Industri, Inovasi dan Infrastruktur","#fd6925","Membangun infrastruktur yang tangguh, mendorong industri berkelanjutan, dan memperkuat inovasi."],
    ["Berkurangnya Kesenjangan","#dd1367","Mengurangi kesenjangan di dalam negara maupun antarnegara."],
    ["Kota dan Permukiman yang Berkelanjutan","#fd9d24","Menjadikan kota dan permukiman inklusif, aman, tangguh, dan berkelanjutan."],
    ["Konsumsi dan Produksi yang Bertanggung Jawab","#bf8b2e","Menjamin pola produksi dan konsumsi yang berkelanjutan agar sumber daya tidak terbuang."],
    ["Penanganan Perubahan Iklim","#3f7e44","Mengambil tindakan cepat dan mendesak untuk memerangi perubahan iklim dan dampaknya."],
    ["Ekosistem Lautan","#0a97d9","Melestarikan dan memanfaatkan laut, samudra, dan sumber daya kelautan secara berkelanjutan."],
    ["Ekosistem Daratan","#56c02b","Melindungi dan memulihkan ekosistem darat, mengelola hutan secara lestari, dan menjaga keanekaragaman hayati."],
    ["Perdamaian, Keadilan dan Kelembagaan yang Tangguh","#00689d","Mendorong masyarakat yang damai dan inklusif, akses keadilan bagi semua, serta lembaga yang efektif dan akuntabel."],
    ["Kemitraan untuk Mencapai Tujuan","#19486a","Memperkuat kerja sama global untuk mencapai pembangunan berkelanjutan."]
  ];
  kotak.innerHTML = g.map((x, n) => {
    const teks = n === 6 ? '#3b2a33' : '#fff';   // tulisan gelap di kotak kuning
    const tautan = n === 12 ? '<a class="lihat" href="sdgs.html">Lihat SDGs pilihanku →</a>' : '';
    return `<div class="goal ${n===12?'pilih':''}" tabindex="0">
      <div class="dalam">
        <div class="depan" style="background:${x[1]};color:${teks}"><b>${n+1}</b>${x[0]}<img src="images/sdg-${n+1}.png" alt="SDGs ${n+1}: ${x[0]}" onerror="this.remove()"></div>
        <div class="belakang" style="background:${x[1]};color:${teks}"><h4>SDGs ${n+1}</h4><p>${x[2]}</p>${tautan}</div>
      </div></div>`;
  }).join('');

  // di HP/tablet (tanpa mouse): sentuh untuk membalik
  if (window.matchMedia('(hover: none)').matches) {
    kotak.querySelectorAll('.goal').forEach(k => k.addEventListener('click', () => k.classList.toggle('balik')));
  }
}

// tab
document.querySelectorAll('.tabs').forEach(grup => {
  const tombol = grup.querySelectorAll('button');
  const panel = document.querySelectorAll('#' + grup.dataset.target + ' .panel');
  tombol.forEach((b, n) => b.onclick = () => {
    tombol.forEach((x, k) => x.classList.toggle('aktif', k === n));
    panel.forEach((p, k) => p.classList.toggle('aktif', k === n));
  });
  tombol[0].click();
});

// bunga
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const bungaTeks  = ['❀', '✿', 'ꕤ', '✿'];
  const bungaEmoji = ['🌸', '🌷', '🪷', '🌺'];
  const warna      = ['#7ade86', '#9ad784', '#64b2c8', '#cb9ae8'];
  const jumlah     = 30;

  const wadah = document.createElement('div');
  wadah.className = 'bunga-jatuh';
  document.body.appendChild(wadah);

  for (let i = 0; i < jumlah; i++) {
    const b = document.createElement('span');
    const pakaiEmoji = Math.random() < 0.5;
    const daftar = pakaiEmoji ? bungaEmoji : bungaTeks;
    b.textContent = daftar[Math.floor(Math.random() * daftar.length)];
    if (!pakaiEmoji) b.style.color = warna[Math.floor(Math.random() * warna.length)];
    b.style.left = Math.random() * 100 + 'vw';
    b.style.fontSize = (14 + Math.random() * 18) + 'px';
    b.style.animationDuration = (8 + Math.random() * 10) + 's';
    b.style.animationDelay = (-Math.random() * 15) + 's';
    b.style.opacity = 0.5 + Math.random() * 0.5;
    wadah.appendChild(b);
  }
})();

// cursor
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const kilau = ['✦', '✧', '❀'];
  const warna = ['#e86291', '#eeda79', '#8feded'];
  let terakhir = 0;
  document.addEventListener('mousemove', e => {
    const sekarang = Date.now();
    if (sekarang - terakhir < 60) return;
    terakhir = sekarang;
    const s = document.createElement('span');
    s.className = 'kilau';
    s.textContent = kilau[Math.floor(Math.random() * kilau.length)];
    s.style.left = e.clientX + 'px';
    s.style.top = e.clientY + 'px';
    s.style.color = warna[Math.floor(Math.random() * warna.length)];
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 900);
  });
})();

// fade
(function () {
  const items = document.querySelectorAll('.kartu, h2.judul, .goal, table');
  const pengamat = new IntersectionObserver((daftar) => {
    daftar.forEach(d => {
      if (d.isIntersecting) {
        d.target.classList.add('tampil');
        setTimeout(() => d.target.classList.remove('muncul', 'tampil'), 900);
        pengamat.unobserve(d.target);
      }
    });
  }, { threshold: 0.1 });
  items.forEach(el => { el.classList.add('muncul'); pengamat.observe(el); });
})();