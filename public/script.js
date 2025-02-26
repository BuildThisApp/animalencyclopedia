document.addEventListener("DOMContentLoaded", () => {
  // Load all animals by default
  fetchAnimals();

  // Add click listeners to category items
  const categoryItems = document.querySelectorAll(".category-item");
  categoryItems.forEach((item) => {
    item.addEventListener("click", () => {
      // Remove active class from all items and add to clicked item
      categoryItems.forEach((i) => i.classList.remove("active"));
      item.classList.add("active");

      const type = item.getAttribute("data-type");
      const value = item.getAttribute("data-value");
      const title = item.querySelector("span").textContent; // Use display text for title
      fetchAnimals(type, value, title);
    });
  });
});

async function fetchAnimals(type = "", value = "", title = "All Animals") {
  try {
    // Construct the API URL based on the filter
    let url = "/api/animalData";
    if (type && value) {
      const param = type === "diet" ? "diet" : type === "classification" ? "classification" : "special";
      url += `?${param}=${encodeURIComponent(value)}`;
    }

    const response = await fetch(url);
    const animals = await response.json();

    const animalGrid = document.getElementById("animalGrid");
    const categoryTitle = document.getElementById("categoryTitle");

    // Update the title with the display text
    categoryTitle.textContent = title;

    // Clear existing content
    animalGrid.innerHTML = "";

    if (animals.length === 0) {
      animalGrid.innerHTML = "<p>No animals found in this category.</p>";
      return;
    }

    // Populate the grid with animal cards
    animals.forEach((animal) => {
      const animalCard = document.createElement("div");
      animalCard.className = "animal-card";
      animalCard.innerHTML = `
        <a href="/animal-info.html?id=${animal.id}">
          <div class="animal-img" style="background-image: url('${animal.image}')"></div>
          <div class="animal-info">
            <div class="animal-name">${animal.name}</div>
            <div class="animal-scientific">${animal.scientificName}</div>
            <div class="animal-tags">
              ${animal.tags.map((tag) => `<span class="animal-tag">${tag}</span>`).join("")}
            </div>
          </div>
        </a>
      `;
      animalGrid.appendChild(animalCard);
    });
  } catch (error) {
    console.error("Error fetching animals:", error);
    const animalGrid = document.getElementById("animalGrid");
    animalGrid.innerHTML = "<p>Failed to load animals. Please try again later.</p>";
  }
}
