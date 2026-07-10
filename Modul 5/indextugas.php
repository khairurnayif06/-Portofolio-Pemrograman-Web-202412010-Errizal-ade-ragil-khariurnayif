<?php
$name = '';
$email = '';
$message = '';
$errors = [];
$successMessage = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = trim($_POST['name'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $message = trim($_POST['message'] ?? '');

    if ($name === '') {
        $errors[] = 'Nama Lengkap tidak boleh kosong.';
    }
    if ($email === '') {
        $errors[] = 'Alamat Email tidak boleh kosong.';
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = 'Alamat Email tidak valid.';
    }
    if ($message === '') {
        $errors[] = 'Pesan/Komentar tidak boleh kosong.';
    }

    if (empty($errors)) {
        $successMessage = 'Terima kasih, pesan Anda telah dikirim.';
        $name = htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
        $email = htmlspecialchars($email, ENT_QUOTES, 'UTF-8');
        $message = htmlspecialchars($message, ENT_QUOTES, 'UTF-8');
    }
}
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Buku Tamu Digital STITEK Bontang</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <header>
            <h1>Buku Tamu Digital STITEK Bontang</h1>
            <p>Silakan isi data tamu dan kirim pesan Anda</p>
        </header>

        <section class="card form-card">
            <h2>Form Buku Tamu</h2>

            <?php if (!empty($errors)): ?>
                <div class="alert alert-error">
                    <h3>Terjadi kesalahan:</h3>
                    <ul>
                        <?php foreach ($errors as $error): ?>
                            <li><?php echo htmlspecialchars($error, ENT_QUOTES, 'UTF-8'); ?></li>
                        <?php endforeach; ?>
                    </ul>
                </div>
            <?php endif; ?>

            <?php if ($successMessage): ?>
                <div class="alert alert-success">
                    <?php echo $successMessage; ?>
                </div>
            <?php endif; ?>

            <form method="post" action="<?php echo htmlspecialchars($_SERVER['PHP_SELF'], ENT_QUOTES, 'UTF-8'); ?>">
                <label for="name">Nama Lengkap</label>
                <input type="text" id="name" name="name" value="<?php echo htmlspecialchars($name, ENT_QUOTES, 'UTF-8'); ?>" placeholder="Masukkan nama lengkap">

                <label for="email">Alamat Email</label>
                <input type="email" id="email" name="email" value="<?php echo htmlspecialchars($email, ENT_QUOTES, 'UTF-8'); ?>" placeholder="contoh@domain.com">

                <label for="message">Pesan / Komentar</label>
                <textarea id="message" name="message" rows="5" placeholder="Tulis pesan Anda di sini..."><?php echo htmlspecialchars($message, ENT_QUOTES, 'UTF-8'); ?></textarea>

                <button type="submit">Kirim Pesan</button>
            </form>
        </section>

        <?php if ($successMessage): ?>
            <section class="card result-card">
                <h2>Data yang Dikirim</h2>
                <div class="result-item"><span>Nama Lengkap:</span> <?php echo $name; ?></div>
                <div class="result-item"><span>Alamat Email:</span> <?php echo $email; ?></div>
                <div class="result-item"><span>Pesan:</span> <?php echo nl2br($message); ?></div>
            </section>
        <?php endif; ?>
    </div>
</body>
</html>
