<?php 
include 'koneksi.php'; 

if (!isset($_GET['id']) || empty($_GET['id'])) {
    die("Error: ID karyawan tidak ditemukan di URL.");
}

$id = (int)$_GET['id']; 

$sql = "SELECT * FROM karyawan WHERE id = $id"; 
$result = $conn->query($sql); 

if ($result && $result->num_rows > 0) {
    $db_row = $result->fetch_assoc(); 
    // Memaksa semua key menjadi huruf kecil
    $row = array_change_key_case($db_row, CASE_LOWER);
} else {
    die("Error: Data karyawan dengan ID tersebut tidak ditemukan.");
}
?> 
<!DOCTYPE html> 
<html> 
<head> 
    <title>Edit Karyawan</title> 
</head> 
<body> 
    <h2>Form Edit Data Karyawan</h2> 
    
    <form action="proses_edit.php" method="post"> 
        <input type="hidden" name="id" value="<?php echo htmlspecialchars($row['id'] ?? ''); ?>"> 
        
        <label>Nama:</label><br>
        <input type="text" name="nama" value="<?php echo htmlspecialchars($row['nama'] ?? ''); ?>" required><br><br> 
        
        <label>Jabatan:</label><br>
        <input type="text" name="jabatan" value="<?php echo htmlspecialchars($row['jabatan'] ?? ''); ?>" required><br><br> 
        
        <label>Email:</label><br>
        <input type="email" name="email" value="<?php echo htmlspecialchars($row['email'] ?? ''); ?>" required><br><br> 
        
        <input type="submit" value="Update"> 
    </form> 
</body> 
</html>