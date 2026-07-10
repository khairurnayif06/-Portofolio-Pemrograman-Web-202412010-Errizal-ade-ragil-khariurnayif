<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Belajar Superglobals PHP (GET)</title>
</head>
<body>

    <h2>Form Method GET</h2>

    <form action="" method="GET">
        <label for="nama">Nama:</label>
        <input type="text" id="nama" name="nama" required>
        <input type="submit" value="Kirim">
    </form>

    <hr>

    <?php
    if (isset($_GET['nama']) && !empty($_GET['nama'])) {
        $nama = htmlspecialchars(trim($_GET['nama']));
        echo "<h3>Hasil:</h3>";
        echo "Halo, <strong>$nama</strong>!";
    }
    ?>

</body>
</html>