## Absensi
- nama : Errizal ade ragil khariurnayif
- nim ; 2024 12 010
- jurusan : Teknik Informatika

## Penjelasan Tugas Project Modul 4 Javascript
Tugas project ini adalah sebuah wesbite atau aplikasi e - commerce yang dibuat dengan menggunakan bahasa pemograman HTML, CSS dan Javascript dengan tampilan yang sederhana dan bertemakan tentang toko yang menjual barang elektronik. 

## Penjelasan Code 

### Penjelasan HTML 

```HTML
<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Toko Elektronik Cepat</title>

<!-- Bootstrap 5 CSS -->
<link href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.3/css/bootstrap.min.css" rel="stylesheet">
<link href="https://cdnjs.cloudflare.com/ajax/libs/remixicon/4.3.0/fonts/remixicon.css" rel="stylesheet">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@600;700;800&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<link href="style.css" rel="stylesheet">
</head>
<body>
```
Bagian code ini merupakan struktur awal dari sebuah halaman HTML yang berfungsi untuk mengatur konfigurasi dasar website sebelum isi halaman ditampilkan. Kode <!DOCTYPE html> menentukan bahwa dokumen menggunakan standar HTML5, sedangkan <html lang="id"> menunjukkan bahwa bahasa utama halaman adalah Bahasa Indonesia. Tag <head> berisi berbagai informasi penting seperti pengaturan karakter UTF-8 agar semua simbol dan huruf dapat ditampilkan dengan benar, pengaturan viewport agar website responsif di berbagai ukuran layar, serta <title> yang menampilkan judul halaman pada tab browser. Selain itu, bagian ini juga menghubungkan website dengan framework Bootstrap 5 untuk mempermudah pembuatan tampilan yang responsif, Remix Icon untuk menampilkan berbagai ikon, Google Fonts untuk menggunakan font Poppins dan Inter agar tampilan lebih menarik, serta file style.css yang berisi aturan CSS khusus untuk mengatur desain dan tampilan website sesuai kebutuhan proyek.

```HTML
<!-- NAVBAR -->
<header class="site-navbar">
  <div class="container d-flex align-items-center justify-content-between flex-wrap py-3">
    <a href="#" class="brand d-flex align-items-center text-decoration-none">
      <i class="ri-store-2-fill brand-icon"></i>
      <span class="brand-text">Err <span class="brand-accent">Ltric</span></span>
    </a>

    <nav class="d-none d-lg-flex align-items-center nav-links">
      <a href="#produk">Kategori <i class="ri-arrow-down-s-line chev"></i></a>
      <a href="#promo">Promo</a>
      <a href="#produk">Produk Baru</a>
      <a href="#pengiriman">Pengiriman</a>
    </nav>

    <div class="d-flex align-items-center navbar-right">
      <div class="search-box d-none d-md-flex align-items-center">
        <input type="text" placeholder="Cari produk">
        <i class="ri-search-line search-icon"></i>
      </div>
      <span id="clock" class="clock-badge d-none d-md-inline-block"></span>
    </div>
  </div>
</header>
```
Bagian code ini berfungsi untuk membuat navbar (navigation bar) pada halaman website yang menjadi menu utama bagi pengguna. Navbar terdiri dari logo atau nama toko ErrLtric yang dilengkapi ikon toko dari Remix Icon, kemudian menu navigasi seperti Kategori, Promo, Produk Baru, dan Pengiriman yang mengarahkan pengguna ke bagian tertentu pada halaman menggunakan tautan (anchor). Di sisi kanan navbar terdapat kotak pencarian (search box) yang memungkinkan pengguna mencari produk serta jam dan tanggal digital yang ditampilkan melalui elemen <span id="clock"> dan akan diperbarui secara otomatis oleh JavaScript. Selain itu, navbar menggunakan berbagai kelas Bootstrap seperti container, d-flex, align-items-center, justify-content-between, dan flex-wrap agar seluruh komponennya tersusun rapi, sejajar, serta responsif sehingga tetap tampil baik pada berbagai ukuran layar, baik desktop maupun perangkat mobile.

```HTML
<!-- HERO -->
<section class="hero">
  <div class="container">
    <div class="row">
      <div class="col-lg-6">
        <p class="hero-eyebrow">Toko Gadget &amp; Aksesoris</p>
        <h1 class="hero-title">Belanja Elektronik,<br>Jadi Lebih Cepat.</h1>
        <p class="hero-subtitle">
          Dari headphone, smartwatch, sampai keyboard mekanik — semua kebutuhan
          gadgetmu ada di sini, dengan harga yang bikin dompet tetap tenang.
        </p>
        <a href="#produk" class="btn hero-btn">Lihat Produk</a>
      </div>
    </div>
  </div>
</section>
```
Bagian code ini berfungsi untuk membuat hero section, yaitu bagian utama yang pertama kali dilihat oleh pengguna setelah membuka website. Hero section digunakan untuk menarik perhatian pengunjung dengan menampilkan informasi singkat mengenai toko, seperti kategori usaha "Toko Gadget & Aksesoris", judul utama "Belanja Elektronik, Jadi Lebih Cepat.", serta deskripsi yang menjelaskan bahwa website menyediakan berbagai produk elektronik seperti headphone, smartwatch, dan keyboard mekanik dengan harga yang terjangkau. Selain itu, terdapat tombol "Lihat Produk" yang mengarahkan pengguna ke bagian daftar produk (#produk) sehingga memudahkan proses navigasi. Struktur hero section menggunakan komponen Bootstrap seperti container, row, dan col-lg-6 agar tata letak menjadi rapi, responsif, dan tetap nyaman ditampilkan pada berbagai ukuran layar.

```HTML
<div class="container pb-5" id="produk">
  <div class="row g-4">

    <!-- KOLOM KIRI: DISPLAY UTAMA -->
    <div class="col-lg-7">
      <div class="card shadow-sm">
        <div class="card-body">
          <h5 class="card-title mb-3">Detail Produk</h5>

          <!-- SLIDESHOW -->
          <div class="slideshow-wrapper mb-3">
            <img id="slideImage" src="" alt="Gambar produk">
            <button id="prevBtn" class="slide-btn" onclick="prevImage()">&#10094;</button>
            <button id="nextBtn" class="slide-btn" onclick="nextImage()">&#10095;</button>
            <span id="slideCounter" class="slide-counter"></span>
          </div>

          <h4 id="productName" class="mb-1"></h4>
          <p class="price-tag fs-4 mb-0" id="productPrice"></p>
        </div>
      </div>
    </div>

    <!-- KOLOM KANAN: DAFTAR PRODUK + FORM PEMESANAN -->
    <div class="col-lg-5">
      <div class="card shadow-sm">
        <div class="card-header bg-white">
          <h5 class="mb-0">Daftar Produk</h5>
        </div>
        <ul id="productList" class="list-group list-group-flush"></ul>
      </div>
```
Bagian code ini berfungsi untuk membuat bagian utama halaman produk yang terdiri dari dua kolom menggunakan sistem grid Bootstrap. Kolom sebelah kiri (col-lg-7) digunakan untuk menampilkan Detail Produk, yang berisi slideshow gambar produk, tombol navigasi Previous dan Next untuk berpindah gambar, indikator jumlah gambar yang sedang ditampilkan, serta informasi nama dan harga produk yang akan diperbarui secara dinamis menggunakan JavaScript sesuai produk yang dipilih. Sementara itu, kolom sebelah kanan (col-lg-5) menampilkan Daftar Produk dalam bentuk daftar (list-group) yang juga diisi secara dinamis oleh JavaScript sehingga pengguna dapat memilih produk yang ingin dilihat. Seluruh komponen dibungkus menggunakan elemen container, row, dan card dari Bootstrap agar tampilan lebih rapi, responsif, serta memiliki efek bayangan (shadow-sm) sehingga memberikan kesan antarmuka yang modern dan mudah digunakan.

```HTML
<!-- FORM PEMESANAN -->
      <div class="card shadow-sm mt-4">
        <div class="card-body">
          <h5 class="card-title mb-3">Form Pemesanan</h5>

          <div id="formAlert" class="alert alert-danger d-none" role="alert"></div>

          <div class="mb-3">
            <label for="namaPemesan" class="form-label">Nama Pemesan</label>
            <input type="text" class="form-control" id="namaPemesan" placeholder="Masukkan nama Anda">
          </div>

          <div class="mb-3">
            <label for="jumlahPesan" class="form-label">Jumlah Pesan</label>
            <input type="number" class="form-control" id="jumlahPesan" min="1" placeholder="Contoh: 1">
          </div>

          <div class="mb-3">
            <label for="kodePromo" class="form-label">Kode Promo (opsional)</label>
            <input type="text" class="form-control" id="kodePromo" placeholder="Contoh: DISKON10">
          </div>

          <button class="btn btn-primary w-100" onclick="prosesPesanan()">Pesan Sekarang</button>
        </div>
      </div>
```
Bagian code ini berfungsi untuk membuat Form Pemesanan yang digunakan sebagai media bagi pengguna untuk melakukan pemesanan produk yang dipilih. Form ini terdiri dari beberapa komponen, yaitu kolom Nama Pemesan untuk mengisi identitas pembeli, kolom Jumlah Pesan untuk menentukan jumlah produk yang akan dibeli, serta kolom Kode Promo yang bersifat opsional untuk memasukkan kode diskon. Selain itu, terdapat elemen formAlert yang digunakan untuk menampilkan pesan kesalahan apabila pengguna tidak mengisi data dengan benar atau jumlah pesanan tidak valid. Tombol "Pesan Sekarang" berfungsi untuk menjalankan fungsi JavaScript prosesPesanan(), yang akan melakukan validasi data, menghitung total harga beserta potongan promo jika ada, kemudian menghasilkan struk pemesanan. Seluruh form dibungkus menggunakan komponen card dan form-control dari Bootstrap sehingga tampilannya lebih rapi, responsif, dan mudah digunakan oleh pengguna.

```HTML
<!-- OUTPUT / STRUK -->
      <div id="receiptBox" class="p-3 mt-4 d-none">
        <h5 class="mb-3">🧾 Struk Pesanan</h5>
        <div id="receiptContent"></div>
      </div>
    </div>

  </div>
</div>
```
Bagian code ini berfungsi untuk menampilkan output atau struk pemesanan setelah pengguna berhasil melakukan proses pembelian. Elemen <div id="receiptBox"> merupakan wadah utama yang akan menampilkan informasi transaksi, seperti Order ID, nama pemesan, produk yang dipilih, jumlah pesanan, subtotal, kode promo, potongan harga, dan total akhir. Pada awalnya elemen ini memiliki kelas d-none sehingga tidak terlihat saat halaman pertama kali dibuka. Setelah tombol "Pesan Sekarang" ditekan dan data berhasil divalidasi oleh fungsi prosesPesanan() pada JavaScript, kelas d-none akan dihapus sehingga struk pemesanan muncul secara otomatis. Sementara itu, elemen <div id="receiptContent"></div> berfungsi sebagai tempat untuk menampilkan isi struk yang dihasilkan secara dinamis menggunakan JavaScript, sedangkan penutup tag </div> berfungsi mengakhiri struktur container dan row yang membungkus seluruh bagian utama halaman agar susunan layout tetap rapi dan sesuai dengan struktur Bootstrap.

```HTML
<!-- FOOTER -->
<footer class="site-footer">
  <div class="container py-5">
    <div class="row g-4">

      <div class="col-lg-4 col-md-6">
        <a href="#" class="brand d-flex align-items-center text-decoration-none mb-3">
          <i class="ri-store-2-fill brand-icon"></i>
          <span class="brand-text">Toko Elektronik <span class="brand-accent">Cepat</span></span>
        </a>
        <p class="footer-desc">
          Belanja gadget dan aksesoris elektronik jadi lebih cepat, mudah, dan terpercaya.
        </p>
        <div class="footer-social">
          <a href="#"><i class="ri-instagram-line"></i></a>
          <a href="#"><i class="ri-facebook-fill"></i></a>
          <a href="#"><i class="ri-tiktok-fill"></i></a>
          <a href="#"><i class="ri-whatsapp-line"></i></a>
        </div>
      </div>

      <div class="col-lg-2 col-md-6">
        <h6 class="footer-title">Belanja</h6>
        <ul class="footer-links">
          <li><a href="#produk">Semua Produk</a></li>
          <li><a href="#promo">Promo</a></li>
          <li><a href="#produk">Produk Baru</a></li>
        </ul>
      </div>

      <div class="col-lg-3 col-md-6">
        <h6 class="footer-title">Bantuan</h6>
        <ul class="footer-links">
          <li><a href="#pengiriman">Info Pengiriman</a></li>
          <li><a href="#">Cara Pemesanan</a></li>
          <li><a href="#">Kebijakan Pengembalian</a></li>
        </ul>
      </div>

      <div class="col-lg-3 col-md-6">
        <h6 class="footer-title">Kontak Kami</h6>
        <ul class="footer-contact">
          <li><i class="ri-map-pin-2-line"></i> Bontang, Kalimantan Timur</li>
          <li><i class="ri-mail-line"></i>ErrLtric@gmail.com</li>
          <li><i class="ri-phone-line"></i> +62 812-3456-7890</li>
        </ul>
      </div>

    </div>

    <hr class="footer-divider">

    <div class="d-flex flex-wrap justify-content-between align-items-center">
      <p class="footer-copy mb-0">&copy; 2026 ErrLtric Cepat. Semua hak dilindungi.</p>
    </div>
  </div>
</footer>

<!-- JavaScript Custom -->
<script src="script.js"></script>
</body>
</html>
```
Bagian kode tersebut berfungsi untuk membuat footer atau bagian penutup halaman website yang berisi informasi penting mengenai toko serta berbagai tautan yang membantu pengguna dalam melakukan navigasi. Footer dibagi menjadi empat kolom menggunakan sistem grid Bootstrap, yaitu kolom pertama yang menampilkan logo, nama toko, deskripsi singkat, dan ikon media sosial seperti Instagram, Facebook, TikTok, dan WhatsApp. Kolom kedua berisi menu Belanja yang menyediakan tautan menuju halaman produk dan promo, sedangkan kolom ketiga berisi menu Bantuan yang memuat informasi pengiriman, cara pemesanan, dan kebijakan pengembalian barang. Kolom keempat menampilkan informasi Kontak Kami, seperti alamat toko, email, dan nomor telepon yang dapat dihubungi oleh pelanggan. Setelah itu terdapat garis pemisah (<hr>) yang memisahkan isi footer dengan bagian hak cipta (copyright) yang menyatakan bahwa seluruh hak website dilindungi. Pada bagian paling akhir, file script.js dihubungkan ke halaman menggunakan tag [<script>] yang berfungsi menjalankan seluruh kode Javascript seperti menampilkan daftar produk, memperbarui jam digital, mengelola slideshow gambar, memproses pemesanan, serta menghasilkan struk transaksi secara dinamis. selanjutnya, tag [<body/>] dan [<html/>] digunakan untuk menutup struktur halaman HTML sebagai penanda bahwa seluruh isi dokumen telah selesai ditulis.

### Penjelasan CSS

```CSS
:root {
  --dark-teal: #0B3D3E;
  --mid-teal: #2E8B8B;
  --light-teal: #7CE0D3;
  --amber: #F2B84B;
  --amber-light: #F7CE7C;
  --sky-bg: #EAF6F8;
  --ink: #1C1C1C;
}

body {
  background-color: #f4f6f9;
  font-family: 'Inter', sans-serif;
  color: var(--ink);
}

h1, h2, h3, h4, h5, .brand-text, .hero-btn {
  font-family: 'Poppins', sans-serif;
}

#clock {
  font-family: 'Courier New', monospace;
  font-size: 0.85rem;
}
```
Bagian code ini berfungsi sebagai pengaturan dasar (global styling) yang menjadi fondasi tampilan website. Pada selector :root didefinisikan beberapa variabel CSS (CSS Custom Properties) yang menyimpan warna utama website, seperti warna hijau tua (--dark-teal), hijau sedang (--mid-teal), hijau muda (--light-teal), kuning keemasan (--amber), kuning muda (--amber-light), warna latar belakang (--sky-bg), dan warna teks utama (--ink). Penggunaan variabel ini memudahkan pengembang mengubah tema warna website hanya dengan mengedit satu nilai pada bagian :root. Selanjutnya, selector body digunakan untuk mengatur tampilan dasar halaman dengan memberikan warna latar belakang abu-abu muda (#f4f6f9), menetapkan font utama Inter sebagai jenis huruf isi website, serta menggunakan warna teks yang diambil dari variabel --ink. Kemudian, selector h1, h2, h3, h4, h5, .brand-text, .hero-btn mengubah jenis huruf pada seluruh judul, teks logo, dan tombol hero menjadi Poppins agar tampil lebih tegas dan menarik. Terakhir, selector #clock berfungsi mengatur tampilan jam digital pada navbar dengan menggunakan font Courier New berukuran 0.85rem sehingga memiliki karakter monospace yang lebih mudah dibaca dan berbeda dari elemen teks lainnya.

```CSS
/* ===== NAVBAR ===== */
.site-navbar {
  background: #ffffff;
  border-bottom: 1px solid #e7ebee;
}

.brand-icon {
  font-size: 1.6rem;
  margin-right: 0.5rem;
  color: var(--mid-teal);
}

.brand-text {
  font-weight: 700;
  font-size: 1.2rem;
  color: var(--dark-teal);
}

.brand-accent {
  color: var(--mid-teal);
}

.nav-links {
  gap: 1.75rem;
}

.nav-links a {
  color: var(--ink);
  text-decoration: none;
  font-weight: 500;
  font-size: 0.95rem;
}

.nav-links a:hover {
  color: var(--mid-teal);
}

.nav-links .chev {
  font-size: 0.7rem;
  font-style: normal;
}

.navbar-right {
  gap: 1rem;
}

.search-box {
  background: #f1f4f5;
  border-radius: 2rem;
  padding: 0.4rem 1rem;
  gap: 0.5rem;
}

.search-box input {
  border: none;
  background: transparent;
  outline: none;
  font-size: 0.9rem;
  width: 140px;
}

.search-icon,
.nav-links .chev {
  color: #6b7a7a;
  font-size: 1rem;
}

.clock-badge {
  background: var(--sky-bg);
  color: var(--dark-teal);
  padding: 0.35rem 0.9rem;
  border-radius: 2rem;
  font-weight: 600;
}
```
Bagian code ini berfungsi untuk mengatur tampilan navbar agar terlihat lebih rapi, modern, dan responsif. Selector .site-navbar memberikan latar belakang berwarna putih serta garis pembatas di bagian bawah sehingga navbar tampak terpisah dari isi halaman. Selector .brand-icon, .brand-text, dan .brand-accent digunakan untuk mengatur ukuran, warna, serta ketebalan tulisan logo ErrLtric, sehingga identitas toko menjadi lebih menonjol. Selanjutnya, .nav-links mengatur jarak antar menu navigasi, sedangkan .nav-links a mengatur warna, ukuran, ketebalan, dan menghilangkan garis bawah pada setiap tautan. Efek :hover pada menu navigasi akan mengubah warna teks menjadi hijau (--mid-teal) ketika kursor diarahkan ke menu tersebut sehingga memberikan umpan balik visual kepada pengguna. Selector .navbar-right mengatur jarak antara kotak pencarian dan jam digital, sedangkan .search-box beserta .search-box input mengatur tampilan kotak pencarian agar memiliki latar belakang abu-abu muda, sudut yang melengkung, serta kolom input yang bersih tanpa garis tepi. Selain itu, .search-icon dan .nav-links .chev mengatur warna serta ukuran ikon pencarian dan ikon panah pada menu kategori agar tampil seragam, sedangkan .clock-badge mengatur tampilan jam digital dengan latar belakang berwarna terang, teks hijau tua, sudut membulat, serta ketebalan font yang lebih tinggi sehingga mudah dibaca dan sesuai dengan tema warna website.

```CSS
/* ===== HERO ===== */
.hero {
  background-image: linear-gradient(90deg, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0.55) 42%, rgba(255,255,255,0.05) 65%), url('background.jpg');
  background-size: cover;
  background-position: center 30%;
  background-repeat: no-repeat;
  padding: 5rem 0;
  min-height: 480px;
  display: flex;
  align-items: center;
}

.hero-eyebrow {
  color: var(--mid-teal);
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  font-size: 0.85rem;
  margin-bottom: 0.75rem;
}

.hero-title {
  font-weight: 800;
  font-size: 2.75rem;
  line-height: 1.15;
  color: var(--dark-teal);
  margin-bottom: 1.1rem;
}

.hero-subtitle {
  font-size: 1.05rem;
  color: #445;
  max-width: 480px;
  margin-bottom: 1.75rem;
}

.hero-btn {
  display: inline-block;
  background: var(--dark-teal);
  color: #fff;
  font-weight: 600;
  padding: 0.75rem 1.9rem;
  border-radius: 2rem;
  text-decoration: none;
  transition: background-color 0.15s ease-in-out, transform 0.15s ease-in-out;
}

.hero-btn:hover {
  background: var(--mid-teal);
  color: #fff;
  transform: translateY(-2px);
}

@media (max-width: 991.98px) {
  .hero-title {
    font-size: 2.1rem;
  }
  .hero {
    text-align: center;
    padding: 2.5rem 0 2rem;
    min-height: 420px;
    background-image: linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.7) 45%, rgba(255,255,255,0.15) 70%), url('background.jpg');
    background-position: center 20%;
  }
  .hero-subtitle {
    margin-left: auto;
    margin-right: auto;
  }
}
```
Bagian code ini berfungsi untuk mengatur tampilan Hero Section, yaitu bagian utama yang pertama kali dilihat oleh pengunjung saat membuka website. Selector .hero digunakan untuk memberikan gambar latar belakang (background.jpg) yang dipadukan dengan efek gradasi putih (linear-gradient) sehingga teks tetap mudah dibaca meskipun berada di atas gambar. Selain itu, bagian ini juga mengatur ukuran gambar agar memenuhi area (background-size: cover), posisi gambar, tinggi minimum (min-height: 480px), jarak dalam (padding), serta menggunakan display: flex dan align-items: center agar seluruh isi hero berada di posisi tengah secara vertikal. Selector .hero-eyebrow mengatur tampilan teks kategori dengan warna hijau, huruf kapital, dan jarak antar huruf yang lebih renggang sehingga terlihat sebagai subjudul. Selector .hero-title mengatur judul utama agar memiliki ukuran yang besar, ketebalan tinggi, serta warna hijau tua sehingga menjadi fokus utama halaman, sedangkan .hero-subtitle mengatur ukuran, warna, dan lebar maksimum teks deskripsi agar lebih nyaman dibaca. Selanjutnya, .hero-btn mengatur tampilan tombol "Lihat Produk" dengan warna hijau tua, teks putih, sudut membulat, serta efek transisi sehingga ketika kursor diarahkan ke tombol (:hover), warna tombol berubah menjadi hijau yang lebih terang dan sedikit terangkat ke atas menggunakan efek transform, memberikan pengalaman interaktif kepada pengguna. Terakhir, bagian @media (max-width: 991.98px) berfungsi membuat Hero Section menjadi responsif, yaitu dengan memperkecil ukuran judul, mengubah posisi teks menjadi rata tengah, menyesuaikan ukuran dan posisi gambar latar belakang, serta memusatkan teks deskripsi sehingga tampilan website tetap rapi dan nyaman digunakan pada perangkat tablet maupun smartphone.

```CSS
/* ===== SLIDESHOW ===== */
.slideshow-wrapper {
  position: relative;
  background: #000;
  border-radius: 0.5rem;
  overflow: hidden;
  aspect-ratio: 4 / 3;
  display: flex;
  align-items: center;
  justify-content: center;
}

.slideshow-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.slide-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: rgba(0, 0, 0, 0.5);
  color: #fff;
  padding: 0.5rem 0.9rem;
  border-radius: 50%;
  font-size: 1.1rem;
  cursor: pointer;
}

.slide-btn:hover {
  background: rgba(0, 0, 0, 0.75);
}

#prevBtn {
  left: 10px;
}

#nextBtn {
  right: 10px;
}

.slide-counter {
  position: absolute;
  bottom: 10px;
  right: 10px;
  background: rgba(0, 0, 0, 0.55);
  color: #fff;
  padding: 2px 10px;
  border-radius: 1rem;
  font-size: 0.8rem;
}
```
Bagian code ini berfungsi untuk mengatur tampilan slideshow produk yang digunakan pada bagian Detail Produk sehingga pengguna dapat melihat beberapa gambar dari setiap produk dengan tampilan yang menarik dan interaktif. Selector .slideshow-wrapper berfungsi sebagai wadah utama slideshow dengan posisi relatif agar elemen lain seperti tombol navigasi dan indikator gambar dapat ditempatkan secara absolut di dalamnya. Selain itu, wadah ini memiliki latar belakang hitam, sudut yang membulat (border-radius), gambar yang tidak keluar dari batas wadah (overflow: hidden), rasio tampilan 4:3 (aspect-ratio), serta menggunakan display: flex agar gambar berada tepat di tengah. Selector .slideshow-wrapper img mengatur agar gambar memenuhi seluruh area slideshow dengan lebar dan tinggi 100%, sedangkan object-fit: cover memastikan gambar tetap proporsional tanpa merusak tampilannya. Selanjutnya, selector .slide-btn digunakan untuk mengatur tombol Previous dan Next dengan posisi di tengah secara vertikal, latar belakang hitam transparan, teks berwarna putih, bentuk lingkaran, serta kursor berubah menjadi pointer ketika diarahkan ke tombol. Efek :hover memberikan perubahan warna latar menjadi lebih gelap sehingga pengguna mengetahui bahwa tombol dapat diklik. Selector #prevBtn dan #nextBtn mengatur posisi masing-masing tombol di sisi kiri dan kanan slideshow, sedangkan .slide-counter berfungsi menampilkan indikator jumlah gambar yang sedang ditampilkan, misalnya 1/3 atau 2/3, dengan latar belakang transparan berwarna hitam, teks putih, sudut membulat, dan posisi di bagian kanan bawah slideshow sehingga memudahkan pengguna mengetahui urutan gambar yang sedang dilihat.

```CSS
/* ===== DAFTAR PRODUK ===== */
.product-list-item {
  cursor: pointer;
  transition: background-color 0.15s ease-in-out;
}

.product-list-item:hover {
  background-color: #eef3ff;
}

.product-list-item.active-product {
  background-color: #0d6efd !important;
  color: #fff;
}

.product-list-item.active-product small {
  color: #e8f0ff !important;
}
```
Bagian code ini berfungsi untuk mengatur tampilan daftar produk agar lebih interaktif dan memudahkan pengguna dalam memilih produk yang ingin dilihat. Selector .product-list-item memberikan efek perubahan kursor menjadi pointer ketika diarahkan ke item produk sebagai tanda bahwa elemen tersebut dapat diklik, serta menambahkan efek transisi (transition) agar perubahan warna latar belakang berlangsung secara halus. Selector .product-list-item:hover memberikan efek perubahan warna latar belakang menjadi biru muda ketika kursor berada di atas suatu produk sehingga pengguna dapat mengetahui item yang sedang dipilih. Selanjutnya, selector .product-list-item.active-product digunakan untuk menandai produk yang sedang aktif atau dipilih dengan memberikan warna latar belakang biru (#0d6efd) dan warna teks putih agar lebih mudah dibedakan dari produk lainnya. Sementara itu, selector .product-list-item.active-product small mengubah warna teks pada informasi tambahan, seperti harga atau deskripsi singkat produk, menjadi biru muda (#e8f0ff) sehingga tetap mudah dibaca dan terlihat serasi dengan warna latar belakang produk yang sedang aktif.

```CSS
/* ===== STRUK / OUTPUT ===== */
#receiptBox {
  background: #fff;
  border: 1px dashed #6c757d;
  border-radius: 0.5rem;
}

.price-tag {
  color: #198754;
  font-weight: 700;
}
```
Bagian code ini berfungsi untuk mengatur tampilan struk pemesanan (output) dan harga produk agar lebih menarik serta mudah dibaca oleh pengguna. Selector #receiptBox digunakan untuk mengatur wadah yang menampilkan hasil transaksi setelah proses pemesanan berhasil dilakukan. Wadah ini memiliki latar belakang berwarna putih (background: #fff), garis tepi putus-putus (border: 1px dashed #6c757d) yang memberikan kesan seperti struk belanja, serta sudut yang membulat (border-radius: 0.5rem) sehingga tampil lebih modern dan rapi. Sementara itu, selector .price-tag berfungsi mengatur tampilan harga produk dengan memberikan warna hijau (#198754) sebagai simbol harga atau informasi positif, serta ketebalan huruf (font-weight: 700) agar harga terlihat lebih mencolok dan menjadi fokus perhatian pengguna ketika melihat detail produk maupun hasil transaksi.

```CSS
/* ===== FOOTER ===== */
.site-footer {
  background: var(--dark-teal);
  color: #d8e6e6;
  margin-top: 3rem;
}

.site-footer .brand-text {
  color: #fff;
  font-weight: 700;
  font-size: 1.15rem;
}

.site-footer .brand-accent {
  color: var(--amber);
}

.site-footer .brand-icon {
  color: var(--amber);
  font-size: 1.5rem;
  margin-right: 0.5rem;
}

.footer-desc {
  font-size: 0.9rem;
  color: #b7cccc;
  max-width: 320px;
}

.footer-social {
  display: flex;
  gap: 0.75rem;
}

.footer-social a {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(255,255,255,0.08);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  transition: background-color 0.15s ease-in-out;
}

.footer-social a:hover {
  background: var(--amber);
  color: var(--dark-teal);
}

.footer-title {
  color: #fff;
  font-weight: 600;
  margin-bottom: 1rem;
  font-size: 0.95rem;
}

.footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-links li {
  margin-bottom: 0.6rem;
}

.footer-links a {
  color: #b7cccc;
  text-decoration: none;
  font-size: 0.9rem;
}

.footer-links a:hover {
  color: var(--amber);
}

.footer-contact {
  list-style: none;
  padding: 0;
  margin: 0;
  font-size: 0.9rem;
}

.footer-contact li {
  margin-bottom: 0.7rem;
  color: #b7cccc;
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
}

.footer-contact i {
  color: var(--amber);
  margin-top: 0.15rem;
}

.footer-divider {
  border-color: rgba(255,255,255,0.15);
  margin: 2rem 0 1.5rem;
}

.footer-copy {
  font-size: 0.82rem;
  color: #8fa8a8;
}
```
Bagian code ini berfungsi untuk mengatur tampilan footer agar terlihat rapi, modern, dan sesuai dengan tema warna website. Selector .site-footer memberikan latar belakang hijau tua (--dark-teal), warna teks yang lebih terang, serta jarak dari konten di atasnya (margin-top) sehingga footer tampak terpisah dengan jelas. Selector .site-footer .brand-text, .brand-accent, dan .brand-icon digunakan untuk mengatur tampilan logo toko, seperti warna teks putih, aksen kuning keemasan, ukuran ikon, dan ketebalan tulisan agar identitas toko lebih menonjol. Selanjutnya, .footer-desc mengatur ukuran dan warna teks deskripsi toko, sedangkan .footer-social dan .footer-social a mengatur tata letak ikon media sosial dengan menggunakan display: flex, memberikan jarak antar ikon, bentuk lingkaran, serta efek latar belakang transparan. Efek :hover pada ikon media sosial akan mengubah warna latar menjadi kuning keemasan dan warna ikon menjadi hijau tua sehingga memberikan umpan balik visual ketika pengguna mengarahkan kursor. Selain itu, .footer-title mengatur tampilan judul setiap bagian footer, sedangkan .footer-links, .footer-links li, dan .footer-links a menghilangkan tampilan daftar bawaan, mengatur jarak antar menu, ukuran huruf, serta memberikan efek perubahan warna saat tautan disentuh kursor. Selector .footer-contact beserta .footer-contact li mengatur tampilan informasi kontak agar tersusun rapi menggunakan Flexbox, sementara .footer-contact i memberikan warna kuning pada ikon alamat, email, dan telepon agar lebih mudah dikenali. Terakhir, .footer-divider mengatur tampilan garis pemisah dengan warna transparan, sedangkan .footer-copy mengatur ukuran dan warna teks hak cipta sehingga informasi copyright pada bagian paling bawah footer tetap terlihat jelas namun tidak terlalu mencolok.

### Penjelasan Javascript

```Javascript
const produkList = [
  {
    nama: "Macbook M1",
    harga: 27000000,
    gambar: [
      "product/macbook1.jpg",
      "product/macbook2.jpg",
      "product/macbook3.jpg"
    ]
  },
  {
    nama: "Samsung TV",
    harga: 10000000,
    gambar: [
      "product/samsung1.jpg",
      "product/samsung2.jpg",
      "product/samsung3.jpg"
    ]
  },
  {
    nama: "Iphone 11",
    harga: 8000000,
    gambar: [
      "product/iphone1.jpg",
      "product/iphone2.jpg",
      "product/iphone3.jpg"
    ]
  },
  {
    nama: "imac",
    harga: 42500000,
    gambar: [
      "product/imac1.jpg",
      "product/imac2.jpg",
      "product/imac3.jpg"
    ]
  }
];

let activeProductIndex = 0; 
let activeImageIndex = 0;  
```
Bagian code ini berfungsi untuk menyimpan data produk yang akan ditampilkan pada website serta menentukan produk dan gambar yang sedang aktif ditampilkan kepada pengguna. Variabel produkList merupakan sebuah array yang berisi beberapa object, di mana setiap object merepresentasikan satu produk elektronik dengan tiga atribut utama, yaitu nama untuk menyimpan nama produk, harga untuk menyimpan harga produk dalam bentuk angka, dan gambar yang berupa array berisi beberapa file gambar sehingga setiap produk dapat memiliki lebih dari satu foto yang akan ditampilkan pada slideshow. Dengan menggunakan struktur array of object ini, data produk menjadi lebih terorganisir dan mudah dikelola, misalnya ketika ingin menambahkan, menghapus, atau mengubah informasi produk tanpa perlu mengubah bagian program lainnya. Selanjutnya, variabel activeProductIndex digunakan untuk menyimpan indeks produk yang sedang dipilih oleh pengguna, sedangkan activeImageIndex digunakan untuk menyimpan indeks gambar yang sedang ditampilkan pada slideshow dari produk tersebut. Kedua variabel ini diinisialisasi dengan nilai 0, sehingga ketika halaman pertama kali dibuka, website secara otomatis akan menampilkan produk pertama (Macbook M1) beserta gambar pertama dari produk tersebut sebagai tampilan awal.

```Javascript
function updateClock() {
  const now = new Date();
  const opsiTanggal = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  const tanggalStr = now.toLocaleDateString('id-ID', opsiTanggal);
  const jamStr = now.toLocaleTimeString('id-ID');
  document.getElementById('clock').innerText = tanggalStr + " | " + jamStr;
}
updateClock();
setInterval(updateClock, 1000);
```
Bagian code ini berfungsi untuk menampilkan dan memperbarui jam digital secara otomatis pada navbar website. Fungsi updateClock() diawali dengan membuat objek waktu saat ini menggunakan new Date(), kemudian membuat objek opsiTanggal yang menentukan format tanggal agar ditampilkan dalam bahasa Indonesia, meliputi nama hari, tanggal, bulan, dan tahun. Selanjutnya, metode toLocaleDateString('id-ID', opsiTanggal) digunakan untuk mengubah tanggal menjadi format Indonesia, sedangkan toLocaleTimeString('id-ID') mengubah waktu menjadi format jam, menit, dan detik. Hasil tanggal dan waktu tersebut kemudian digabungkan menggunakan tanda pemisah (|) dan ditampilkan pada elemen HTML yang memiliki id clock melalui document.getElementById('clock').innerText. Setelah fungsi selesai dibuat, updateClock(); dipanggil agar jam langsung muncul ketika halaman pertama kali dibuka, sedangkan setInterval(updateClock, 1000); berfungsi menjalankan kembali fungsi tersebut setiap 1.000 milidetik (1 detik) sehingga jam dan tanggal pada website selalu diperbarui secara real-time tanpa perlu me-refresh halaman.

```Javascript
function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString('id-ID');
}
```
agian code ini berfungsi untuk mengubah nilai angka menjadi format mata uang Rupiah agar lebih mudah dibaca oleh pengguna. Fungsi formatRupiah(angka) menerima satu parameter bernama angka, yaitu nilai harga atau total pembayaran yang akan diformat. Di dalam fungsi, metode toLocaleString('id-ID') digunakan untuk mengubah angka menjadi format penulisan sesuai standar Indonesia dengan menambahkan tanda pemisah ribuan berupa titik (.), misalnya angka 27000000 akan ditampilkan menjadi 27.000.000. Selanjutnya, string "Rp " ditambahkan di depan hasil format tersebut sehingga nilai akhirnya menjadi "Rp 27.000.000". Fungsi ini digunakan pada berbagai bagian website, seperti menampilkan harga produk pada daftar produk, detail produk, subtotal, potongan harga, dan total akhir pada struk pemesanan, sehingga seluruh informasi harga memiliki format yang konsisten, lebih rapi, dan mudah dipahami oleh pengguna.

```Javascript
function renderProductList() {
  const listEl = document.getElementById('productList');
  listEl.innerHTML = "";

  for (let i = 0; i < produkList.length; i++) {
    const produk = produkList[i];
    const li = document.createElement('li');
    li.className = 'list-group-item product-list-item d-flex justify-content-between align-items-center' +
                    (i === activeProductIndex ? ' active-product' : '');
    li.setAttribute('onclick', 'pilihProduk(' + i + ')');
    li.innerHTML = `
      <div>
        <div class="fw-semibold">${produk.nama}</div>
        <small>${formatRupiah(produk.harga)}</small>
      </div>
      <span class="badge bg-secondary rounded-pill">${produk.gambar.length} foto</span>
    `;
    listEl.appendChild(li);
  }
}
```
Bagian code ini berfungsi untuk menampilkan daftar produk secara otomatis pada halaman website berdasarkan data yang tersimpan di dalam array produkList. Fungsi renderProductList() diawali dengan mengambil elemen HTML yang memiliki id productList menggunakan document.getElementById(), kemudian mengosongkan seluruh isi daftar (listEl.innerHTML = "") agar tidak terjadi duplikasi data ketika daftar diperbarui. Selanjutnya, perulangan for digunakan untuk membaca setiap data produk di dalam array produkList. Pada setiap perulangan, dibuat elemen <li> baru menggunakan document.createElement('li') yang akan menjadi satu item pada daftar produk. Class Bootstrap dan CSS seperti list-group-item, product-list-item, serta active-product ditambahkan agar tampilan daftar menjadi rapi dan produk yang sedang dipilih memiliki warna yang berbeda sebagai penanda. Atribut onclick kemudian diberikan untuk memanggil fungsi pilihProduk(i) ketika suatu produk diklik, sehingga detail produk tersebut akan ditampilkan pada bagian utama halaman. Selanjutnya, isi elemen <li> diisi menggunakan innerHTML yang menampilkan nama produk, harga yang telah diformat ke dalam mata uang Rupiah melalui fungsi formatRupiah(), serta sebuah badge yang menunjukkan jumlah gambar yang dimiliki oleh produk tersebut. Terakhir, setiap elemen <li> yang telah dibuat ditambahkan ke dalam elemen productList menggunakan appendChild(), sehingga seluruh produk dapat ditampilkan secara dinamis tanpa perlu menuliskan kode HTML satu per satu.

```Javascript
function pilihProduk(index) {
  activeProductIndex = index;
  activeImageIndex = 0;
  renderMainDisplay();
  renderProductList();
}
```
Bagian code ini berfungsi untuk mengubah produk yang sedang dipilih oleh pengguna ketika salah satu produk pada daftar produk diklik. Fungsi pilihProduk(index) menerima sebuah parameter index yang menunjukkan posisi produk di dalam array produkList. Nilai tersebut kemudian disimpan ke dalam variabel activeProductIndex sehingga sistem mengetahui produk mana yang akan ditampilkan sebagai produk aktif. Selanjutnya, variabel activeImageIndex diatur kembali menjadi 0 agar slideshow selalu dimulai dari gambar pertama setiap kali pengguna memilih produk yang berbeda. Setelah itu, fungsi renderMainDisplay() dipanggil untuk memperbarui tampilan utama, seperti gambar, nama, harga, dan indikator slideshow sesuai produk yang dipilih. Terakhir, fungsi renderProductList() dijalankan kembali untuk memperbarui tampilan daftar produk, sehingga produk yang sedang dipilih akan diberi tanda atau warna khusus (active-product) sebagai indikator visual bagi pengguna. Dengan demikian, fungsi ini memastikan bahwa setiap kali pengguna memilih produk baru, seluruh informasi dan tampilan pada halaman akan diperbarui secara otomatis sesuai dengan produk yang dipilih.

```Javascript
function renderMainDisplay() {
  const produk = produkList[activeProductIndex];
  document.getElementById('slideImage').src = produk.gambar[activeImageIndex];
  document.getElementById('productName').innerText = produk.nama;
  document.getElementById('productPrice').innerText = formatRupiah(produk.harga);
  document.getElementById('slideCounter').innerText =
    (activeImageIndex + 1) + " / " + produk.gambar.length;
}
```
Bagian code ini berfungsi untuk menampilkan detail produk yang sedang dipilih pada area utama website. Fungsi renderMainDisplay() diawali dengan mengambil data produk yang aktif dari array produkList berdasarkan nilai activeProductIndex, kemudian menyimpannya ke dalam variabel produk. Selanjutnya, fungsi ini mengubah atribut src pada elemen gambar (slideImage) sehingga gambar yang ditampilkan sesuai dengan indeks gambar yang sedang aktif (activeImageIndex). Selain itu, nama produk ditampilkan pada elemen dengan id productName menggunakan innerText, sedangkan harga produk ditampilkan pada elemen productPrice setelah terlebih dahulu diformat menjadi mata uang Rupiah menggunakan fungsi formatRupiah(). Terakhir, fungsi ini memperbarui indikator slideshow pada elemen slideCounter dengan menampilkan urutan gambar yang sedang ditampilkan, misalnya 1 / 3 atau 2 / 3, sehingga pengguna dapat mengetahui posisi gambar yang sedang dilihat dari keseluruhan gambar yang dimiliki oleh produk tersebut. Dengan demikian, setiap kali pengguna memilih produk atau berpindah gambar, fungsi ini akan memperbarui seluruh informasi produk secara otomatis sehingga tampilan website selalu sesuai dengan data yang dipilih.

```Javascript
function nextImage() {
  const produk = produkList[activeProductIndex];
  activeImageIndex = (activeImageIndex + 1) % produk.gambar.length;
  renderMainDisplay();
}
```
Bagian code ini berfungsi untuk menampilkan gambar berikutnya pada slideshow produk ketika pengguna menekan tombol Next (>). Fungsi nextImage() diawali dengan mengambil data produk yang sedang aktif dari array produkList berdasarkan nilai activeProductIndex, kemudian menyimpannya ke dalam variabel produk. Selanjutnya, nilai activeImageIndex ditambah satu untuk berpindah ke gambar berikutnya. Operasi modulo (% produk.gambar.length) digunakan agar indeks gambar kembali ke angka 0 ketika telah mencapai gambar terakhir, sehingga slideshow dapat berputar secara terus-menerus tanpa menghasilkan kesalahan indeks. Setelah indeks gambar diperbarui, fungsi renderMainDisplay() dipanggil untuk memperbarui tampilan utama, sehingga gambar, indikator nomor gambar, serta informasi produk yang ditampilkan pada halaman langsung berubah sesuai gambar berikutnya. Dengan demikian, fungsi ini memungkinkan pengguna berpindah ke foto selanjutnya dengan mudah dan menciptakan efek slideshow yang berjalan secara berulang (loop).

```javascript
function prevImage() {
  const produk = produkList[activeProductIndex];
  activeImageIndex = (activeImageIndex - 1 + produk.gambar.length) % produk.gambar.length;
  renderMainDisplay();
}
```
Bagian code ini berfungsi untuk menampilkan gambar sebelumnya pada slideshow produk ketika pengguna menekan tombol Previous (<). Fungsi prevImage() diawali dengan mengambil data produk yang sedang aktif dari array produkList berdasarkan nilai activeProductIndex, kemudian menyimpannya ke dalam variabel produk. Selanjutnya, nilai activeImageIndex dikurangi satu untuk berpindah ke gambar sebelumnya. Operasi (activeImageIndex - 1 + produk.gambar.length) % produk.gambar.length digunakan untuk memastikan indeks gambar tetap berada dalam batas yang valid. Jika pengguna berada pada gambar pertama, perhitungan tersebut akan secara otomatis mengarahkan slideshow ke gambar terakhir, sehingga perpindahan gambar dapat berlangsung secara berulang (loop) tanpa menimbulkan kesalahan indeks. Setelah indeks gambar diperbarui, fungsi renderMainDisplay() dipanggil untuk memperbarui tampilan utama, sehingga gambar, indikator nomor gambar, nama produk, dan harga tetap ditampilkan sesuai dengan produk yang sedang dipilih. Dengan demikian, fungsi ini memungkinkan pengguna melihat gambar sebelumnya dengan mudah serta memberikan pengalaman slideshow yang lebih interaktif dan berkesinambungan.

```Javascript
function generateOrderId() {
  const angkaAcak = Math.floor(10000 + Math.random() * 90000); 
  return "INV-" + angkaAcak;
}
```
Bagian code ini berfungsi untuk membuat nomor pesanan (Order ID) secara otomatis setiap kali pengguna melakukan pemesanan produk. Fungsi generateOrderId() diawali dengan membuat sebuah angka acak menggunakan Math.random(), yang menghasilkan nilai desimal antara 0 hingga kurang dari 1. Nilai tersebut kemudian dikalikan dengan 90000 dan ditambahkan 10000 sehingga menghasilkan angka acak lima digit dalam rentang 10000 hingga 99999. Selanjutnya, fungsi Math.floor() digunakan untuk membulatkan hasil tersebut ke bawah agar menjadi bilangan bulat. Setelah angka acak berhasil dibuat, fungsi menggabungkan awalan "INV-" dengan angka tersebut menggunakan operator +, sehingga menghasilkan nomor pesanan dengan format seperti INV-12345, INV-67890, atau INV-45218. Nomor pesanan ini kemudian dikembalikan (return) dan digunakan pada bagian struk pemesanan sebagai identitas transaksi, sehingga setiap pesanan memiliki kode unik yang memudahkan proses identifikasi dan pencatatan transaksi.

```Javascript
function prosesPesanan() {
  const namaPemesan = document.getElementById('namaPemesan').value.trim();
  const jumlahPesanRaw = document.getElementById('jumlahPesan').value;
  const jumlahPesan = parseInt(jumlahPesanRaw);
  const kodePromoRaw = document.getElementById('kodePromo').value;
  const alertBox = document.getElementById('formAlert');

  if (namaPemesan === "" || jumlahPesanRaw === "" || isNaN(jumlahPesan)) {
    alertBox.innerText = "Nama pemesan dan jumlah pesan tidak boleh kosong!";
    alertBox.classList.remove('d-none');
    return;
  }

  if (jumlahPesan <= 0) {
    alertBox.innerText = "Jumlah pesan harus lebih dari 0!";
    alertBox.classList.remove('d-none');
    return;
  }

  alertBox.classList.add('d-none');

  const produk = produkList[activeProductIndex];

  const subtotal = produk.harga * jumlahPesan;

  const kodePromo = kodePromoRaw.trim().toUpperCase(); 
  let potongan = 0;
  let keteranganPromo = "Tidak ada";

  if (kodePromo === "DISKON10") {
    potongan = subtotal * 0.10;
    keteranganPromo = "DISKON10 (potongan 10%)";
  } else if (kodePromo !== "") {
    keteranganPromo = "Kode tidak valid (tidak ada potongan)";
  }

  const totalAkhir = subtotal - potongan;

  const orderId = generateOrderId();

  const receiptBox = document.getElementById('receiptBox');
  const receiptContent = document.getElementById('receiptContent');

  receiptContent.innerHTML = `
    <table class="table table-sm mb-0">
      <tbody>
        <tr><th>Order ID</th><td>${orderId}</td></tr>
        <tr><th>Nama Pemesan</th><td>${namaPemesan}</td></tr>
        <tr><th>Produk</th><td>${produk.nama}</td></tr>
        <tr><th>Jumlah</th><td>${jumlahPesan}</td></tr>
        <tr><th>Subtotal</th><td>${formatRupiah(subtotal)}</td></tr>
        <tr><th>Kode Promo</th><td>${keteranganPromo}</td></tr>
        <tr><th>Potongan</th><td>- ${formatRupiah(potongan)}</td></tr>
        <tr class="table-success"><th>Total Akhir</th><td><strong>${formatRupiah(totalAkhir)}</strong></td></tr>
      </tbody>
    </table>
  `;

  receiptBox.classList.remove('d-none');
  receiptBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

renderMainDisplay();
renderProductList();
```
Bagian code ini merupakan fungsi utama untuk memproses pemesanan produk yang dilakukan oleh pengguna. Fungsi prosesPesanan() diawali dengan mengambil data yang diinput pada form, yaitu nama pemesan, jumlah pesanan, dan kode promo, kemudian menyimpan elemen formAlert sebagai tempat menampilkan pesan kesalahan apabila terjadi kesalahan input. Selanjutnya, fungsi melakukan validasi data dengan memastikan nama pemesan dan jumlah pesanan tidak kosong serta jumlah pesanan merupakan angka yang valid. Jika validasi gagal atau jumlah pesanan kurang dari atau sama dengan nol, sistem akan menampilkan pesan kesalahan dan menghentikan proses menggunakan return. Apabila data valid, pesan kesalahan akan disembunyikan dan sistem mengambil data produk yang sedang dipilih berdasarkan activeProductIndex, kemudian menghitung subtotal dengan mengalikan harga produk dengan jumlah pesanan. Setelah itu, kode promo diproses dengan mengubah seluruh huruf menjadi kapital menggunakan toUpperCase(). Apabila pengguna memasukkan kode DISKON10, sistem memberikan potongan sebesar 10% dari subtotal, sedangkan jika kode yang dimasukkan tidak sesuai maka sistem akan menampilkan keterangan bahwa kode promo tidak valid tanpa memberikan potongan harga. Selanjutnya, sistem menghitung total akhir dengan mengurangi subtotal menggunakan nilai potongan, kemudian membuat Order ID secara otomatis melalui fungsi generateOrderId(). Setelah seluruh perhitungan selesai, fungsi mengambil elemen receiptBox dan receiptContent, lalu mengisi receiptContent menggunakan innerHTML dengan sebuah tabel yang berisi informasi lengkap transaksi, meliputi Order ID, nama pemesan, nama produk, jumlah pembelian, subtotal, status kode promo, potongan harga, serta total pembayaran yang semuanya ditampilkan dalam format Rupiah menggunakan fungsi formatRupiah(). Terakhir, kelas d-none dihapus agar struk pemesanan muncul di halaman, kemudian scrollIntoView() digunakan untuk menggulir halaman secara otomatis menuju struk sehingga hasil transaksi langsung terlihat oleh pengguna. Di bagian paling akhir program, fungsi renderMainDisplay(); dan renderProductList(); dipanggil saat halaman pertama kali dimuat agar detail produk pertama beserta daftar seluruh produk langsung ditampilkan tanpa menunggu adanya interaksi dari pengguna.

## Kesimpulan 
Tugas project ini merupakan sebuah website aplikasi toko elektronik yang dibuat menggunakan teknologi HTML, CSS, dan JavaScript. HTML digunakan untuk membangun struktur dan tata letak halaman website, CSS digunakan untuk mempercantik tampilan antarmuka agar lebih menarik, responsif, dan mudah digunakan, sedangkan JavaScript digunakan untuk memberikan fungsi interaktif, seperti menampilkan daftar produk secara dinamis, mengelola slideshow gambar produk, menampilkan jam digital secara real-time, memproses pemesanan, melakukan validasi data pengguna, menghitung total pembayaran beserta potongan promo, serta menghasilkan struk transaksi secara otomatis. Selain itu, website ini juga menerapkan framework Bootstrap untuk mempermudah pembuatan tampilan yang responsif dan modern. Dengan menggabungkan ketiga teknologi tersebut, website mampu memberikan pengalaman pengguna yang lebih interaktif, mudah digunakan, serta memenuhi fungsi dasar sebuah aplikasi penjualan elektronik berbasis web.