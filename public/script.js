document.addEventListener("DOMContentLoaded", () => {
  const urlParams = new URLSearchParams(window.location.search);
  
  // If an "id" parameter exists, load animal details; otherwise, load the animal list.
  if (urlParams.has('id')) {
    fetchAnimalDetails();
  } else {
    // Check for filtering parameters (set by sidebar clicks)
    const filterType = urlParams.get("filterType") || "";
    const filterValue = urlParams.get("filterValue") || "";
    const title = urlParams.get("title") || "All Animals";
    fetchAnimals(filterType, filterValue, title);
  }
  
  // Set up click listeners for the sidebar category items.
  const categoryItems = document.querySelectorAll(".category-item");
  categoryItems.forEach((item) => {
    item.addEventListener("click", () => {
      const type = item.getAttribute("data-type");
      const value = item.getAttribute("data-value");
      const title = item.querySelector("span").textContent;
      
      // Navigate to the listing page with filter parameters.
      window.location.href = `/animals.html?filterType=${encodeURIComponent(type)}&filterValue=${encodeURIComponent(value)}&title=${encodeURIComponent(title)}`;
    });
  });
});

async function fetchAnimals(type = "", value = "", title = "All Animals") {
  const categoryTitle = document.getElementById("categoryTitle");
  const animalGrid = document.getElementById("animalGrid");

  // If these elements don't exist, the HTML structure is not what we expect.
  if (!categoryTitle || !animalGrid) {
    console.error("Required elements for listing not found.");
    return;
  }

  try {
    let url = "/api/animalData";
    if (type && value) {
      // Determine the appropriate query parameter based on the type.
      const param = type === "diet" ? "diet" : type === "classification" ? "classification" : "special";
      url += `?${param}=${encodeURIComponent(value)}`;
    }
    
    const response = await fetch(url);
    const animals = await response.json();

    // Update the title and clear any previous animal cards.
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
    
    // Assuming your animal detail page includes these elements.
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
