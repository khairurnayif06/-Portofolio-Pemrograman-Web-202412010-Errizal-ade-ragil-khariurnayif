document.addEventListener('DOMContentLoaded', function () {
  const intro = document.querySelector('.intro');
  const currentYear = new Date().getFullYear();
  intro.textContent += ` Tugas dibuat pada tahun ${currentYear}.`;
  console.log('JavaScript untuk Praktikum CSS berhasil dijalankan.');
});
