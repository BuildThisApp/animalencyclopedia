// In displaySearchResults function
function displaySearchResults(animals, query) {
  const animalGrid = document.getElementById("animalGrid");
  const categoryTitle = document.getElementById("categoryTitle");
  const breadcrumb = document.querySelector(".breadcrumb");

  console.log("Displaying search results for query:", query, "with animals:", animals);

  if (!animalGrid || !categoryTitle) {
    console.error("DOM elements (.animal-grid or #categoryTitle) not found");
    return;
  }

  const filteredAnimals = animals.filter(animal => 
    animal.name.toLowerCase().includes(query) ||
    (animal.scientificName && animal.scientificName.toLowerCase().includes(query)) ||
    (animal.tags && animal.tags.some(tag => tag.toLowerCase().includes(query)))
  );

  console.log("Filtered animals:", filteredAnimals);

  categoryTitle.textContent = `Search Results for "${query}"`;
  animalGrid.innerHTML = "";

  // Update breadcrumb for search
  if (breadcrumb) {
    breadcrumb.innerHTML = `
      <a href="index.html">Home</a> > 
      <span>Search: ${query}</span>
    `;
  }

  if (filteredAnimals.length === 0) {
    animalGrid.innerHTML = "<p>No animals found matching your search.</p>";
    return;
  }

  // Toggle class based on number of cards
  animalGrid.className = "animal-grid";
  if (filteredAnimals.length === 1) {
    animalGrid.classList.add("single-card");
  } else {
    animalGrid.classList.add("multi-card");
  }

  filteredAnimals.forEach((animal) => {
    const animalCard = document.createElement("div");
    animalCard.className = "animal-card";
    animalCard.innerHTML = `
      <a href="/animal-info.html?id=${animal.id}">
        <div class="animal-img" style="background-image: url('${animal.image}')"></div>
        <div class="animal-info">
          <div class="animal-name">${animal.name}</div>
          <div class="animal-scientific">${animal.scientificName}</div>
          <div class="animal-tags">
            ${animal.tags.map((tag) => `<a href="#" class="animal-tag" data-type="${getTagType(tag)}" data-value="${tag}">${tag}</a>`).join("")}
          </div>
        </div>
      </a>
    `;
    animalGrid.appendChild(animalCard);
  });
  console.log("Search results updated with", filteredAnimals.length, "cards");

  // Add click event listeners to animal tags in search results
  const tagLinks = animalGrid.querySelectorAll(".animal-tag");
  tagLinks.forEach((tagLink) => {
    tagLink.addEventListener("click", (e) => {
      e.preventDefault();
      const type = tagLink.getAttribute("data-type");
      const value = tagLink.getAttribute("data-value");
      window.location.href = `index.html?${type}=${encodeURIComponent(value)}`;
    });
  });
}

// Similarly, update fetchAnimals function
async function fetchAnimals(type = "", value = "", title = "All Animals") {
  console.log("Fetching animals with type:", type, "value:", value);
  try {
    let url = "/api/animalData";
    if (type && value) {
      const param = type === "diet" ? "diet" : type === "classification" ? "classification" : "special";
      url += `?${param}=${encodeURIComponent(value)}`;
    }

    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
    const animals = await response.json();
    console.log("Animals received:", animals);

    const animalGrid = document.getElementById("animalGrid");
    const categoryTitle = document.getElementById("categoryTitle");

    if (!animalGrid || !categoryTitle) throw new Error("DOM elements not found");

    categoryTitle.textContent = title;
    animalGrid.innerHTML = "";

    if (animals.length === 0) {
      animalGrid.innerHTML = "<p>No animals found in this category.</p>";
      return;
    }

    // Toggle class based on number of cards
    animalGrid.className = "animal-grid";
    if (animals.length === 1) {
      animalGrid.classList.add("single-card");
    } else {
      animalGrid.classList.add("multi-card");
    }

    animals.forEach((animal) => {
      const animal Card = document.createElement("div");
      animalCard.className = "animal-card";
      animalCard.innerHTML = `
        <a href="/animal-info.html?id=${animal.id}">
          <div class="animal-img" style="background-image: url('${animal.image}')"></div>
          <div class="animal-info">
            <div class="animal-name">${animal.name}</div>
            <div class="animal-scientific">${animal.scientificName}</div>
            <div class="animal-tags">
              ${animal.tags.map((tag) => `<a href="#" class="animal-tag" data-type="${getTagType(tag)}" data-value="${tag}">${tag}</a>`).join("")}
            </div>
          </div>
        </a>
      `;
      animalGrid.appendChild(animalCard);
    });
    console.log("Animal grid updated");

    // Add click event listeners to animal tags in the grid
    const tagLinks = animalGrid.querySelectorAll(".animal-tag");
    tagLinks.forEach((tagLink) => {
      tagLink.addEventListener("click", (e) => {
        e.preventDefault();
        const type = tagLink.getAttribute("data-type");
        const value = tagLink.getAttribute("data-value");
        window.location.href = `index.html?${type}=${encodeURIComponent(value)}`;
      });
    });
  } catch (error) {
    console.error("Error fetching animals:", error);
    const breadcrumb = document.querySelector(".breadcrumb");
    if (breadcrumb) {
      breadcrumb.innerHTML = `
        <a href="index.html">Home</a> > 
        <span>Error loading animals</span>
      `;
    }
    document.querySelector(".main-content").innerHTML = "<p>Failed to load animals. Please try again later.</p>";
  }
}
