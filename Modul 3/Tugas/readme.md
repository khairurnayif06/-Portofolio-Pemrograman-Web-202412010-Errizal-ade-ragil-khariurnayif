## Penjelasan Tugas Project Modul 3 Boostrap
- nama : errizal ade ragil khariurnayif
- nim : 2024 12 010
- jurusan : Teknik Informatika 

## Penjelasan Singkat Mengenai Tugas Project Modul 3 
pada tugas project di modul 3 ini merupakan sebuah website yang bertemakan tentang perusahaan yang menjual berbagai macam peralatan, barang - barang, serta furniture Set Up Komputer. sebagai contoh nama yang diberikan untuk website tugas project ini adalah ErrCode. dan wesbite ini dibuat dengan menggunakan 3 bahasa pemograman yaitu HTML(sebagai struktur dari website nya), CSS(sebagai kustomisasi dari tampilan, layout, bentuk dll), dan Javascript(sebagai function untuk memberikan kesan interaktif pada website ini). website ini memiliki beberapa urutan Component mulai dari
- Navigation Bar (Navbar) sebagai component yang di atas website sebagai menu navigasi menu
- Home atau Hero Section sebagai halaman utama dari website ini 
- information atau feature section sebagai bagian yang menujukkan sedikit kalimat ajakan atau sambutan
- tables section sebagai bagian yang menujukkan informasi mengenai perusahaan pada website ini
- about sebagai informasi penjelas dari perusahaan pada website ini 
- services section sebagai bagian informasi layanan dari perusahaan ini
- product atau card section sebagai bagian yang memperlihatkan berbagai macam product yang dijual pada perusahaan ini 
- process atau superiority sebagai bagian yang menjelaskan tentang keunggulan apabila berbelanja di website ini
- testimonial section sebagai bagian yang memperlihatkan testimoni atau review dari pelanggan yang pernah berbelanja disini
- contact section sebagai bagian untuk menghubungi perusahaan yang ada pada website ini atau bagian yang berfungsi sebagai konsultasi ke perusahaan. 
- footer section sebagai bagian penutup yang berisi dengan sosial media, contact, dan informasi lainnya 

adapun fitur didalam website ini yaitu adalah SideBarMenu yang dimana fitur ini hanya bisa digunakan apabila website ini dibuka pada ukuran device atau ukuran pixel tertentu. dan Fitur ini berfungsi memperlihatkan opsi menu yang ada pada Navbar hanya saja apabila dibuka di ukuran tertentu akan berbentuk logo dengan 3 garis ke samping yang biasa disebut dengan SideBarMenu.

## Penjelasan HTML

```HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ErrCode | PC Setup Solutions</title>
    <link rel="stylesheet" href="style.css">
</head>
```
bagian ini adalah bagian yang berfungsi untuk mendeklarasi dokumen ini sebagai dokumen yang bertype HTML5, serta sebagai bagian yang menghubungkan antara HTML dengan CSS. dan bagian ini juga, berfungsi untuk mencocokan dan menyesuaikan ukuran di setiap device.

```HTML
<header class="nav">
        <div class="nav-left">
            <h2>ErrCode</h2>
        </div>

        <button class="menu-toggle" aria-label="Open menu" onclick="toggleSidebar()">
            <span></span>
            <span></span>
            <span></span>
        </button>

        <nav class="nav-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#product">Product</a>
            <a href="#contact">Contact</a>
        </nav>
    </header>
```
ini adalah bagian Navigation Bar ( Navbar ) yang berisi dengan beberapa opsi menu pilihan yang ada pada website ini. dan jika,  meng klik salah satu menu yang ada pada bagian ini, nantinya akan dibawa langsung ke halaman tersebut.

```HTML
<aside class="sidebar" id="sidebar">
        <button class="sidebar-close" aria-label="Close menu" onclick="toggleSidebar()">×</button>
        <nav class="sidebar-links">
            <a href="#home" onclick="toggleSidebar()">Home</a>
            <a href="#about" onclick="toggleSidebar()">About</a>
            <a href="#services" onclick="toggleSidebar()">Services</a>
            <a href="#product" onclick="toggleSidebar()">Product</a>
            <a href="#contact" onclick="toggleSidebar()">Contact</a>
        </nav>
    </aside>
```
ini adalah Sebagian Fitur SideBar Menu yang dimana component ini berfungsi apabila website ini dibuka di ukuran tertentu nantinya Navigation Bar yang ada pada website ini akan berubah ke samping agar menu menu yang ada pada Navigation Bar tetap rapih dan tidak berantakan.

```HTML
<section class="hero" id="home">
        <div class="hero-overlay"></div>

        <div class="hero-text">
            <span class="hero-tag">Computer Setup • Gaming • Office</span>
            <h1>The best PC setup solutions for work and entertainment.</h1>
            <p>ErrCode provides ready-to-use PC packages and custom builds that are fast, reliable, and budget-friendly.</p>
            <a class="hero-btn" href="#product">View Products</a>
        </div>
    </section>
```
ini adalah bagian Hero Section atau Homepage yang berfungsi sebagai halaman utama pada website ini.

```HTML
<section class="feature-banner">
        <div class="feature-overlay"></div>
        <div class="feature-text">
            <span class="section-tag">ErrCode Highlights</span>
            <h2>Build the optimal PC setup with the right components</h2>
            <p>We offer PC configurations for gaming, office work, and creators with warranty support and after-sales service.</p>
        </div>
    </section>
```
ini adalah bagian Feature yang berfungsi untuk memperlihatkan sedikit informasi atau kalimat pembuka atau persuasif pada user

```HTML
<section class="company-info">
        <div class="section_container">
            <span class="section-tag center">information</span>
            <h2 class="section-title">Company Profile</h2>

            <div class="table-grid">
                <div class="table-card">
                    <h3>Company Data</h3>
                    <table>
                        <tr><th>Company Name</th><td>ErrCode</td></tr>
                        <tr><th>Established</th><td>2024</td></tr>
                        <tr><th>Team Size</th><td>10 people</td></tr>
                        <tr><th>Office Location</th><td>Jakarta, Indonesia</td></tr>
                    </table>
                </div>

                <div class="table-card">
                    <h3>Project Information</h3>
                    <table>
                        <tr><th>Project Title</th><td>ErrCode Company Profile Website</td></tr>
                        <tr><th>Goal</th><td>Showcase computer setup services and PC packages</td></tr>
                        <tr><th>Platform</th><td>Responsive Website</td></tr>
                        <tr><th>Main Features</th><td>Responsive navbar, sidebar, info tables, 6 product cards</td></tr>
                    </table>
                </div>
            </div>
        </div>
    </section>
```
ini adalah bagian Tables Section yang berfungsi untuk memperlihatkan informasi - informasi mengenai perusahaan pada website ini dalam bentuk tabel.

```HTML
<section class="about" id="about">
        <div class="about-wrapper">
            <div class="about-img">
                <img src="image/about.jpg" alt="ErrCode team preparing PC setups" loading="lazy">
            </div>

            <div class="about-text">
                <span class="section-tag">about</span>
                <h2>ErrCode</h2>
                <p>ErrCode is a PC setup specialist company helping customers get ready-to-use PCs and custom builds tailored to their needs.</p>
                <p>With experience assembling and supplying PCs since 2024, we offer budget-friendly packages for office, gaming, graphic design, and productivity.</p>
            </div>
        </div>
    </section>
```
ini adalah bagian About Section yang berfungsi untuk memperlihatkan tentang atau informasi jelas dari perusahaan yang ada pada website ini 

```HTML
    <section class="service" id="services">
        <span class="section-tag center">what we do</span>

        <h2 class="section-title">Services</h2>

        <div class="service-grid">
            <div class="service-card">
                <h3>Custom PC Build</h3>
                <p>Build a tailored PC with premium components for gaming, work, or creative tasks.</p>
            </div>

            <div class="service-card">
                <h3>Office Setup</h3>
                <p>Ready-to-use computer packages and accessories designed for office productivity.</p>
            </div>

            <div class="service-card">
                <h3>Upgrade & Maintenance</h3>
                <p>Upgrade parts, optimize performance, and schedule regular service to keep your PC stable.</p>
            </div>
        </div>
    </section>
```
ini adalah bagian Services Section yang berfungsi sebagai informasi layanan dari perusahaan pada website ini


```HTML
    <section class="project" id="product">
        <h2 class="section-title">Product</h2>

        <div class="product-grid">
            <article class="product-card">
                <img src="image/kursi.jpg" alt="Gaming PC Setup" loading="lazy">
                <div class="product-content">
                    <h3>Gaming Chair</h3>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Error, fuga.</p>
                    <button>Learn More</button>
                </div>
            </article>

            <article class="product-card">
                <img src="image/keyboard.jpg" alt="Office PC Setup" loading="lazy">
                <div class="product-content">
                    <h3>Mechanical Keyboard</h3>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo, sint.</p>
                    <button>Learn More</button>
                </div>
            </article>

            <article class="product-card">
                <img src="image/headphone.jpg" alt="Creator Workstation" loading="lazy">
                <div class="product-content">
                    <h3>Headphone</h3>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Minus, tempore.</p>
                    <button>Learn More</button>
                </div>
            </article>

            <article class="product-card">
                <img src="image/monitor.jpg" alt="Streaming Setup" loading="lazy">
                <div class="product-content">
                    <h3>Monitor</h3>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Enim, deserunt.</p>
                    <button>Learn More</button>
                </div>
            </article>

            <article class="product-card">
                <img src="image/mouse.jpg" alt="Compact Mini PC" loading="lazy">
                <div class="product-content">
                    <h3>Mouse</h3>
                    <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eius, assumenda.</p>
                    <button>Learn More</button>
                </div>
            </article>

            <article class="product-card">
                <img src="image/mousepad.jpg" alt="Custom Build" loading="lazy">
                <div class="product-content">
                    <h3>Deksmat</h3>
                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ea, dignissimos.</p>
                    <button>Learn More</button>
                </div>
            </article>
        </div>
    </section>
```
ini adalah bagian Product atau Card Section yang berisi dengan produk - produk yang dijual dari perusahaan yang ada pada website ini, dan pada component ini berisi dengan 6 produk sebagai contoh awal.

```HTML
    <section class="process">
        <span class="section-tag center">advantages</span>
        <h2 class="section-title">Why Shop with ErrCode</h2>

        <div class="process-grid">
            <div class="process-step">
                <span>01</span>
                <h4>Fast Delivery</h4>
                <p>We prepare and ship your PC setup quickly so you can start using it without delay.</p>
            </div>

             <div class="process-step">
                <span>02</span>
                <h4>Quality Components</h4>
                <p>We use trusted brand components to ensure reliable performance for daily use.</p>
            </div>

             <div class="process-step">
                <span>03</span>
                <h4>Support & Warranty</h4>
                <p>Enjoy after-sales support and warranty coverage for your PC setup.</p>
            </div>
        </div>
    </section>
```
ini adalah bagian Process yang berfungsi untuk memperlihatkan informasi proses apabila user membeli di website ini serta bagian ini berfungsi untuk memperlihstkan keunggulan apabila user berbenlanja disini 

```HTML
<section class="testimonial">
        <div class="testimonial-inner">
            <p>“Setup PC cepat, komponen sesuai, dan performa stabil. ErrCode benar-benar mengerti kebutuhan gaming dan kerja kami.”</p>
            <h4>— Pelanggan Set Up PC</h4>
        </div>
    </section>
```
ini adalah bagian Testimonial Section yang berfungsi untuk memperlihatkan informasi mengenai testimoni atau review dari user yang pernah berbelanja di website ini.

```HTML
    <section class="contact" id="contact">
        <span class="section-tag center">contact us</span>
        <h2 class="section-title">Tell Us Your PC Needs</h2>

        <form class="contact-form">
            <input type="text" name="name" placeholder="Name" autocomplete="name" required>
            <input type="email" name="email" placeholder="Email" autocomplete="email" required>
            <textarea name="message" placeholder="Describe your PC setup needs, usage, and budget"></textarea>
            <button type="submit">Send</button>
        </form>
    </section>
```
ini adalah bagian Contact Us yang berfungsi untuk user agar bisa berkonsultasi atau menghubungi ke perusahaan yang ada pada website ini. 

```HTML
    <footer>
        <div class="section_container footer_container">
            <div class="footer_col">
                <a href="#home" class="footer_logo">
                    <h1>ErrCode</h1>
                </a>
                <p class="footer_desc">ErrCode menyediakan solusi set up komputer custom dan paket PC siap pakai untuk gaming, kerja, dan kantor.</p>
            </div>

            <div class="footer_col">
                <h4>Navigasi</h4>
                <ul class="footer_links">
                    <li><a href="#about">About</a></li>
                    <li><a href="#services">Services</a></li>
                    <li><a href="#product">Product</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
            </div>

            <div class="footer_col">
                <h4>Layanan</h4>
                <ul class="footer_links">
                    <li><a href="#services">Custom PC Build</a></li>
                    <li><a href="#services">Office Setup</a></li>
                    <li><a href="#services">Upgrade & Maintenance</a></li>
                </ul>
            </div>

            <div class="footer_col">
                <h4>Social Media</h4>
                <ul class="footer_links">
                    <li><a href="#">Instagram</a></li>
                    <li><a href="#">YouTube</a></li>
                    <li><a href="#">Facebook</a></li>
                    <li><a href="#">LinkedIn</a></li>
                </ul>
            </div>
        </div>

        <div class="footer_bar">
            &copy; 2026 ErrCode. All rights reserved.
        </div>
    </footer>
    <script src="script.js"></script>
</body>
</html>
```
dan yang terakhir pada Code HTML ini adalah Footer yang dimana bagian ini berisi dengan informasi - informasi singkat seperti sosial media, menu, dll. dan bagian ini juga berfungsi sebagai penutup pada website ini.


## Penjelasan CSS 

```CSS
@import url("https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap");

:root {
    --bg: #fafafa;
    --surface: #ffffff;
    --text: #121212;
    --muted: #4b4b4b;
    --border: rgba(0, 0, 0, 0.12);
    --accent: #c2a36b;
    --accent-ink: #2b2417;
    --shadow: 0 14px 35px rgba(0, 0, 0, 0.12);
    --maxw: 1100px;
    --radius: 8px;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
}

body {
    font-family: "Poppins", system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
    background: var(--bg);
    color: var(--text);
    line-height: 1.7;
    overflow-x: hidden;
}

img {
    display: block;
    max-width: 100%;
}

section {
    padding: 78px 70px;
    scroll-margin-top: 90px;
}

.section_container {
    max-width: var(--maxw);
    margin: 0 auto;
}
```
bagian ini berfungsi untuk mengatur dan menyesuaikan wadah awal pada html. dan bagian ini juga berisi dengan berbagai macam warna yang nantinya akan digunakan, ukuran wadah website, style font teks, layout dari bagian halaman, dan ukuran gambar.

```CSS
.nav {
    position: sticky;
    top: 0;
    z-index: 1000;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 18px 70px;
    background: var(--surface);
    border-bottom: 1px solid var(--border);
}

.nav h2 {
    font-size: 20px;
    letter-spacing: 1px;
}

.nav-links {
    display: flex;
    align-items: center;
}

.nav-links a {
    margin-left: 28px;
    text-decoration: none;
    color: #2d2d2d;
    font-size: 14px;
    position: relative;
    display: inline-block;
}

.nav-links a::after {
    content: "";
    position: absolute;
    left: 0;
    bottom: -4px;
    width: 0%;
    height: 1px;
    background: var(--accent);
    transition: width 0.3s ease;
}

.nav-links a:hover::after {
    width: 100%;
}
```
bagian ini berfungsi untuk mengatur dan menyesuaikan layout, warna, ukuran, dan jarak pada bagian Navigation Bar .

```CSS
.menu-toggle {
    display: none;
    width: 40px;
    height: 34px;
    border: none;
    background: transparent;
    cursor: pointer;
    flex-direction: column;
    justify-content: space-between;
    padding: 0;
}

.menu-toggle span {
    display: block;
    width: 100%;
    height: 3px;
    background: var(--text);
    border-radius: 999px;
}

.sidebar {
    position: fixed;
    inset: 0 0 0 auto;
    width: min(280px, 80vw);
    height: 100vh;
    background: var(--surface);
    box-shadow: -12px 0 40px rgba(0,0,0,0.12);
    transform: translateX(100%);
    transition: transform 0.3s ease;
    z-index: 1500;
    padding: 28px 24px;
}

.sidebar.open {
    transform: translateX(0);
}

.sidebar-close {
    display: block;
    margin-left: auto;
    font-size: 28px;
    color: var(--text);
    background: transparent;
    border: none;
    cursor: pointer;
}

.sidebar-links {
    margin-top: 36px;
    display: grid;
    gap: 18px;
}

.sidebar-links a {
    color: var(--text);
    text-decoration: none;
    font-size: 16px;
    font-weight: 500;
}
```
bagian ini adalah bagian yang berfungsi untuk mengatur dan menyesuaikan layout, warna, ukuran, dan jarak pada bagian fitur SideBarMenu.

```CSS
.hero {
    position: relative;
    min-height: 92vh;
    background: url("image/hero\ bg.jpg") center / cover no-repeat;
    display: flex;
    align-items: center;
    padding: 0 90px;
}

.hero-overlay {
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.35);
}

.hero-text {
    position: relative;
    z-index: 2;
    background: rgba(255, 255, 255, 0.93);
    padding: 50px;
    max-width: 520px;
    border-radius: var(--radius);
}

.hero-tag {
    font-size: 13px;
    letter-spacing: 1px;
    color: #8a7a55;
    text-transform: uppercase;
}

.hero-text h1 {
    font-size: 42px;
    line-height: 1.15;
    font-weight: 600;
    margin: 10px 0 14px;
}

.hero-text p {
    font-size: 15px;
    color: var(--muted);
    max-width: 460px;
}

.hero-btn {
    margin-top: 30px;
    padding: 14px 28px;
    border: none;
    background: #000;
    color: #fff;
    font-size: 14px;
    letter-spacing: 0.5px;
    cursor: pointer;
    transition: 0.3s;
    text-decoration: none;
    display: inline-block;
    border-radius: 999px;
}

.hero-btn:hover {
    background: var(--accent);
    color: var(--accent-ink);
    transform: translateY(-2px);
}
```
pada bagian ini berfungsi untuk mengatur, menyesuaikan serta meng kustomisasi layout, warna, ukuran element, bentuk element, dan jarak pada bagian Hero Section atau Homepage.

```CSS
.feature-banner {
    position: relative;
    padding: 90px 24px;
    background: linear-gradient(135deg, rgba(17, 25, 36, 0.85), rgba(43, 30, 23, 0.6)), url("image/feature.jpg") center / cover no-repeat;
    color: #fff;
}

.feature-overlay {
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.28);
}

.feature-text {
    position: relative;
    max-width: 720px;
    margin: 0 auto;
}

.feature-text h2 {
    font-size: clamp(2rem, 4vw, 3rem);
    line-height: 1.05;
    margin: 20px 0 12px;
}

.feature-text p {
    color: rgba(255,255,255,0.92);
    max-width: 680px;
    font-size: 1rem;
}
```
pada bagian ini berfungsi untuk mengatur, menyesuaikan serta meng kustomisasi layout, warna, ukuran element, bentuk element, dan jarak pada bagian Feature Section.

```CSS
.company-info {
    background: var(--surface);
}

.table-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 24px;
    margin-top: 40px;
}

.table-card {
    background: #fff;
    padding: 30px;
    border-radius: var(--radius);
    box-shadow: var(--shadow);
}

.table-card h3 {
    margin-bottom: 20px;
    font-size: 20px;
}

.table-card table {
    width: 100%;
    border-collapse: collapse;
}

.table-card th,
.table-card td {
    padding: 12px 0;
    color: var(--muted);
    text-align: left;
    vertical-align: top;
}

.table-card th {
    width: 160px;
    font-weight: 600;
    color: var(--text);
}

.table-card tr + tr th,
.table-card tr + tr td {
    border-top: 1px solid rgba(0,0,0,0.06);
}

.section-tag {
    font-size: 13px;
    letter-spacing: 1px;
    text-transform: uppercase;
    color: var(--accent);
    font-weight: 500;
}

.section-tag.center {
    display: block;
    text-align: center;
    margin-bottom: 10px;
}

.section-title {
    text-align: center;
    font-size: 32px;
    font-weight: 600;
    margin-bottom: 50px;
}
```
pada bagian ini berfungsi untuk mengatur, menyesuaikan serta meng kustomisasi layout, warna, ukuran element, bentuk element, dan jarak pada bagian Tables Section.

```CSS
.about {
    background: var(--surface);
}

.about-wrapper {
    display: flex;
    gap: 70px;
    align-items: center;
    max-width: var(--maxw);
    margin: 0 auto;
}

.about-img img {
    width: min(460px, 100%);
    height: 460px;
    object-fit: cover;
    border-radius: var(--radius);
}

.about-text h2 {
    font-size: 34px;
    font-weight: 600;
    margin: 10px 0 25px;
}

.about-text p {
    font-size: 15px;
    color: var(--muted);
    margin-bottom: 18px;
    max-width: 520px;
}
```
pada bagian ini berfungsi untuk mengatur, menyesuaikan serta meng kustomisasi layout, warna, ukuran element, bentuk element, dan jarak pada bagian About Section.

```CSS
.service {
    background: #f4f1ec;
}

.service-grid {
    max-width: var(--maxw);
    margin: 0 auto;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 40px;
}

.service-card {
    background: var(--surface);
    padding: 40px 35px;
    box-shadow: var(--shadow);
    border-radius: var(--radius);
    transition: transform 0.3s ease;
}

.service-card h3 {
    font-size: 18px;
    font-weight: 600;
    margin-bottom: 10px;
}

.service-card p {
    font-size: 14px;
    color: #555;
}

.service-card:hover {
    transform: translateY(-6px);
}
```
pada bagian ini berfungsi untuk mengatur, menyesuaikan serta meng kustomisasi layout, warna, ukuran element, bentuk element, dan jarak pada bagian Service Section.


```CSS
.product {
    background: var(--surface);
}

.product-grid {
    max-width: var(--maxw);
    margin: 0 auto;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
}

.product-card {
    background: #fff;
    border-radius: var(--radius);
    overflow: hidden;
    box-shadow: var(--shadow);
    display: flex;
    flex-direction: column;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.product-card img {
    width: 100%;
    height: 210px;
    object-fit: cover;
    display: block;
}

.product-content {
    padding: 26px;
    display: flex;
    flex-direction: column;
    gap: 18px;
    flex: 1;
}

.product-content h3 {
    font-size: 20px;
    margin-bottom: 8px;
}

.product-content p {
    color: var(--muted);
    line-height: 1.75;
    flex: 1;
}

.product-content button {
    align-self: start;
    padding: 12px 24px;
    border: 1px solid var(--text);
    background: transparent;
    color: var(--text);
    font-weight: 600;
    border-radius: 999px;
    cursor: pointer;
    transition: 0.3s ease;
}

.product-content button:hover {
    background: var(--accent);
    color: var(--accent-ink);
    transform: translateY(-2px);
}

.product-card:hover {
    transform: translateY(-6px);
}
```
pada bagian ini berfungsi untuk mengatur, menyesuaikan serta meng kustomisasi layout, warna, ukuran element, bentuk element, dan jarak pada bagian Product Section.

```CSS
.process {
    background: #f7f7f7;
}

.process-grid {
    max-width: var(--maxw);
    margin: 0 auto;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 45px;
}

.process-step {
    background: var(--surface);
    padding: 40px;
    box-shadow: var(--shadow);
    border-radius: var(--radius);
    transition: transform 0.3s ease;
}

.process-step span {
    font-size: 34px;
    color: var(--accent);
    margin-bottom: 20px;
    display: block;
}

.process-step h4 {
    font-size: 20px;
    font-weight: 600;
    margin-bottom: 15px;
}

.process-step p {
    font-size: 14px;
    color: #555;
}

.process-step:hover {
    transform: translateY(-6px);
}
```
pada bagian ini berfungsi untuk mengatur, menyesuaikan serta meng kustomisasi layout, warna, ukuran element, bentuk element, dan jarak pada bagian Process Section.

```CSS
.testimonial {
    background: #101010;
    color: #fff;
    padding: 100px 80px;
}

.testimonial-inner {
    max-width: 720px;
    margin: auto;
    text-align: center;
}

.testimonial-inner p {
    font-size: 20px;
    margin-bottom: 30px;
}

.testimonial-inner h4 {
    font-size: 14px;
    letter-spacing: 1px;
    opacity: 0.8;
}
```
pada bagian ini berfungsi untuk mengatur, menyesuaikan serta meng kustomisasi layout, warna, ukuran element, bentuk element, dan jarak pada bagian Testimonials Section.

```CSS
.contact {
    background: #f4f4f4;
}

.contact-form {
    max-width: 520px;
    margin: auto;
    display: flex;
    flex-direction: column;
}

.contact-form input,
.contact-form textarea {
    margin-bottom: 18px;
    padding: 14px;
    font-size: 14px;
    border: 1px solid rgba(0, 0, 0, 0.18);
    border-radius: 10px;
    outline: none;
}

.contact-form input:focus,
.contact-form textarea:focus {
    border-color: var(--accent);
}

.contact-form textarea {
    min-height: 130px;
    resize: vertical;
}

.contact-form button {
    padding: 14px;
    background: #000;
    color: #fff;
    border: none;
    cursor: pointer;
    transition: 0.3s;
    border-radius: 999px;
}

.contact-form button:hover {
    background: var(--accent);
    color: var(--accent-ink);
}
```
pada bagian ini berfungsi untuk mengatur, menyesuaikan serta meng kustomisasi layout, warna, ukuran element, bentuk element, dan jarak pada bagian Contact Section.

```CSS
footer {
    background: #0f0f0f;
    margin-top: 3rem;
    color: rgba(255, 255, 255, 0.92);
}

.footer_container {
    padding: 4rem 70px 2rem;
    display: grid;
    gap: 2rem;
    grid-template-columns: 1.3fr 1fr 1fr 1fr;
    align-items: start;
}

.footer_col {
    font-size: 1rem;
    font-weight: 600;
}

.footer_logo {
    text-decoration: none;
}

.footer_logo h1 {
    color: rgba(255, 255, 255, 0.98);
    font-size: 24px;
    letter-spacing: 1px;
}

.footer_desc {
    margin-top: 12px;
    font-weight: 400;
    color: rgba(255, 255, 255, 0.75);
    max-width: 36ch;
}

.footer_links {
    margin-top: 1rem;
    display: grid;
    gap: 0.75rem;
    list-style: none;
}

.footer_links a {
    font-size: 0.95rem;
    font-weight: 500;
    color: rgba(255, 255, 255, 0.75);
    text-decoration: none;
}

.footer_links a:hover {
    color: var(--accent);
}

.footer_bar {
    padding: 1rem 70px;
    font-size: 0.95rem;
    text-align: center;
    border-top: 1px solid rgba(255, 255, 255, 0.14);
    color: rgba(255, 255, 255, 0.7);
}
```
pada bagian ini berfungsi untuk mengatur, menyesuaikan serta meng kustomisasi layout, warna, ukuran element, bentuk element, dan jarak pada bagian footer Section.

```CSS
@media (max-width: 980px) {
    .nav {
        padding: 16px 24px;
        gap: 12px;
        flex-wrap: wrap;
    }

    .nav-links {
        display: none;
    }

    .menu-toggle {
        display: inline-flex;
    }

    .nav-links a {
        margin: 0 18px 0 0;
    }

    section {
        padding: 64px 24px;
    }

    .hero {
        padding: 0 24px;
    }

    .hero-text {
        padding: 34px;
    }

    .hero-text h1 {
        font-size: 34px;
    }

    .about-wrapper {
        flex-direction: column;
        gap: 28px;
        align-items: start;
    }

    .service-grid,
    .process-grid,
    .product-grid,
    .table-grid {
        grid-template-columns: 1fr;
    }

    .testimonial {
        padding: 80px 24px;
    }

    .footer_container {
        padding: 3rem 24px 2rem;
        grid-template-columns: 1fr 1fr;
    }

    .footer_bar {
        padding: 1rem 24px;
    }
}

@media (max-width: 520px) {
    .project-grid {
        grid-template-columns: 1fr;
    }

    .hero-text h1 {
        font-size: 30px;
    }
}
```
pada bagian ini berfungsi untuk mengatur dan menyesuaikan ukuran website agar bisa dibuka pada device apa saja dan pada ukuran pixel tertentu. pada bagian ini terdapat ukuran [980px] dan [520px] yang dimana ukuran ini sebagai penanda atau batas apabila website dibuka diukuran ini atau lebih kecil daripada ukuran ini maka nantinya wesbite akan menyesuaikan ukuran dan bentuk sesuai dengan ukuran yang dibuka oleh user.

## Penjelasan Javascript 

```Javascript
function toggleSidebar() {
    const sidebar = document.getElementById("sidebar");
    sidebar.classList.toggle("open");
}
```
bagian ini berfungsi untuk memberikan function pada fitur SideBarMenu yang dimana ketika website dibuka diukuran tertentu nantinya SideBarMenu ini akan secara otomatis menutup atau mengubah Navigation Bar menjadi icon garis 3 yang berisi dengan menu - menu yang ada pada Navigation Bar.

```Javascript 
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', event => {
            const targetId = link.getAttribute('href');
            const target = document.querySelector(targetId);
            if (target) {
                event.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                const sidebar = document.getElementById('sidebar');
                if (sidebar && sidebar.classList.contains('open')) {
                    sidebar.classList.remove('open');
                }
            }
        });
    });
}
```
bagian ini berfungsi untuk memberikan animasi scroll yang halus pada website.

```Javascript
function createToast(message) {
    const toast = document.createElement('div');
    toast.textContent = message;
    Object.assign(toast.style, {
        position: 'fixed',
        right: '24px',
        bottom: '24px',
        padding: '14px 18px',
        background: 'rgba(17, 25, 36, 0.94)',
        color: '#fff',
        borderRadius: '12px',
        boxShadow: '0 16px 38px rgba(0,0,0,0.16)',
        zIndex: '2000',
        opacity: '0',
        transition: 'opacity 0.3s ease, transform 0.3s ease',
        transform: 'translateY(10px)',
        fontSize: '14px',
    });
    document.body.appendChild(toast);
    requestAnimationFrame(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateY(0)';
    });
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(10px)';
        toast.addEventListener('transitionend', () => toast.remove(), { once: true });
    }, 2200);
}

```
bagian ini berfungsi untuk menampilkan notifikasi singkat apabila meng klik produt yang nantinya akan muncul di pojok kanan bawah

```Javascript
function initScrollTopButton() {
    const button = document.createElement('button');
    button.textContent = '↑';
    Object.assign(button.style, {
        position: 'fixed',
        right: '24px',
        bottom: '88px',
        width: '44px',
        height: '44px',
        borderRadius: '50%',
        border: 'none',
        background: '#000',
        color: '#fff',
        cursor: 'pointer',
        opacity: '0',
        visibility: 'hidden',
        transition: 'opacity 0.25s ease, visibility 0.25s ease',
        zIndex: '2000',
    });
    button.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    document.body.appendChild(button);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            button.style.opacity = '1';
            button.style.visibility = 'visible';
        } else {
            button.style.opacity = '0';
            button.style.visibility = 'hidden';
        }
    });
}
```
bagian ini berfungsi untuk menampilkan logo panah keatas apabila user meng scroll halaman website kebawah. nantinya ketika usre meng klik logo tanda panah ke atas tersebut maka nantinya user akan dibawa kembali ke halaman utama website.

```Javascript
document.addEventListener('DOMContentLoaded', () => {
    initSmoothScroll();
    initProductButtons();
    initSectionHighlight();
    initScrollTopButton();
});

```
bagian ini berfungsi untuk menjalankan seluruh fitur interaktif website secara serentak, namun hanya ketika struktur halaman web telah selesai dimuat sepenuhnya oleh browser.
