<?php

// For "order success" page
function display_result_page($title, $message, $image_src, $is_success) {
    ob_start();
    include 'header.html';
    $header_content = ob_get_clean();

    ob_start();
    include 'footer.html';
    $footer_content = ob_get_clean();

    echo $header_content;
    ?>
    <main>
        <div class="thankyou-page">
            <div class="thankyou-container">
                <div class="thankyou-image">
                    <img src="<?= $image_src ?>" alt="Ilustrasi">
                </div>
                <div class="thankyou-text">
                    <h2><?= $title ?></h2>
                    <p><?= $message ?></p>
                    <br>
                    <?php if ($is_success): ?>
                        <a href="index.php">Back to Main Menu</a>
                    <?php else: ?>
                        <a href="order.php">Back to Ordering Form</a>
                    <?php endif; ?>
                </div>
            </div>
        </div>
    </main>
    <?php
    echo $footer_content;
}

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $nama_user = strip_tags(trim($_POST["nama_user"]));
    $nama_pasien = strip_tags(trim($_POST["nama_pasien"]));
    $telepon = strip_tags(trim($_POST["telepon"]));
    $kategori = strip_tags(trim($_POST["kategori"]));
    $penyakit = strip_tags(trim($_POST["penyakit"])) ?: "-";
    $catatan = strip_tags(trim($_POST["catatan"])) ?: "-";

    $title = "Thank You, $nama_user!";
    $message = "Your request has been successfully received. Our team will contact you shortly via the phone number $telepon for further confirmation.";
    $image = 'assets/img/checklist.jpg';

    display_result_page($title, $message, $image, true);
} else {
    header("Location: order.php");
    exit;
}
?>
