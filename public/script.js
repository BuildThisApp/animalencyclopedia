async function fetchAnimals(type = "", value = "", title = "All Animals") {
  try {
    let url = "/api/animalData";
    if (type && value) {
      const param = type === "diet" ? "diet" : type === "classification" ? "classification" : "special";
      url += `?${param}=${encodeURIComponent(value)}`;
    }

    const response = await fetch(url);
    const animals = await response.json();

    const animalGrid = document.getElementById("animalGrid");
    const categoryTitle = document.getElementById("categoryTitle");

    categoryTitle.textContent = title;
    animalGrid.innerHTML = "";

    if (animals.length === 0) {
      animalGrid.innerHTML = "<p>No animals found in this category.</p>";
      return;
    }

    animals.forEach((animal) => {
      const animalCard = document.createElement("div");
      animalCard.className = "animal-card";
      const categoryPath = value.toLowerCase(); // Use the clicked category value
      animalCard.innerHTML = `
        <a href="/animals/${categoryPath}/${animal.name.toLowerCase().replace(/\s+/g, "-")}">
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
