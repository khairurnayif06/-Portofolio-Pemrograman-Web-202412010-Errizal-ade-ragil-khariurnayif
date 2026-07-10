<?php 
include 'koneksi.php'; 

// 1. Pastikan data ID dikirim dan tidak kosong
if (!isset($_POST['id']) || empty($_POST['id'])) {
    die("Error: Tidak ada ID data yang diproses untuk update.");
}

// Mengambil data dari form 
$id      = (int)$_POST['id']; // Dipaksa menjadi tipe integer agar aman
$nama    = $_POST['nama']; 
$jabatan = $_POST['jabatan']; 
$email   = $_POST['email']; 
 
// 2. Query untuk memperbarui data (menggunakan string yang aman)
$sql = "UPDATE karyawan SET 
        nama = '$nama', 
        jabatan = '$jabatan', 
        email = '$email' 
        WHERE id = $id"; 
 
// 3. Eksekusi query
if ($conn->query($sql) === TRUE) { 
    header("Location: index.php"); 
    exit(); 
} else { 
    echo "Error updating record: " . $conn->error; 
} 

$conn->close(); 
?>