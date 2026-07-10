## Penjelasan Tugas Modul 2 Pengenalan CSS ( Cascading Style Sheet ) 
- nama : errizal ade ragil khariur nayif
- nim : 2024 12 010 
- jurusan : teknik informatika

## Penjelasan singkat mengenai Tugas Project Website Modul 2 
website atau project ini adalah website dengan berisi beberapa element beserta bentuk - bentuk yang bisa menyesuaikan ukuran bentuk dari beberapa element tersebut jika dibuka pada ukuran pixel tertentu.

## Penjelasan HTML 

```HTML
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Praktikum CSS</title>
  <link rel="stylesheet" href="style.css">
</head>
```
Bagian ini adalah bagian yang berfungsi untuk mendeklarasi dokumen dengan type HTML, serta bagian ini juga berfungsi untuk menghubungkan antara html dengan css

```HTML
<main class="page">
    <h1>Praktikum CSS</h1>
    <p class="intro">Ini adalah contoh halaman untuk tugas Praktikum CSS. Desain ini menampilkan kotak berwarna yang responsif dan menggunakan HTML, CSS, serta JavaScript.</p>
```
bagian ini berfungsi untuk wadah yang berisi judul dan paragraph. dan pada beberapa code diberikan tag supaya lebih mudah untuk mengatur di bagian CSS nya.

```HTML
<section class="container">
      <div class="box box1">
        <h2>Box 1</h2>
        <p>Konten kotak merah muda.</p>
      </div>
      <div class="box box2">
        <h2>Box 2</h2>
        <p>Konten kotak hijau muda.</p>
      </div>
      <div class="box box3">
        <h2>Box 3</h2>
        <p>Konten kotak biru muda.</p>
      </div>
    </section>
  </main>
```
Bagian ini berfungsi untuk membuat beberapa struktur element yang berisi judul dan teks dengan tag - tag tertentu. serta bagian ini, berfungsi sebagai wadah dari semua element yang ada di html

```HTML
<script src="script.js"></script>
</body>
</html>
```
bagian ini adalah bagian akhir atau penutup dari html serta sebagai penghubung antara html dengan javascript.

## Penjelasan CSS 

```CSS
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  font-family: Arial, sans-serif;
  background-color: #add8e6;
  color: #000;
}
```
bagian ini berfungsi untuk mengatur dan menyesuaikan dari wadah yang telah dibuat di html. serta menyesuaikan beberapa pada element seperti style font, layout, dan warna pada background

```CSS
.page {
  padding: 40px 20px;
}

h1 {
  margin: 0 0 20px;
  color: #ffffff;
  font-size: 40px;
  text-align: center;
}

.intro {
  max-width: 800px;
  margin: 0 auto 30px;
  padding: 20px;
  background-color: #d3d3d3;
  color: #000000;
  border-radius: 12px;
  line-height: 1.6;
}
```
bagian ini berfungsi untuk mengatur dan menyesuaikan pada bagian yang ada di html tepatnya pada bagian <main> sampai <p>. pada bagian ini berfungsi untuk mengatur tata layout, warna, ukuran dan jarak pada teks dan judul.

```CSS
.container {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  max-width: 800px;
  margin: 0 auto;
}

.box {
  border: 2px solid #000000;
  border-radius: 12px;
  padding: 10px;
  min-height: 150px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.box1 {
  background-color: #ff9999;
}

.box2 {
  background-color: #99ff99;
}

.box3 {
  background-color: #9999ff;
}

.box h2 {
  margin: 0 0 10px;
  font-size: 18px;
}

```
Bagian ini berfungsi untuk mengatur dan menyesuaikan pada bagian yang ada di html tepatnya pada bagian <section> sampai <main>. pada bagian ini berfungsi untuk mengatur tata layout, warna tiap - tiap element, ukuran box dan border dan judul.

```CSS
@media screen and (max-width: 768px) {
  .container {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media screen and (max-width: 480px) {
  h1 {
    font-size: 28px;
  }

  .intro {
    padding: 14px;
  }

  .container {
    grid-template-columns: 1fr;
  }

  .box {
    min-height: 120px;
  }
}
```
bagian ini adalah salah satu bagian terpenting juga karena bagian ini berfungsi untuk menyesuaikan bentuk element - element yang ada pada html jika dibuka dengan ukuran webiste pixel tertentu sehingga bentuk - bentuk element - element yang sudah dibuat tidak hancur dan tidak berantakan.

## Penjelasan Javascript 

```Javascript
document.addEventListener('DOMContentLoaded', function () {
  const intro = document.querySelector('.intro');
  const currentYear = new Date().getFullYear();
  intro.textContent += ` Tugas dibuat pada tahun ${currentYear}.`;
  console.log('JavaScript untuk Praktikum CSS berhasil dijalankan.');
});
```
bagian ini berfungsi untuk menjalankan script setelah seluruh struktur HTML selesai dimuat oleh browser menggunakan event DOMContentLoaded. Setelah halaman siap, program mencari elemen HTML yang memiliki class intro menggunakan querySelector('.intro'), kemudian mengambil tahun saat ini secara otomatis melalui new Date().getFullYear(). Selanjutnya, teks "Tugas dibuat pada tahun [tahun saat ini]" ditambahkan ke dalam konten elemen tersebut menggunakan textContent +=. Selain itu, kode juga menampilkan pesan "JavaScript untuk Praktikum CSS berhasil dijalankan." pada Console Browser melalui console.log() sebagai indikator bahwa file JavaScript telah berjalan dengan baik tanpa error.