<?php
// Membuat sebuah indexed array berisi daftar nama teman sekelas
$teman_sekelas = ["Rian", "Siti Aminah", "Budi Santoso", "Dewi Lestari", "Fahmi"];

echo "<h3>Daftar Nama Teman Sekelas:</h3>";

// Menampilkan semua elemen array menggunakan foreach
foreach ($teman_sekelas as $nama) {
    echo "Nama: " . $nama . "<br>";
}
?>