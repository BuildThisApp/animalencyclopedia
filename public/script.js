document.addEventListener("DOMContentLoaded", () => {
  if (window.location.pathname.includes("animals.html")) {
    fetchAnimalDetails();
  } else {
    fetchAnimals();
  }

  const categoryItems = document.querySelectorAll(".category-item");
  categoryItems.forEach((item) => {
item.addEventListener("click", () => {
  // Remove any query parameters from the URL
  history.pushState(null, '', '/animals.html');
  
  // Remove active classes and set the new active category
  categoryItems.forEach((i) => i.classList.remove("active"));
  item.classList.add("active");

  // Get filter values and update title
  const type = item.getAttribute("data-type");
  const value = item.getAttribute("data-value");
  const title = item.querySelector("span").textContent;
  
  // Fetch animals based on the selected category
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
      animalCard.innerHTML = `
        <a href="/animals.html?id=${animal.id}">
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
  const urlParams = new URLSearchParams(window.location.search);
  const animalId = urlParams.get("id");

  if (!animalId) {
    document.querySelector(".main-content").innerHTML = "<p>No animal specified.</p>";
    return;
  }

  try {
    const response = await fetch(`/api/animalData?id=${animalId}`);
    const animal = await response.json();

    if (!animal.name) {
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
