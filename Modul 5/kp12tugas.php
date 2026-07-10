<?php
// Membuat fungsi sapa dengan urutan parameter yang benar saat dicetak
function sapa($nama, $waktu) {
    // Mengubah posisi agar $waktu muncul sebelum $nama
    echo "Selamat " . $waktu . ", " . $nama . "!";
}

// Memanggil fungsi sapa
sapa("Budi", "Selamat Pagi"); 
?>