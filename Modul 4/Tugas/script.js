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

function updateClock() {
  const now = new Date();
  const opsiTanggal = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  const tanggalStr = now.toLocaleDateString('id-ID', opsiTanggal);
  const jamStr = now.toLocaleTimeString('id-ID');
  document.getElementById('clock').innerText = tanggalStr + " | " + jamStr;
}
updateClock();
setInterval(updateClock, 1000);

function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString('id-ID');
}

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

function pilihProduk(index) {
  activeProductIndex = index;
  activeImageIndex = 0;
  renderMainDisplay();
  renderProductList();
}

function renderMainDisplay() {
  const produk = produkList[activeProductIndex];
  document.getElementById('slideImage').src = produk.gambar[activeImageIndex];
  document.getElementById('productName').innerText = produk.nama;
  document.getElementById('productPrice').innerText = formatRupiah(produk.harga);
  document.getElementById('slideCounter').innerText =
    (activeImageIndex + 1) + " / " + produk.gambar.length;
}

function nextImage() {
  const produk = produkList[activeProductIndex];
  activeImageIndex = (activeImageIndex + 1) % produk.gambar.length;
  renderMainDisplay();
}

function prevImage() {
  const produk = produkList[activeProductIndex];
  activeImageIndex = (activeImageIndex - 1 + produk.gambar.length) % produk.gambar.length;
  renderMainDisplay();
}

function generateOrderId() {
  const angkaAcak = Math.floor(10000 + Math.random() * 90000); 
  return "INV-" + angkaAcak;
}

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