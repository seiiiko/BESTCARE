<?php include 'header.html'; ?>

<main>
    <div class="container page-section">
        <div class="form-container">
            <h2>Service Booking Form</h2>
            <p>Please fill in the details below. Our team will contact you shortly for further confirmation.</p>
            <br>
            <form action="kirim-order.php" method="POST">
                <div class="form-group">
                     <label for="nama_user">User's Full Name</label>
                     <input type="text" id="nama_user" name="nama_user" required>
                </div>

                <div class="form-group">
                      <label for="nama_pasien">Patient Name</label>
                      <input type="text" id="nama_pasien" name="nama_pasien" required>
                </div>
                <div class="form-group">
                    <label for="telepon">Active WhatsApp Number</label>
                    <input type="tel" id="telepon" name="telepon" required>
                </div>
                <div class="form-group">
                    <label for="kategori">Patient Category</label>
                    <select id="kategori" name="kategori" required>
                        <option value="Lansia">Elderly</option>
                        <option value="Anak-anak">Children</option>
                        <option value="Disabilitas">Disabled</option>
                        <option value="Pemulihan">Recovery</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="penyakit">Specific Conditions/Illnesses (if any)</label>
                    <input type="text" id="penyakit" name="penyakit" placeholder="Example: Stroke, Diabetes, Post-Surgery Recovery">
                </div>
                <div class="form-group">
                    <label for="catatan">Additional Notes</label>
                    <textarea id="catatan" name="catatan" placeholder="Describe the patient's specific needs or any special requests here.">
                    </textarea>
                </div>
                <button type="submit" class="submit-btn">Place Order</button>
            </form>
        </div>
    </div>
</main>

<?php include 'footer.html'; ?>