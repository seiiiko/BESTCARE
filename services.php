<?php include 'header.html'; ?>

<main>
    <div class="container page-section">
        <h2 style="text-align: center;">Find the Best Caregiver for You</h2>
        <div class="services-layout">
            <aside class="filters">
                <div class="filter-group">
                    <h3>Search by Name/Expertise</h3>
                    <input type="text" id="search-input" placeholder="e.g., Nadia, Stroke, Autism...">
                </div>

                <div class="filter-group">
                    <h3>Patient's Category</h3>
                    <label><input type="checkbox" class="filter-checkbox" name="category" value="Elderly"> Elderly</label>
                    <label><input type="checkbox" class="filter-checkbox" name="category" value="Children"> Children</label>
                    <label><input type="checkbox" class="filter-checkbox" name="category" value="Disabled"> Disabled</label>
                    <label><input type="checkbox" class="filter-checkbox" name="category" value="Recovery"> Recovery</label>
                </div>
                
                <div class="filter-group">
                    <h3>Caregiver's Gender</h3>
                    <label><input type="checkbox" class="filter-checkbox" name="gender" value="Male"> Male</label>
                    <label><input type="checkbox" class="filter-checkbox" name="gender" value="Female"> Female</label>
                </div>
                
                <div class="filter-group">
                    <h3>Tiers</h3>
                    <label><input type="checkbox" class="filter-checkbox" name="level" value="S"> Tier S</label>
                    <label><input type="checkbox" class="filter-checkbox" name="level" value="A"> Tier A</label>
                    <label><input type="checkbox" class="filter-checkbox" name="level" value="B"> Tier B</label>
                    <label><input type="checkbox" class="filter-checkbox" name="level" value="C"> Tier C</label>
                    <label><input type="checkbox" class="filter-checkbox" name="level" value="D"> Tier D</label>
                </div>
            </aside>
            <section class="results">
                <div id="caregiver-list">
                    </div>
            </section>
        </div>
    </div>
</main>

<?php include 'footer.html'; ?>