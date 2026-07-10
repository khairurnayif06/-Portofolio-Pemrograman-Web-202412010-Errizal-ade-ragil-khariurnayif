## Absensi 
- nama : Errizal ade ragil khariur nayif 
- nim : 202412010
- jurusan : Teknik informatika

## Penjelasan Tugas Project Modul 5 Pengenalan PHP
project ini adalah project aplikasi sederhana dengan nama " Buku Tamu Digital STITEK Bontang " yang dibuat menggunakan bahasa PHP, HTML, serta CSS sebagai kustomisasi tampilan. PHP pada project ini berfungsi sebagai functional yang mengatur program dalam project ini dan HTML berfungsi sebagai struktur dari aplikasi ini.

## Penjelasan Code 

### Penjelasan PHP 

```PHP
<?php
$name = '';
$email = '';
$message = '';
$errors = [];
$successMessage = '';
```
Bagian code ini berfungsi untuk menginisialisasi atau memberikan nilai awal pada beberapa variabel yang akan digunakan dalam proses pengolahan data formulir. Variabel $name, $email, dan $message masing-masing digunakan untuk menyimpan data nama, alamat email, dan isi pesan yang diinput oleh pengguna, dengan nilai awal berupa string kosong (''). Selanjutnya, variabel $errors diinisialisasi sebagai array kosong ([]) yang berfungsi untuk menampung pesan-pesan kesalahan apabila terjadi validasi yang tidak sesuai, seperti kolom yang belum diisi atau format email yang tidak valid. Sementara itu, variabel $successMessage digunakan untuk menyimpan pesan keberhasilan setelah data berhasil diproses, dengan nilai awal berupa string kosong. Inisialisasi seluruh variabel tersebut bertujuan agar program memiliki nilai awal yang jelas, menghindari kesalahan karena variabel yang belum didefinisikan, serta mempermudah proses validasi dan pengolahan data pada formulir.

```PHP
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = trim($_POST['name'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $message = trim($_POST['message'] ?? '');

    if ($name === '') {
        $errors[] = 'Nama Lengkap tidak boleh kosong.';
    }
    if ($email === '') {
        $errors[] = 'Alamat Email tidak boleh kosong.';
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = 'Alamat Email tidak valid.';
    }
    if ($message === '') {
        $errors[] = 'Pesan/Komentar tidak boleh kosong.';
    }

    if (empty($errors)) {
        $successMessage = 'Terima kasih, pesan Anda telah dikirim.';
        $name = htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
        $email = htmlspecialchars($email, ENT_QUOTES, 'UTF-8');
        $message = htmlspecialchars($message, ENT_QUOTES, 'UTF-8');
    }
}
```
Bagian code ini berfungsi untuk memproses data yang dikirim melalui formulir menggunakan metode POST. Program terlebih dahulu memeriksa apakah permintaan yang diterima berasal dari metode POST menggunakan $_SERVER['REQUEST_METHOD'] === 'POST'. Selanjutnya, data nama, email, dan pesan diambil dari formulir menggunakan $_POST, kemudian diproses dengan fungsi trim() untuk menghapus spasi yang tidak diperlukan di awal maupun akhir teks. Setelah itu, program melakukan proses validasi dengan memastikan setiap kolom tidak kosong. Jika kolom nama, email, atau pesan kosong, maka pesan kesalahan akan ditambahkan ke dalam array $errors. Selain itu, alamat email juga divalidasi menggunakan fungsi filter_var() dengan FILTER_VALIDATE_EMAIL untuk memastikan format email yang dimasukkan sesuai. Apabila seluruh data telah lolos validasi dan array $errors tidak berisi kesalahan, maka variabel $successMessage akan diisi dengan pesan bahwa data berhasil dikirim. Sebelum data ditampilkan kembali kepada pengguna, fungsi htmlspecialchars() digunakan pada setiap input untuk mengubah karakter khusus menjadi bentuk yang aman sehingga dapat mencegah serangan Cross-Site Scripting (XSS) dan meningkatkan keamanan aplikasi web.

### Penjelasan HTML

```HTML
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Buku Tamu Digital STITEK Bontang</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <header>
            <h1>Buku Tamu Digital STITEK Bontang</h1>
            <p>Silakan isi data tamu dan kirim pesan Anda</p>
        </header>

        <section class="card form-card">
            <h2>Form Buku Tamu</h2>

            <?php if (!empty($errors)): ?>
                <div class="alert alert-error">
                    <h3>Terjadi kesalahan:</h3>
                    <ul>
                        <?php foreach ($errors as $error): ?>
                            <li><?php echo htmlspecialchars($error, ENT_QUOTES, 'UTF-8'); ?></li>
                        <?php endforeach; ?>
                    </ul>
                </div>
            <?php endif; ?>

            <?php if ($successMessage): ?>
                <div class="alert alert-success">
                    <?php echo $successMessage; ?>
                </div>
            <?php endif; ?>

            <form method="post" action="<?php echo htmlspecialchars($_SERVER['PHP_SELF'], ENT_QUOTES, 'UTF-8'); ?>">
                <label for="name">Nama Lengkap</label>
                <input type="text" id="name" name="name" value="<?php echo htmlspecialchars($name, ENT_QUOTES, 'UTF-8'); ?>" placeholder="Masukkan nama lengkap">

                <label for="email">Alamat Email</label>
                <input type="email" id="email" name="email" value="<?php echo htmlspecialchars($email, ENT_QUOTES, 'UTF-8'); ?>" placeholder="contoh@domain.com">

                <label for="message">Pesan / Komentar</label>
                <textarea id="message" name="message" rows="5" placeholder="Tulis pesan Anda di sini..."><?php echo htmlspecialchars($message, ENT_QUOTES, 'UTF-8'); ?></textarea>

                <button type="submit">Kirim Pesan</button>
            </form>
        </section>

        <?php if ($successMessage): ?>
            <section class="card result-card">
                <h2>Data yang Dikirim</h2>
                <div class="result-item"><span>Nama Lengkap:</span> <?php echo $name; ?></div>
                <div class="result-item"><span>Alamat Email:</span> <?php echo $email; ?></div>
                <div class="result-item"><span>Pesan:</span> <?php echo nl2br($message); ?></div>
            </section>
        <?php endif; ?>
    </div>
</body>
</html>
```
code ini berfungsi untuk membangun tampilan antarmuka (user interface) halaman Buku Tamu Digital STITEK Bontang yang terdiri dari formulir pengisian data tamu dan hasil data yang telah dikirim. Pada bagian <head>, ditentukan informasi dasar halaman seperti pengaturan karakter (UTF-8), tampilan responsif melalui viewport, judul halaman, serta menghubungkan file CSS (style.css) untuk mengatur tampilan halaman. Di dalam <body>, dibuat sebuah container yang berisi judul aplikasi, deskripsi singkat, dan sebuah form yang digunakan untuk menerima input nama lengkap, alamat email, dan pesan atau komentar dari pengguna. Form tersebut menggunakan metode POST dengan atribut action yang mengarah ke halaman yang sama menggunakan $_SERVER['PHP_SELF'], sehingga data yang dikirim akan diproses oleh file yang sama. Program juga menerapkan validasi dengan menampilkan daftar pesan kesalahan apabila array $errors tidak kosong, sedangkan jika proses berhasil, akan ditampilkan pesan keberhasilan yang tersimpan pada variabel $successMessage. Seluruh data yang ditampilkan kembali ke halaman diproses menggunakan fungsi htmlspecialchars() untuk mencegah serangan Cross-Site Scripting (XSS) dengan mengubah karakter khusus menjadi karakter yang aman. Selain itu, fungsi nl2br() digunakan pada bagian pesan agar setiap baris baru yang ditulis pengguna tetap ditampilkan sesuai format aslinya. Setelah data berhasil dikirim, halaman akan menampilkan kembali informasi berupa nama lengkap, alamat email, dan pesan pada bagian Data yang Dikirim, sehingga pengguna dapat melihat hasil input yang telah berhasil diproses oleh sistem.

### Penjelasan CSS 

```CSS
* {
    box-sizing: border-box;
}

body {
    margin: 0;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background: linear-gradient(135deg, #f0f4ff, #e2f1ff);
    color: #1d2939;
}

.container {
    width: min(100%, 920px);
    margin: 32px auto;
    padding: 0 16px 32px;
}
```
Bagian code ini di atas berfungsi untuk mengatur tampilan dasar halaman web agar memiliki desain yang lebih rapi, responsif, dan nyaman dilihat oleh pengguna. Selector universal * digunakan untuk menerapkan properti box-sizing: border-box pada seluruh elemen sehingga perhitungan ukuran elemen mencakup padding dan border, yang memudahkan pengaturan tata letak. Pada selector body, diatur margin menjadi 0 agar tidak terdapat jarak bawaan dari browser, kemudian ditentukan jenis huruf menggunakan Segoe UI beserta font cadangan lainnya. Selain itu, halaman diberikan latar belakang berupa gradasi warna (linear-gradient) dari biru muda ke putih kebiruan untuk menghasilkan tampilan yang lebih menarik, serta warna teks diatur menjadi abu-abu gelap agar mudah dibaca. Selanjutnya, selector .container digunakan sebagai pembungkus seluruh isi halaman dengan lebar maksimal 920 piksel menggunakan fungsi min(100%, 920px) sehingga tampilan tetap responsif pada berbagai ukuran layar. Properti margin: 32px auto berfungsi untuk memberikan jarak atas dan bawah sekaligus menempatkan kontainer di tengah halaman secara horizontal, sedangkan padding: 0 16px 32px memberikan ruang di dalam kontainer agar isi halaman tidak menempel pada tepi dan terlihat lebih rapi.

```CSS
header {
    text-align: center;
    margin-bottom: 24px;
}

header h1 {
    margin: 0;
    font-size: clamp(2rem, 3vw, 3rem);
    color: #0f172a;
}

header p {
    margin: 8px 0 0;
    color: #475569;
}

```
Bagian code ini berfungsi untuk mengatur tampilan bagian header pada halaman web agar terlihat lebih rapi dan menarik. Selector header digunakan untuk mengatur seluruh isi header agar berada di posisi tengah menggunakan text-align: center serta memberikan jarak ke bagian bawah sebesar 24 piksel melalui properti margin-bottom, sehingga terdapat ruang antara header dan konten berikutnya. Pada selector header h1, margin diatur menjadi 0 untuk menghilangkan jarak bawaan pada elemen judul, kemudian ukuran huruf diatur menggunakan fungsi clamp(2rem, 3vw, 3rem) sehingga ukuran teks dapat menyesuaikan dengan lebar layar namun tetap berada pada batas minimum 2rem dan maksimum 3rem, membuat tampilan lebih responsif. Warna teks judul juga diatur menjadi biru tua (#0f172a) agar terlihat lebih tegas. Sementara itu, selector header p digunakan untuk mengatur paragraf deskripsi dengan memberikan jarak atas sebesar 8 piksel, menghilangkan jarak pada sisi lainnya, serta menggunakan warna abu-abu (#475569) sehingga teks pendukung terlihat lebih lembut dan tetap mudah dibaca.

```CSS
.card {
    background: #ffffff;
    border-radius: 16px;
    box-shadow: 0 18px 40px rgba(15, 23, 42, 0.08);
    padding: 24px;
    margin-bottom: 20px;
}

.form-card h2,
.result-card h2 {
    margin-top: 0;
    color: #0f172a;
}
```
Bagian code ini berfungsi untuk mengatur tampilan elemen dengan kelas .card sehingga memiliki desain yang modern dan rapi. Properti background: #ffffff memberikan latar belakang berwarna putih, sedangkan border-radius: 16px membuat sudut kartu menjadi melengkung agar tampil lebih elegan. Selanjutnya, box-shadow digunakan untuk menambahkan efek bayangan halus di sekitar kartu sehingga memberikan kesan memiliki kedalaman dan lebih menonjol dari latar belakang. Properti padding: 24px memberikan ruang di dalam kartu agar isi tidak menempel pada tepi, sementara margin-bottom: 20px memberikan jarak antara satu kartu dengan kartu lainnya sehingga tampilan menjadi lebih teratur. Selain itu, selector .form-card h2 dan .result-card h2 digunakan untuk mengatur judul pada kartu formulir dan kartu hasil. Properti margin-top: 0 menghilangkan jarak bawaan di bagian atas judul agar posisinya lebih sejajar dengan isi kartu, sedangkan color: #0f172a memberikan warna biru tua pada teks judul sehingga terlihat lebih jelas dan menarik.

```CSS
label {
    display: block;
    margin: 16px 0 8px;
    font-weight: 600;
}

input[type="text"],
input[type="email"],
textarea {
    width: 100%;
    padding: 12px 14px;
    border: 1px solid #cbd5e1;
    border-radius: 12px;
    font-size: 1rem;
    background: #f8fafc;
    transition: border-color 0.2s ease;
}

input[type="text"]:focus,
input[type="email"]:focus,
textarea:focus {
    border-color: #3b82f6;
    outline: none;
    background: #ffffff;
}

```
Bagian code ini berfungsi untuk mengatur tampilan elemen formulir agar lebih rapi, mudah digunakan, dan memberikan pengalaman pengguna yang lebih baik. Selector label digunakan untuk menampilkan label sebagai elemen blok (display: block) sehingga setiap label berada pada baris tersendiri, kemudian diberikan jarak atas sebesar 16 piksel dan jarak bawah 8 piksel menggunakan margin agar tidak terlalu berdekatan dengan elemen lainnya. Selain itu, font-weight: 600 membuat teks label menjadi lebih tebal sehingga lebih mudah dikenali. Selanjutnya, selector input[type="text"], input[type="email"], dan textarea digunakan untuk memberikan tampilan yang seragam pada kolom input. Properti width: 100% membuat kolom memenuhi lebar kontainer, sedangkan padding memberikan ruang di dalam kolom agar teks tidak menempel pada tepi. Properti border dan border-radius digunakan untuk memberikan garis tepi serta sudut yang membulat sehingga tampilan menjadi lebih modern. Ukuran teks diatur menjadi 1rem, latar belakang diberi warna abu-abu muda (#f8fafc), dan transition digunakan agar perubahan warna garis tepi berlangsung secara halus. Pada saat pengguna memilih atau mengklik kolom input (:focus), warna garis tepi berubah menjadi biru (#3b82f6), garis fokus bawaan browser dihilangkan dengan outline: none, serta warna latar belakang berubah menjadi putih sehingga pengguna dapat dengan mudah mengetahui kolom yang sedang aktif.

```CSS
button {
    margin-top: 20px;
    padding: 14px 22px;
    border: none;
    border-radius: 12px;
    background: #2563eb;
    color: #ffffff;
    font-size: 1rem;
    cursor: pointer;
    transition: transform 0.15s ease, background 0.15s ease;
}

button:hover {
    background: #1d4ed8;
    transform: translateY(-1px);
}
```
bagin code ini berfungsi untuk mengatur tampilan dan interaksi tombol (button) pada halaman web agar terlihat lebih menarik dan responsif. Properti margin-top: 20px memberikan jarak antara tombol dan elemen di atasnya, sedangkan padding: 14px 22px memberikan ruang di dalam tombol sehingga ukurannya lebih nyaman untuk diklik. Properti border: none menghilangkan garis tepi bawaan tombol, sementara border-radius: 12px membuat sudut tombol menjadi membulat sehingga memberikan tampilan yang lebih modern. Warna latar belakang tombol diatur menjadi biru (#2563eb) dengan warna teks putih (#ffffff) agar memiliki kontras yang baik dan mudah dibaca. Ukuran teks ditetapkan sebesar 1rem, sedangkan cursor: pointer mengubah bentuk kursor menjadi ikon tangan ketika diarahkan ke tombol sebagai tanda bahwa tombol dapat diklik. Selain itu, properti transition digunakan untuk memberikan efek animasi yang halus pada perubahan warna latar belakang dan posisi tombol. Pada saat pengguna mengarahkan kursor ke tombol (button:hover), warna latar belakang berubah menjadi biru yang lebih gelap (#1d4ed8) dan tombol sedikit terangkat ke atas menggunakan transform: translateY(-1px), sehingga memberikan efek visual yang lebih interaktif.

```CSS
.alert {
    padding: 16px 18px;
    border-radius: 12px;
    margin-bottom: 20px;
}

.alert-error {
    background: #fee2e2;
    color: #991b1b;
    border: 1px solid #fecaca;
}

.alert-success {
    background: #d1fae5;
    color: #065f46;
    border: 1px solid #a7f3d0;
}
```
code ini berfungsi untuk mengatur tampilan kotak notifikasi (alert) yang digunakan untuk menampilkan pesan kesalahan maupun pesan keberhasilan kepada pengguna. Selector .alert merupakan gaya dasar yang diterapkan pada seluruh jenis notifikasi dengan memberikan ruang di dalam kotak menggunakan padding: 16px 18px, sudut yang membulat melalui border-radius: 12px, serta jarak ke bagian bawah sebesar 20px agar tidak terlalu berdekatan dengan elemen lainnya. Selanjutnya, selector .alert-error digunakan untuk menampilkan pesan kesalahan dengan latar belakang berwarna merah muda (#fee2e2), warna teks merah tua (#991b1b), dan garis tepi merah muda (#fecaca) sehingga pengguna dapat dengan mudah mengenali adanya kesalahan yang perlu diperbaiki. Sementara itu, selector .alert-success digunakan untuk menampilkan pesan keberhasilan dengan latar belakang hijau muda (#d1fae5), warna teks hijau tua (#065f46), serta garis tepi hijau muda (#a7f3d0), sehingga memberikan indikasi visual bahwa proses yang dilakukan telah berhasil.

```CSS
.result-item {
    display: grid;
    grid-template-columns: 150px 1fr;
    gap: 12px;
    padding: 12px 0;
    border-bottom: 1px solid #e2e8f0;
}

.result-item:last-child {
    border-bottom: none;
}

.result-item span {
    font-weight: 700;
}
```
Bagian code ini berfungsi untuk mengatur tampilan kotak notifikasi (alert) yang digunakan untuk menampilkan pesan kesalahan maupun pesan keberhasilan kepada pengguna. Selector .alert merupakan gaya dasar yang diterapkan pada seluruh jenis notifikasi dengan memberikan ruang di dalam kotak menggunakan padding: 16px 18px, sudut yang membulat melalui border-radius: 12px, serta jarak ke bagian bawah sebesar 20px agar tidak terlalu berdekatan dengan elemen lainnya. Selanjutnya, selector .alert-error digunakan untuk menampilkan pesan kesalahan dengan latar belakang berwarna merah muda (#fee2e2), warna teks merah tua (#991b1b), dan garis tepi merah muda (#fecaca) sehingga pengguna dapat dengan mudah mengenali adanya kesalahan yang perlu diperbaiki. Sementara itu, selector .alert-success digunakan untuk menampilkan pesan keberhasilan dengan latar belakang hijau muda (#d1fae5), warna teks hijau tua (#065f46), serta garis tepi hijau muda (#a7f3d0), sehingga memberikan indikasi visual bahwa proses yang dilakukan telah berhasil.

```CSS
@media (max-width: 600px) {
    .result-item {
        grid-template-columns: 1fr;
    }

    label {
        margin-top: 12px;
    }
}
```
Bagian code ini menggunakan media query untuk membuat tampilan halaman menjadi lebih responsif ketika diakses pada perangkat dengan lebar layar maksimal 600 piksel, seperti smartphone. Pada kondisi tersebut, selector .result-item mengubah susunan grid menjadi satu kolom menggunakan grid-template-columns: 1fr, sehingga setiap informasi hasil ditampilkan secara vertikal agar lebih mudah dibaca pada layar yang sempit. Selain itu, selector label mengatur jarak bagian atas (margin-top) menjadi 12 piksel agar tata letak elemen formulir tetap rapi dan proporsional pada perangkat dengan ukuran layar yang lebih kecil. Dengan penerapan media query ini, tampilan aplikasi dapat menyesuaikan berbagai ukuran perangkat sehingga meningkatkan kenyamanan dan pengalaman pengguna.

## Kesimpulan 
Project ini merupakan implementasi Buku Tamu Digital STITEK Bontang berbasis PHP, HTML, dan CSS yang mampu menerima, memvalidasi, dan menampilkan data yang diinput oleh pengguna. Bahasa PHP digunakan untuk menginisialisasi variabel, memproses data formulir menggunakan metode POST, melakukan validasi terhadap isian nama, email, dan pesan, serta menampilkan pesan kesalahan atau pesan keberhasilan sesuai hasil proses validasi. Selain itu, fungsi seperti trim(), filter_var(), htmlspecialchars(), dan nl2br() dimanfaatkan untuk membersihkan input, memvalidasi format email, meningkatkan keamanan aplikasi dari serangan Cross-Site Scripting (XSS), serta mempertahankan format penulisan pesan. Sementara itu, HTML digunakan untuk membangun struktur halaman yang terdiri dari judul, formulir input, notifikasi, dan hasil data yang dikirim, sedangkan CSS berperan dalam mempercantik tampilan antarmuka melalui pengaturan tata letak, tipografi, warna, tombol, formulir, kotak notifikasi, serta desain yang responsif menggunakan media query agar aplikasi dapat diakses dengan baik pada berbagai ukuran perangkat. Dengan menggabungkan ketiga teknologi tersebut, aplikasi buku tamu dapat berjalan secara fungsional, aman, mudah digunakan, serta memiliki tampilan yang modern dan responsif.