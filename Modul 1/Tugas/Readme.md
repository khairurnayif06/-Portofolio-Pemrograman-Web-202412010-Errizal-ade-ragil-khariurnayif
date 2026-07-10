## Penjelasan Tugas Project Website Formulir Pendaftaran Mahasiswa Baru
- Nama : errizal ade ragil khariurnayif
- Nim : 202412010
- Jurusan : Teknik Informatika 
- Mata Kuliah : Pemograman Web

## Penjelasan Awal 
Project ini adalah project website Formulir Pendaftaran Mahasiswa Baru menggunakan 3 bahasa pemograman yaitu HTML ( HyperText Markup Languages ), CSS ( Cascading Style Sheet) dan Javascript. yang dimana dari ketiga bahasa yang digunakan dalam project ini mempunyai peran dan fungsi nya masing - masing. HTML sebagai pondasi atau rangka untuk membuat websitenya, CSS untuk mendesain, meng kustomisasi serta menata layout warna dan lain sebagainya pada website, dan Javascript untuk membuat funtion - funtion yang ada di dalam website ini. di dalam project kali ini juga menggunakan beberapa source dari beberapa website untuk meng import icon dan style font yang lebih bervariatif. 

## Penjelasan Code Project 

# Penjelasan HTML ( Formulir_pendaftaran )
```HTML
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Formulir Pendaftaran Mahasiswa Baru</title>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link href="https://cdn.jsdelivr.net/npm/remixicon@4.9.0/fonts/remixicon.css" rel="stylesheet"/>
    <link rel="stylesheet" href="style.css">
    <script src="script.js" defer></script>
</head>
```
Bagian ini berfungsi untuk mendeklarasi kan bahwa file ini merupakan file ber type HTML dengan beberapa element source yang dimasukkan. yaitu source dari website :
- source dari website : https://fonts.google.com/
- source dari website : https://remixicon.com/
dan bagian ini juga berfungsi sebagai penghubung antara CSS dan Javascript juga.

```HTML
<body>

    <nav class="navbar">
        <div class="nav-container">
            <div class="nav-brand">
                <button class="btn-nav-back" title="Kembali Ke Halaman Sebelumnya">
                    <i class="ri-arrow-left-line"></i>
                </button>
                <span class="brand-text">Sekolah Tinggi Teknologi Bontang</span>
            </div>
            <ul class="nav-links">
                <li>
                    <a href="formulir_pendaftaran.html" id="navPendaftaran" class="active">
                        Pendaftaran
                    </a>
                </li>
                <li>
                    <a href="lihat_data.html" id="navLihatData">
                        Lihat Data
                    </a>
                </li>
            </ul>
        </div>
    </nav>
```
Bagian ini adalah bagian yang terdiri dari navigasi bar di bagian atas website. navigasi bar ini memiliki beberapa elemen penting:
- Tombol back untuk kembali ke halaman sebelumnya
- Judul Konten Website
- Menu dengan dua halaman utama yaitu "Pendaftaran" dan "Lihat Data"

```HTML
<div class="wrapper wrapper-form">
    <div class="header-container">
        <img class="logo-campus" 
             src="logo kampus.jpg" 
             alt="Logo Sekolah Tinggi Teknologi Bontang">
        <h1>Formulir Pendaftaran Mahasiswa Baru</h1>
        <p class="subtitle">Silakan isi formulir di bawah ini untuk bergabung dengan Sekolah Tinggi Teknologi Bontang</p>
    </div>
```
Bagian ini adalah bagian  yang berfungsi untuk menampilkan judul halaman, logo kampus, dan deskripsi singkat tentang formulir pendaftaran. Header ini juga membantu user dalam memahami halaman website.

```HTML
<form id="registrationForm">
    <fieldset>
        <legend>Data Pribadi Calon Mahasiswa</legend>
        
        <div class="form-group">
            <label for="namaLengkap">
                Nama Lengkap <span class="required-asterisk">*</span>
            </label>
            <input type="text" 
                   id="namaLengkap" 
                   name="nama_lengkap" 
                   placeholder="Masukkan nama lengkap Anda" 
                   required>
        </div>

        <div class="form-group">
            <label for="emailPendaftar">
                Email <span class="required-asterisk">*</span>
            </label>
            <input type="email" 
                   id="emailPendaftar" 
                   name="email" 
                   placeholder="HelloUSer@gmail.com" 
                   required>
        </div>

        <div class="form-group">
            <label>
                Jenis Kelamin <span class="required-asterisk">*</span>
            </label>
            <div class="options-row">
                <div class="option-item">
                    <input type="radio" 
                           id="genderPria" 
                           name="jenis_kelamin" 
                           value="Pria" 
                           required>
                    <label for="genderPria">Pria</label>
                </div>
                <div class="option-item">
                    <input type="radio" 
                           id="genderWanita" 
                           name="jenis_kelamin" 
                           value="Wanita" 
                           required>
                    <label for="genderWanita">Wanita</label>
                </div>
            </div>
        </div>
    </fieldset>
```
Bagian ini adalah bagian fieldset pertama yang berisikan form untuk input Data Pribadi Calon Mahasiswa. fieldset ini terdiri dari tiga input utama:
- Input bertype text untuk memasukkan nama lengkap dengan attribute required yang membuat field ini wajib diisi
- Input bertype email untuk Email calon mahasiswa dengan validation format email
- Input bertype radio button untuk Jenis Kelamin dengan dua pilihan yaitu Pria dan Wanita
Setiap field memiliki label yang jelas dan placeholder sebagai petunjuk input.

```HTML
<fieldset>
    <legend>Pilihan Jurusan</legend>
    
    <div class="form-group">
        <label for="pilihanJurusan">
            Program Studi / Jurusan <span class="required-asterisk">*</span>
        </label>
        <select id="pilihanJurusan" name="jurusan" required>
            <option value="" disabled selected>-- Pilih Jurusan --</option>
            <option value="Teknik Informatika">Teknik Informatika</option>
            <option value="Manajemen">Manajemen</option>
            <option value="Akuntansi">Akuntansi</option>
            <option value="Sistem Informasi">Sistem Informasi</option>
            <option value="Desain Komunikasi Visual">Desain Komunikasi Visual</option>
        </select>
    </div>
</fieldset>
```
Bagian ini adalah bagian fieldset kedua yang berisikan form untuk memilih Jurusan atau Program Studi. fieldset ini menggunakan elemen select (dropdown) yang memberikan pilihan jurusan-jurusan yang tersedia di institusi. Option pertama berfungsi sebagai placeholder dengan attribute disabled untuk mencegah user memilih placeholder sebagai pilihan final.

```HTML
<fieldset>
    <legend>Hobi & Informasi Tambahan</legend>
    
    <div class="form-group">
        <label>
            Hobi <span class="required-asterisk">* (Pilih minimal 2)</span>
        </label>
        <div class="options-container">
            <div class="option-item">
                <input type="checkbox" 
                       id="hobiMembaca" 
                       name="hobi[]" 
                       value="Membaca" 
                       class="hobi-checkbox">
                <label for="hobiMembaca">Membaca Buku/Artikel</label>
            </div>
            <div class="option-item">
                <input type="checkbox" 
                       id="hobiOlahraga" 
                       name="hobi[]" 
                       value="Olahraga" 
                       class="hobi-checkbox">
                <label for="hobiOlahraga">Olahraga</label>
            </div>
            <div class="option-item">
                <input type="checkbox" 
                       id="hobiMusik" 
                       name="hobi[]" 
                       value="Musik" 
                       class="hobi-checkbox">
                <label for="hobiMusik">Mendengarkan/Bermain Musik</label>
            </div>
            <div class="option-item">
                <input type="checkbox" 
                       id="hobiCoding" 
                       name="hobi[]" 
                       value="Coding" 
                       class="hobi-checkbox">
                <label for="hobiCoding">Pemrograman / Coding</label>
            </div>
        </div>
    </div>

    <div class="form-group textarea-group">
        <label for="alamatLengkap">Alamat Lengkap</label>
        <textarea id="alamatLengkap" 
                  name="alamat" 
                  placeholder="Tulis alamat rumah lengkap Anda di sini..."></textarea>
    </div>
</fieldset>
```
Bagian ini adalah bagian fieldset ketiga yang berisikan form untuk input Hobi dan Informasi Tambahan. fieldset ini terdiri dari:
- Checkbox untuk Hobi dengan beberapa pilihan (Membaca, Olahraga, Musik, Coding). Field ini menggunakan array notation `hobi[]` untuk menerima multiple selections. Label menunjukkan bahwa user harus memilih minimal 2 hobi
- Textarea untuk Alamat Lengkap yang memungkinkan user menginputkan teks panjang dengan placeholder sebagai petunjuk

```HTML
<div class="submit-container">
    <button type="submit" class="btn-submit">Kirim Pendaftaran</button>
</div>

</form>

<div class="footer-container">
    <p>Butuh bantuan? Kunjungi halaman <a class="footer-link" href="https://siakad.stitek.ac.id/" target="_blank" rel="noopener noreferrer">Informasi Kampus</a></p>
</div>

<div id="successModal" class="modal">
    <div class="modal-content">
        <div class="modal-icon">✓</div>
        <div class="modal-title">Pendaftaran Berhasil!</div>
        <div class="modal-text" id="successDetails">Data Anda berhasil disimpan. Detail pendaftaran Anda telah tercatat pada sistem kami.</div>
        <div class="modal-buttons">
            <button class="btn-close">
                Daftar Lagi
            </button>
            <a href="lihat_data.html" class="btn-modal-view">
                Lihat Data
            </a>
        </div>
    </div>
</div>
```
Bagian ini adalah bagian penutup dari form yang terdiri dari:
- Submit container dengan button untuk mengirim formulir pendaftaran
- Footer container yang menampilkan link bantuan ke halaman Informasi Kampus
- Success modal yang akan ditampilkan ketika pendaftaran berhasil. Modal ini menampilkan pesan sukses dan memberikan dua pilihan aksi yaitu "Daftar Lagi" atau "Lihat Data"

# Penjelasan CSS ( Style.css )

Bagian CSS dalam project ini berfungsi untuk mendesain dan mengatur layout dari seluruh website. beberapa elemen penting yang didesain menggunakan CSS adalah:

```CSS
:root {
    --primary-color: #1e3a8a;
    --primary-light: #3b82f6;
    --secondary-color: #d97706;
    --danger-color: #ef4444;
    --success-color: #22c55e;
    --background-gradient: linear-gradient(135deg, #f0f4f8 0%, #e2e8f0 100%);
    --text-color: #1e293b;
    --text-muted: #64748b;
    --white: #ffffff;
    --border-color: #cbd5e1;
    --bg-light: #f8fafc;
    --card-shadow: 0 10px 30px -5px rgba(0, 0, 0, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.08);
    --focus-shadow: 0 0 0 4px rgba(59, 130, 246, 0.15);
}
```
Bagian ini adalah bagian yang berfungsi untuk menyimpan element - element yang dibutuhkan untuk nantinya dipanggil pada bagian - bagian tertentu. bagian ini terdiri dari berbagai warna yang dibutuhkan dan bayangan dengan kustomisasi yang sudah ditaur.
jika bagian tertentu ingin dipanggil atau digunakan, pada code tertentu hanya tinggal memanggilnya dengan cara var(--primary-color: #1e3a8a;) atau sesuai dengan nama root yang sudah di sesuaikan diatas.

```CSS
* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    font-family: 'Plus Jakarta Sans', sans-serif;
    transition: all 0.2s ease;
}

body {
    color: var(--text-color);
    line-height: 1.6;
    padding-top: 70px;
    background: var(--background-gradient);
}
```
Bagian ini adalah bagian pengaturan dasar untuk halaman awal website.

```CSS
.navbar {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 70px;
    background-color: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid rgba(226, 232, 240, 0.8);
    z-index: 999;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
}

.nav-container {
    max-width: 1300px;
    height: 100%;
    margin: 0 auto;
    padding: 0 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.nav-brand {
    display: flex;
    align-items: center;
    gap: 15px;
}

.btn-nav-back {
    background-color: var(--white);
    color: var(--primary-color);
    border: 1.5px solid var(--border-color);
    width: 36px;
    height: 36px;
    border-radius: 50%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
}

.btn-nav-back i {
    font-size: 1.2rem;
    display: flex;
    align-items: center;
    justify-content: center;
}

.btn-nav-back:hover {
    background-color: var(--primary-color);
    color: var(--white);
    border-color: var(--primary-color);
    transform: translateX(-3px);
}

.brand-text {
    font-weight: 700;
    font-size: 1.15rem;
    color: var(--primary-color);
    letter-spacing: -0.3px;
}

.nav-links {
    list-style: none;
    display: flex;
    gap: 20px;
}

.nav-links a {
    text-decoration: none;
    color: var(--text-muted);
    font-weight: 600;
    font-size: 0.95rem;
    padding: 8px 16px;
    border-radius: 8px;
}

.nav-links a:hover {
    color: var(--primary-light);
    background-color: #f1f5f9;
}

.nav-links a.active {
    color: var(--primary-color);
    background-color: #e0f2fe;
    border: 1px solid #bae6fd;
}
```
Bagian ini adalah bagian yang berfungsi untuk mengatur dan menyesuaikan desain, tata layout, warna, dan lain sebagainya pada bagian Navbar atau jika pada HTML di bagian `navbar`.

```CSS
.wrapper {
    width: 100%;
    min-height: calc(100vh - 70px);
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 40px 20px;
    margin: 0 auto;
}

.wrapper-form {
    max-width: 800px;
}

.wrapper-dashboard {
    max-width: 1300px;
}

.header-container {
    text-align: center;
    margin-bottom: 30px;
}

.logo-campus {
    width: 110px;
    height: auto;
    margin: 0 auto 15px auto;
    display: block;
    filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1));
}

h1 {
    font-size: 1.8rem;
    color: var(--primary-color);
    font-weight: 700;
    letter-spacing: -0.5px;
    margin-bottom: 8px;
}

.subtitle {
    font-size: 0.95rem;
    color: var(--text-muted);
}
```
Bagian ini adalah bagian yang berfungsi untuk mengatur dan menyesuaikan desain, tata layout, warna, dan lain sebagainya pada bagian gambar logo, judul, paragraf atau deksripsi dibawah judul dan bagian wadah dengan tag `wrapper wrapper-form`.

```CSS
form {
    width: 100%;
    max-width: 650px;
    border-radius: 16px;
    background-color: var(--white);
    padding: 30px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
    border: 1px solid rgba(226, 232, 240, 0.8);
}

fieldset {
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    padding: 24px;
    margin-bottom: 24px;
    background-color: var(--bg-light);
}

legend {
    font-weight: 600;
    font-size: 1rem;
    color: var(--primary-color);
    padding: 4px 12px;
    background-color: #e0f2fe;
    border-radius: 6px;
    border: 1px solid #bae6fd;
}

.form-group {
    margin-bottom: 20px;
    display: flex;
    flex-direction: column;
}

.form-group.textarea-group {
    margin-top: 15px;
}

label {
    display: block;
    font-size: 0.875rem;
    font-weight: 600;
    margin-bottom: 6px;
    color: #334155;
}

.required-asterisk {
    color: var(--danger-color);
    margin-left: 2px;
}

input[type="text"],
input[type="email"],
select,
textarea {
    width: 100%;
    padding: 12px 16px;
    font-size: 0.95rem;
    border: 1.5px solid var(--border-color);
    border-radius: 8px;
    background-color: var(--white);
    color: var(--text-color);
    outline: none;
}

input[type="text"]::placeholder,
input[type="email"]::placeholder,
textarea::placeholder {
    color: #94a3b8;
}

input[type="text"]:focus,
input[type="email"]:focus,
select:focus,
textarea:focus {
    border-color: var(--primary-light);
    box-shadow: var(--focus-shadow);
}

.options-container {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-top: 5px;
}

.options-row {
    display: flex;
    gap: 20px;
    margin-top: 5px;
}

.option-item {
    display: flex;
    align-items: center;
    cursor: pointer;
}

.option-item input {
    margin-right: 8px;
    width: 18px;
    height: 18px;
    cursor: pointer;
    accent-color: var(--primary-light);
}

.option-item label {
    margin-bottom: 0;
    font-weight: 500;
    color: #475569;
    cursor: pointer;
    user-select: none;
}

textarea {
    resize: vertical;
    min-height: 100px;
}
```
Bagian ini adalah bagian yang berfungsi untuk mengatur dan menyesuaikan desain, tata layout, warna, dan lain sebagainya pada beberapa bagian di HTML yaitu 
- bagian form 
- bagian label nama 
- bagian kolom input ( nama, email, alamat)
- bagian opsi pilihan jenis kelamin
dan beberapa bagian juga pada halaman `lihat_data.html`.

```CSS
.dashboard-card {
    width: 100%;
    max-width: 100%;
    border-radius: 16px;
    background-color: var(--white);
    padding: 30px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
    border: 1px solid rgba(226, 232, 240, 0.8);
}

.toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    gap: 15px;
    flex-wrap: wrap;
}

.search-container {
    position: relative;
    flex: 1;
    min-width: 250px;
}

.search-input {
    width: 100%;
    padding: 10px 16px 10px 40px;
    font-size: 0.9rem;
    border: 1.5px solid var(--border-color);
    border-radius: 8px;
    outline: none;
}

.search-input:focus {
    border-color: var(--primary-light);
    box-shadow: var(--focus-shadow);
}

.search-icon {
    position: absolute;
    left: 14px;
    top: 50%;
    transform: translateY(-50%);
    color: var(--text-muted);
    pointer-events: none;
    display: flex;
    align-items: center;
}

.search-icon i {
    font-size: 1.1rem;
}
```
Bagian ini adalah bagian yang berfungsi untuk mengatur dan menyesuaikan desain, tata layout, warna, dan lain sebagainya pada halaman `lihat_data.html` di bagian kolom pencarian.

```CSS
.btn-action-container {
    display: flex;
    gap: 10px;
}

.table-responsive {
    width: 100%;
    overflow-x: auto;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    margin-top: 10px;
}

table {
    width: 100%;
    border-collapse: collapse;
    text-align: left;
    font-size: 0.9rem;
}

th {
    background-color: var(--bg-light);
    color: var(--primary-color);
    font-weight: 600;
    padding: 12px 14px;
    border-bottom: 2px solid #e2e8f0;
    white-space: nowrap;
}

td {
    padding: 12px 14px;
    border-bottom: 1px solid #e2e8f0;
    color: #334155;
}

tr:last-child td {
    border-bottom: none;
}

tr:hover td {
    background-color: var(--bg-light);
}

table th:nth-child(1), 
table td:nth-child(1) {
    width: 50px;
}

table td:nth-child(2) {
    font-weight: 600;
    color: var(--primary-color);
}

table td:nth-child(7) {
    max-width: 300px;
    white-space: normal;
    word-wrap: break-word;
    word-break: break-word;
}

table td:nth-child(8) {
    font-size: 0.8rem;
    color: var(--text-muted);
}

table th:nth-child(9), 
table td:nth-child(9) {
    width: 50px;
    text-align: center;
}

.badge {
    display: inline-block;
    padding: 4px 10px;
    font-size: 0.75rem;
    font-weight: 600;
    border-radius: 12px;
}

.badge-pria {
    background-color: #e0f2fe;
    color: #0369a1;
}

.badge-wanita {
    background-color: #fce7f3;
    color: #be185d;
}

.badge-jurusan {
    background-color: #f1f5f9;
    color: #475569;
    border: 1px solid #e2e8f0;
}

.hobi-tag {
    display: inline-block;
    background-color: #e0f2fe;
    color: var(--primary-color);
    padding: 2px 8px;
    border-radius: 4px;
    font-size: 0.75rem;
    margin: 2px;
    font-weight: 500;
}

.btn-delete-row {
    background: none;
    border: none;
    cursor: pointer;
    padding: 6px;
    border-radius: 6px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
}

.btn-delete-row i {
    font-size: 1.25rem;
    color: var(--text-muted);
}

.btn-delete-row:hover {
    background-color: #fef2f2;
}

.btn-delete-row:hover i {
    color: var(--danger-color);
}

.empty-state {
    text-align: center;
    padding: 50px 20px;
}

.empty-icon {
    margin-bottom: 15px;
    display: flex;
    justify-content: center;
    align-items: center;
}

.empty-icon i {
    font-size: 4rem;
    color: var(--primary-color);
    opacity: 0.45;
}

.empty-title {
    font-size: 1.2rem;
    font-weight: 600;
    color: #475569;
    margin-bottom: 8px;
}

.empty-subtitle {
    font-size: 0.9rem;
    color: var(--text-muted);
    margin-bottom: 20px;
}

.btn {
    padding: 10px 18px;
    font-size: 0.9rem;
    font-weight: 600;
    border-radius: 8px;
    cursor: pointer;
    border: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    text-decoration: none;
}

.btn i {
    font-size: 1.1rem;
    display: inline-flex;
    align-items: center;
    vertical-align: middle;
}

.btn-primary {
    background-color: var(--primary-color);
    color: var(--white);
}

.btn-primary:hover {
    background-color: var(--primary-light);
    transform: translateY(-1px);
}

.btn-danger {
    background-color: #fef2f2;
    color: var(--danger-color);
    border: 1px solid #fee2e2;
}

.btn-danger:hover {
    background-color: var(--danger-color);
    color: var(--white);
    transform: translateY(-1px);
}

.submit-container {
    margin-top: 30px;
    text-align: center;
}

.btn-submit {
    display: inline-block;
    width: 100%;
    padding: 14px;
    font-size: 1rem;
    font-weight: 600;
    color: var(--white);
    background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-light) 100%);
    border: none;
    border-radius: 8px;
    cursor: pointer;
    box-shadow: 0 4px 6px -1px rgba(30, 58, 138, 0.2), 0 2px 4px -1px rgba(30, 58, 138, 0.1);
}

.btn-submit:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 15px -3px rgba(30, 58, 138, 0.3), 0 4px 6px -2px rgba(30, 58, 138, 0.2);
    background: linear-gradient(135deg, var(--primary-light) 0%, var(--primary-color) 100%);
}

.btn-submit:active {
    transform: translateY(0);
}

.modal {
    display: none;
    position: fixed;
    z-index: 1000;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(15, 23, 42, 0.6);
    backdrop-filter: blur(4px);
    justify-content: center;
    align-items: center;
}

.modal-content {
    background-color: var(--white);
    padding: 30px;
    border-radius: 16px;
    width: 90%;
    max-width: 450px;
    text-align: center;
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
    transform: scale(0.9);
    animation: popIn 0.3s forwards;
}
```
Bagian ini adalah bagian yang berfungsi untuk engatur dan menyesuaikan desain, tata layout, warna, dan lain sebagainya pada halaman `lihat_data.html` di beberapa bagian yaitu : 
- button kosongkan databse 
- button formulir baru 
- tabel untuk menampilkan data yang sudah masuk

```CSS
@keyframes popIn {
    to { transform: scale(1); }
}

.modal-icon {
    width: 60px;
    height: 60px;
    background-color: #dcfce7;
    color: #15803d;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 30px;
    margin: 0 auto 15px auto;
}

.modal-title {
    font-size: 1.25rem;
    font-weight: 700;
    color: var(--primary-color);
    margin-bottom: 10px;
}

.modal-text {
    font-size: 0.9rem;
    color: var(--text-muted);
    margin-bottom: 20px;
}

.modal-details-card {
    text-align: left;
    background-color: var(--bg-light);
    border: 1px solid rgba(226, 232, 240, 0.8);
    padding: 15px;
    border-radius: 8px;
    margin-top: 15px;
    font-size: 0.9rem;
}

.modal-details-card p {
    margin-bottom: 6px;
}

.modal-details-card p:last-child {
    margin-bottom: 0;
}

.modal-buttons {
    display: flex;
    gap: 12px;
    justify-content: center;
    margin-top: 20px;
    flex-wrap: wrap;
}

.btn-close {
    background-color: #64748b;
    color: var(--white);
    border: none;
    padding: 10px 20px;
    border-radius: 6px;
    font-weight: 600;
    cursor: pointer;
    min-width: 120px;
}

.btn-close:hover {
    background-color: #475569;
}

.btn-modal-view {
    background-color: var(--primary-color);
    color: var(--white);
    text-decoration: none;
    padding: 10px 20px;
    border-radius: 6px;
    font-weight: 600;
    display: inline-block;
    min-width: 120px;
    text-align: center;
}

.btn-modal-view:hover {
    background-color: var(--primary-light);
}

.footer-container {
    margin-top: 25px;
    text-align: center;
    font-size: 0.875rem;
    color: var(--text-muted);
    display: flex;
    flex-direction: column;
    gap: 12px;
    align-items: center;
}

.footer-link {
    color: var(--primary-light);
    text-decoration: none;
    font-weight: 600;
}

.footer-link:hover {
    text-decoration: underline;
    color: var(--primary-color);
}

```
Dan bagian ini adalah bagian yang berfungsi untuk menyesuaikan dan mengatur tampilan sebuah jendela pop-up (Modal) dan bagian bawah halaman (Footer).

# Penjelasan JavaScript ( Script.js )

Bagian JavaScript dalam project ini berfungsi untuk menambahkan interaktivitas dan validasi pada website. 

```Javascript
function goBack() {
    if (document.referrer !== "") {
        window.history.back();
    } else {
        window.location.href = "formulir_pendaftaran.html";
    }
}
```
Bagian ini adalah bagian yang berfungsi untuk untuk mengarahkan pengguna kembali ke halaman sebelumnya, namun dengan sistem pengaman (fallback). Jika tidak ada riwayat halaman sebelumnya, fungsi ini akan mengalihkan pengguna ke halaman formulir pendaftaran secara otomatis.

```Javascript
function handleFormSubmit(event) {
    event.preventDefault();

    const hobiCheckboxes = document.querySelectorAll('.hobi-checkbox:checked');
    
    if (hobiCheckboxes.length < 2) {
        alert('Silakan pilih minimal 2 hobi untuk melengkapi profil Anda.');
        return false;
    }

    const nama = document.getElementById('namaLengkap').value;
    const email = document.getElementById('emailPendaftar').value;
    const gender = document.querySelector('input[name="jenis_kelamin"]:checked').value;
    const jurusan = document.getElementById('pilihanJurusan').value;
    const alamat = document.getElementById('alamatLengkap').value;
    
    let hobiList = [];
    hobiCheckboxes.forEach(function(item) {
        hobiList.push(item.value);
    });

    const pendaftarBaru = {
        nama: nama,
        email: email,
        gender: gender,
        jurusan: jurusan,
        hobi: hobiList,
        alamat: alamat || '-',
        tanggal: new Date().toLocaleDateString('id-ID', { 
            day: 'numeric', 
            month: 'long', 
            year: 'numeric', 
            hour: '2-digit', 
            minute: '2-digit' 
        }) + ' WIB'
    };

    let daftarMahasiswa = JSON.parse(localStorage.getItem('pendaftar_list')) || [];
    daftarMahasiswa.push(pendaftarBaru);
    localStorage.setItem('pendaftar_list', JSON.stringify(daftarMahasiswa));

    const successDetails = document.getElementById('successDetails');
    successDetails.innerHTML = `
        <div class="modal-details-card">
            <p><strong>Nama:</strong> ${escapeHTML(nama)}</p>
            <p><strong>Email:</strong> ${escapeHTML(email)}</p>
            <p><strong>Jenis Kelamin:</strong> ${escapeHTML(gender)}</p>
            <p><strong>Jurusan:</strong> ${escapeHTML(jurusan)}</p>
            <p><strong>Hobi:</strong> ${escapeHTML(hobiList.join(', '))}</p>
        </div>
    `;

    const modal = document.getElementById('successModal');
    modal.style.display = 'flex';
}
```
Bagian ini adalah bagian yang berfungsi untuk memproses data yang dimasukkan pada halaman `formulir_pendaftaran.html`. dan bagian ini juga berfungsi untuk menvalidasi data, jika ada salah satu yang tidak diisi maka akan tidak bisa terkirim sebelum user mengisi data yang kosong tersebut. 

```Javascript
function closeModal() {
    const modal = document.getElementById('successModal');
    modal.style.display = 'none';
    document.getElementById('registrationForm').reset();
}
```
bagian ini adalah bagian yang berfungsi untuk menutup jendela pop-up (modal) sukses dan membersihkan data yang ada di dalam formulir pendaftaran.

```Javascript
function loadPendaftarData() {
    const tableBody = document.getElementById("tableBody");
    const tableWrapper = document.getElementById("tableWrapper");
    const emptyState = document.getElementById("emptyState");
    
    const listPendaftar = JSON.parse(localStorage.getItem("pendaftar_list")) || [];

    if (listPendaftar.length === 0) {
        if (tableWrapper) tableWrapper.style.display = "none";
        if (emptyState) emptyState.style.display = "block";
        return;
    }

    if (tableWrapper) tableWrapper.style.display = "block";
    if (emptyState) emptyState.style.display = "none";

    if (tableBody) {
        tableBody.innerHTML = "";

        listPendaftar.forEach(function(pendaftar, index) {
            const tr = document.createElement("tr");

            let hobiBadges = "";
            if (Array.isArray(pendaftar.hobi)) {
                hobiBadges = pendaftar.hobi.map(function(h) {
                    return `<span class="hobi-tag">${escapeHTML(h)}</span>`;
                }).join("");
            } else {
                hobiBadges = `<span class="hobi-tag">${escapeHTML(pendaftar.hobi)}</span>`;
            }

            const genderBadgeClass = pendaftar.gender === "Pria" ? "badge-pria" : "badge-wanita";

            tr.innerHTML = `
                <td><strong>${index + 1}</strong></td>
                <td>${escapeHTML(pendaftar.nama)}</td>
                <td>${escapeHTML(pendaftar.email)}</td>
                <td><span class="badge ${genderBadgeClass}">${pendaftar.gender}</span></td>
                <td><span class="badge badge-jurusan">${escapeHTML(pendaftar.jurusan)}</span></td>
                <td>${hobiBadges}</td>
                <td title="${escapeHTML(pendaftar.alamat)}">${escapeHTML(pendaftar.alamat)}</td>
                <td>${pendaftar.tanggal || '-'}</td>
                <td>
                    <button class="btn-delete-row" data-index="${index}" title="Hapus Data Ini">
                        <i class="ri-delete-bin-line"></i>
                    </button>
                </td>
            `;

            tableBody.appendChild(tr);
        });
    }
}
```
Bagian ini adalah bagian yang berfungsi untuk mengambil data pendaftar dari penyimpanan browser (Local Storage) dan menampilkannya ke dalam tabel HTML secara dinamis. Fungsi ini juga mengatur tampilan jika data masih kosong (Empty State).

```Javascript
function escapeHTML(text) {
    if (!text) return "";
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, function(m) { 
        return map[m]; 
    });
}
```
Bagian ini adalah bagian yang berfungsi sistem keamanan yang mencegah serangan XSS (Cross-Site Scripting) pada aplikasi web.

```Javascript
function filterData() {
    const input = document.getElementById("searchInput");
    if (!input) return;
    
    const filter = input.value.toLowerCase();
    const table = document.getElementById("pendaftarTable");
    if (!table) return;

    const tr = table.getElementsByTagName("tr");

    for (let i = 1; i < tr.length; i++) {
        const tdNama = tr[i].getElementsByTagName("td")[1];
        const tdJurusan = tr[i].getElementsByTagName("td")[4];
        
        if (tdNama || tdJurusan) {
            const textNama = tdNama.textContent || tdNama.innerText;
            const textJurusan = tdJurusan.textContent || tdJurusan.innerText;
            
            if (textNama.toLowerCase().indexOf(filter) > -1 || textJurusan.toLowerCase().indexOf(filter) > -1) {
                tr[i].style.display = "";
            } else {
                tr[i].style.display = "none";
            }
        }
    }
}
```
Pada bagian pencarian di halaman `lihat_data.html` bagian ini berfungsi untuk memfilter data yang ingin dicari seusai dengan nama atau jurusan. 


```Javascript
function deleteSingleRow(index) {
    if (confirm("Apakah Anda yakin ingin menghapus data calon mahasiswa ini?")) {
        let listPendaftar = JSON.parse(localStorage.getItem("pendaftar_list")) || [];
        
        listPendaftar.splice(index, 1);
        
        localStorage.setItem("pendaftar_list", JSON.stringify(listPendaftar));
        
        loadPendaftarData();
    }
}
```
Bagian ini adalah bagian yang berfungsi untuk menghapus satu baris data pendaftar tertentu berdasarkan urutan (index) datanya.

```Javascript
function clearAllData() {
    if (confirm("Apakah Anda yakin ingin mengosongkan seluruh database pendaftaran? Tindakan ini tidak dapat dibatalkan.")) {
        localStorage.removeItem("pendaftar_list");
        loadPendaftarData();
    }
}
```
Bagian ini adalah bagian yang berfungsi untuk menghapus seluruh data pendaftar sekaligus yang tersimpan di dalam browser (Local Storage).

```Javascript
document.addEventListener("DOMContentLoaded", function() {
    const backButtons = document.querySelectorAll('.btn-nav-back');
    backButtons.forEach(function(btn) {
        btn.addEventListener('click', goBack);
    });

    const regForm = document.getElementById('registrationForm');
    if (regForm) {
        regForm.addEventListener('submit', handleFormSubmit);
    }

    const btnCloseModal = document.querySelector('.btn-close');
    if (btnCloseModal) {
        btnCloseModal.addEventListener('click', closeModal);
    }

    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keyup', filterData);
    }

    const btnClearAll = document.getElementById('btnClearAll');
    if (btnClearAll) {
        btnClearAll.addEventListener('click', clearAllData);
    }

    const tableBody = document.getElementById('tableBody');
    if (tableBody) {
        tableBody.addEventListener('click', function(event) {
            const btn = event.target.closest('.btn-delete-row');
            if (btn) {
                const index = btn.getAttribute('data-index');
                deleteSingleRow(parseInt(index));
            }
        });
        loadPendaftarData();
    }
});
```
Bagian ini adalah bagian yang berfungsi sebagai "Hub Pusat" atau "Konduktor Utama" yang bertugas mengaktifkan dan menghubungkan semua fitur di halaman web seperti : 
- menyimpan data
- menghapus data
- menyaring data
- menutup


## Kesimpulan

Project website Formulir Pendaftaran Mahasiswa Baru ini menggabungkan tiga bahasa pemrograman web (HTML, CSS, dan JavaScript) untuk menciptakan website yang functional dan user-friendly. HTML menyediakan struktur dan form elements, CSS memberikan desain visual yang sederhana namun nyaman dilihat, dan JavaScript menambahkan validasi serta interaktivitas pada setiap tombol, kolom dan element - element lainnya. website ini juga dilengkapi dengan fitur penyimpanan data menggunakan localStorage, modal confirmation, dan navigasi yang simple untuk memudahkan user.