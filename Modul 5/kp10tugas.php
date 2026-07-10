<?php
$ukuran_baju = "M"; // Silakan ganti nilai ini dengan "S", "M", "L", atau "XL"

switch ($ukuran_baju) {
    case "S":
        echo "Ukuran baju Anda adalah Small (Kecil).";
        break;
        
    case "M":
        echo "Ukuran baju Anda adalah Medium (Sedang).";
        break;
        
    case "L":
        echo "Ukuran baju Anda adalah Large (Besar).";
        break;
        
    case "XL":
        echo "Ukuran baju Anda adalah Xtra Large (Sangat Besar).";
        break;
        
    default:
        echo "Ukuran baju tidak tersedia.";
        break;
}
?>