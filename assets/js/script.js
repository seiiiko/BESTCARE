document.addEventListener("DOMContentLoaded", () => {
  // === FITUR 1: HERO SLIDER ===
  const heroSlider = document.querySelector(".hero-slider");
  if (heroSlider) {
    const slides = document.querySelectorAll(".hero-slide");
    let currentSlide = 0;

    const showSlide = (n) => {
      slides.forEach((slide) => slide.classList.remove("active"));
      slides[n].classList.add("active");
    };

    const nextSlide = () => {
      currentSlide = (currentSlide + 1) % slides.length;
      showSlide(currentSlide);
    };

    // Change picture every 5 seconds
    showSlide(currentSlide);
    setInterval(nextSlide, 5000);
  }

  // AUDIO READER
  const audioButton = document.getElementById("audio-toggle");
  let isAudioEnabled = false;

  const speak = (text) => {
    if (!isAudioEnabled) return;
    speechSynthesis.cancel(); // Stop any ongoing speech
    const utterance = new SpeechSynthesisUtterance(text);
    speechSynthesis.speak(utterance);
  };

  if (audioButton) {
    audioButton.addEventListener("click", () => {
      isAudioEnabled = !isAudioEnabled;
      audioButton.classList.toggle("active", isAudioEnabled);
      if (isAudioEnabled) {
        const pageTitle = document.title.split("-")[0].trim();
        speak(`Anda berada di halaman ${pageTitle}.`);
      } else {
        speechSynthesis.cancel();
      }
    });
  }

  // PYRAMID TOGGLER
  const pyramidLevels = document.querySelectorAll(".pyramid-level");
  pyramidLevels.forEach((level) => {
    level.addEventListener("click", () => {
      document
        .querySelectorAll(".pyramid-description.visible")
        .forEach((desc) => {
          if (desc !== level.nextElementSibling) {
            desc.classList.remove("visible");
          }
        });
      const description = level.nextElementSibling;
      if (
        description &&
        description.classList.contains("pyramid-description")
      ) {
        description.classList.toggle("visible");
        if (description.classList.contains("visible")) {
          speak(description.textContent);
        }
      }
    });
  });

  // SERVICES PAGE LOGIC
  const caregiverListContainer = document.getElementById("caregiver-list");
  if (caregiverListContainer) {
    let allCaregivers = [];

    const renderCaregivers = (caregivers) => {
      caregiverListContainer.innerHTML = "";
      if (caregivers.length === 0) {
        caregiverListContainer.innerHTML =
          "<p>Caregiver yang cocok tidak ditemukan.</p>";
        return;
      }
      caregivers.forEach((cg) => {
        const card = `
                    <div class="caregiver-card">
                    <img src="${cg.imageUrl}" alt="${
          cg.name
        }" style="width:100%; height:220px; object-fit:cover;">
                        <div class="card-content">
                            <div class="card-header">
                                <h4>${cg.name}</h4>
                                <span class="card-level card-level-${
                                  cg.level
                                }">${cg.level}</span>
                            </div>
                            <div class="card-body">
                                <p>${cg.description}</p>
                                <div class="card-tags">
                                    <span class="card-tag gender-${cg.gender.toLowerCase()}">${
          cg.gender
        }</span>
                                    ${cg.category
                                      .map(
                                        (cat) =>
                                          `<span class="card-tag">${cat}</span>`
                                      )
                                      .join("")}
                                    ${cg.specialization
                                      .map(
                                        (spec) =>
                                          `<span class="card-tag">${spec}</span>`
                                      )
                                      .join("")}
                                </div>
                            </div>
                        </div>
                        <a href="order.php" class="order-button">Order Now</a>
                    </div>
                `;
        caregiverListContainer.innerHTML += card;
      });
    };

    const filterCaregivers = () => {
      const searchTerm = document
        .getElementById("search-input")
        .value.toLowerCase();
      const selectedCategories = Array.from(
        document.querySelectorAll('input[name="category"]:checked')
      ).map((el) => el.value);
      const selectedGenders = Array.from(
        document.querySelectorAll('input[name="gender"]:checked')
      ).map((el) => el.value);
      const selectedLevels = Array.from(
        document.querySelectorAll('input[name="level"]:checked')
      ).map((el) => el.value);

      const filtered = allCaregivers.filter((cg) => {
        const searchMatch =
          searchTerm === "" ||
          cg.name.toLowerCase().includes(searchTerm) ||
          cg.category.some((cat) => cat.toLowerCase().includes(searchTerm)) ||
          cg.specialization.some((spec) =>
            spec.toLowerCase().includes(searchTerm)
          );

        const categoryFilterMatch =
          selectedCategories.length === 0 ||
          selectedCategories.every((cat) => cg.category.includes(cat));
        const genderFilterMatch =
          selectedGenders.length === 0 || selectedGenders.includes(cg.gender);
        const levelFilterMatch =
          selectedLevels.length === 0 || selectedLevels.includes(cg.level);

        return (
          searchMatch &&
          categoryFilterMatch &&
          genderFilterMatch &&
          levelFilterMatch
        );
      });

      renderCaregivers(filtered);
    };

    fetch("data/caregivers.json")
      .then((response) => response.json())
      .then((data) => {
        allCaregivers = data;
        renderCaregivers(allCaregivers);
        document
          .getElementById("search-input")
          .addEventListener("input", filterCaregivers);
        document.querySelectorAll(".filter-checkbox").forEach((box) => {
          box.addEventListener("change", filterCaregivers);
        });
      })
      .catch((error) => console.error("Error fetching caregiver data:", error));
  }
});
