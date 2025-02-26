document.addEventListener("DOMContentLoaded", () => {
  const path = window.location.pathname;

  if (path.startsWith("/animals/")) {
    fetchAnimalDetails();
  } else {
    fetchAnimals();
  }

  // Add click listeners to category items (for index.html)
  const categoryItems = document.querySelectorAll(".category-item");
  categoryItems.forEach((item) => {
    item.addEventListener("click", () => {
      categoryItems.forEach((i) => i.classList.remove("active"));
      item.classList.add("active");

      const type = item.getAttribute("data-type");
      const value = item.getAttribute("data-value");
      const title = item.querySelector("span").textContent;
      fetchAnimals(type, value, title);
    });
  });
});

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
      const categoryPath = type === "diet" ? animal.diet : type === "classification" ? animal.classification : animal.tags[0]; // Simplified for now
      animalCard.innerHTML = `
        <a href="/animals/${categoryPath.toLowerCase()}/${animal.name.toLowerCase().replace(/\s+/g, "-")}">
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

async function fetchAnimalDetails() {
  const pathParts = window.location.pathname.split("/").filter(Boolean);
  if (pathParts.length < 3) {
    document.querySelector(".main-content").innerHTML = "<p>No animal specified.</p>";
    return;
  }

  const [, , animalName] = pathParts; // Ignore "animals" and "category", get "animal-name"
  const formattedName = animalName.replace(/-/g, " ").toLowerCase();

  try {
    const response = await fetch("/api/animalData");
    const animals = await response.json();
    const animal = animals.find((a) => a.name.toLowerCase() === formattedName);

    if (!animal) {
      throw new Error("Animal not found");
    }

    document.title = `${animal.name} - Animal Encyclopedia`;
    document.getElementById("animalName").textContent = animal.name;
    document.getElementById("scientificName").textContent = animal.scientificName;
    document.getElementById("animalTags").innerHTML = animal.tags
      .map((tag) => `<span class="animal-tag">${tag}</span>`)
      .join("");
    document.getElementById("mainImage").src = animal.image;
    document.getElementById("mainImage").alt = animal.name;
    document.getElementById("overviewText").textContent = animal.overviewText;
    document.getElementById("diet").textContent = animal.diet;
    document.getElementById("classification").textContent = animal.classification;
  } catch (error) {
    console.error("Error fetching animal details:", error);
    document.querySelector(".main-content").innerHTML = "<p>Animal not found.</p>";
  }
}
