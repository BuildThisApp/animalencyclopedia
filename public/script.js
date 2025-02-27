document.addEventListener("DOMContentLoaded", () => {
  console.log("DOMContentLoaded fired for:", window.location.pathname);

  // Check which page we're on and initialize accordingly
  if (window.location.pathname.includes("animal-info.html")) {
    fetchAnimalDetails();
  } else {
    // For index.html, always fetch animals and handle URL parameters
    handleInitialCategory();
  }

  // Search functionality
  const searchInput = document.querySelector(".search-bar input");
  console.log("Search input element:", searchInput); // Debug: Check if the input is found
  if (searchInput) {
    searchInput.addEventListener("input", debounce(searchAnimals, 300)); // Debounce for 300ms
    searchInput.addEventListener("keypress", (e) => {
      console.log("Keypress event:", e.key); // Debug: Log the key pressed
      if (e.key === "Enter") {
        searchAnimals(); // Trigger search on Enter key
      }
    });
    console.log("Search event listeners attached"); // Debug: Confirm listeners are added
  } else {
    console.error("Search input not found in DOM"); // Debug: Log if input isn’t found
  }

  const categoryItems = document.querySelectorAll(".category-item");
  categoryItems.forEach((item) => {
    item.addEventListener("click", () => {
      const type = item.getAttribute("data-type");
      const value = item.getAttribute("data-value");
      const title = item.querySelector("span").textContent;
      
      if (window.location.pathname.includes("animal-info.html")) {
        window.location.href = `index.html?${type}=${encodeURIComponent(value)}`;
      } else {
        categoryItems.forEach((i) => i.classList.remove("active"));
        item.classList.add("active");
        fetchAnimals(type, value, title);
        updateBreadcrumbForCategory(type, value, title);
      }
    });
  });

  const themeToggle = document.querySelector(".theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark-theme");
    });
  }

  const hamburgerMenu = document.querySelector(".hamburger-menu");
  const sidebar = document.querySelector(".sidebar");
  if (hamburgerMenu && sidebar) {
    hamburgerMenu.addEventListener("click", () => {
      sidebar.classList.toggle("active");
    });
  }
}, { once: true });

function handleInitialCategory() {
  const urlParams = new URLSearchParams(window.location.search);
  let type = "", value = "", title = "All Animals";
  
  if (urlParams.has("diet")) {
    type = "diet";
    value = urlParams.get("diet");
    title = value + "s";
  } else if (urlParams.has("classification")) {
    type = "classification";
    value = urlParams.get("classification");
    title = value + "s";
  } else if (urlParams.has("special")) {
    type = "special";
    value = urlParams.get("special");
    title = value === "Endangered" ? "Endangered Species" : 
            value === "Extinct" ? "Extinct Animals" : 
            "Mythical Animals";
  }

  // If we have a category from URL parameters, fetch filtered animals
  if (type && value) {
    fetchAnimals(type, value, title);
    const activeItem = document.querySelector(`.category-item[data-type="${type}"][data-value="${value}"]`);
    if (activeItem) activeItem.classList.add("active");
    updateBreadcrumbForCategory(type, value, title);
  } else {
    fetchAnimals(); // Default to all animals if no parameters
    updateBreadcrumbForCategory("", "", "All Animals");
  }
}

function updateBreadcrumbForCategory(type, value, title) {
  const breadcrumb = document.querySelector(".breadcrumb");
  if (breadcrumb) {
    if (type && value) {
      breadcrumb.innerHTML = `
        <a href="index.html">Home</a> > 
        <span>${title}</span>
      `;
    } else {
      breadcrumb.innerHTML = `
        <a href="index.html">Home</a> > 
        <span>All Animals</span>
      `;
    }
  }
}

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
    console.log("Animal grid updated");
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

async function fetchAnimalDetails() {
  console.log("Starting fetchAnimalDetails");
  const urlParams = new URLSearchParams(window.location.search);
  const animalId = urlParams.get("id");

  const breadcrumb = document.querySelector(".breadcrumb");
  if (breadcrumb) {
    breadcrumb.innerHTML = `
      <a href="index.html">Home</a> > 
      <span>Loading...</span>
    `;
  }

  if (!animalId) {
    console.log("No animal ID provided");
    if (breadcrumb) {
      breadcrumb.innerHTML = `
        <a href="index.html">Home</a> > 
        <span>No animal specified</span>
      `;
    }
    document.querySelector(".main-content").innerHTML = "<p>No animal specified.</p>";
    return;
  }

  try {
    console.log(`Fetching data for ID: ${animalId}`);
    const response = await fetch(`/api/animalData?id=${animalId}`);
    if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
    
    const animal = await response.json();
    console.log("Received animal data:", animal);

    if (!animal || !animal.name) throw new Error("Invalid animal data");

    console.log("Updating DOM");
    document.title = `${animal.name} - Animal Encyclopedia`;
    
    if (breadcrumb) {
      breadcrumb.innerHTML = `
        <a href="index.html">Home</a> > 
        <a href="index.html?classification=${animal.classification}">${animal.classification}s</a> > 
        <span>${animal.name}</span>
      `;
    }

    const headerH1 = document.querySelector(".animal-header h1");
    if (headerH1) headerH1.textContent = animal.name;

    const scientificName = document.querySelector(".scientific-name");
    if (scientificName) scientificName.textContent = animal.scientificName;

    const tags = document.querySelector(".animal-tags");
    if (tags) tags.innerHTML = animal.tags
      .map((tag) => `<span class="animal-tag">${tag}</span>`)
      .join("");

    const statusSpan = document.querySelector(".conservation-status .status");
    if (statusSpan) {
      statusSpan.textContent = animal.conservationStatus;
      statusSpan.className = `status ${animal.conservationStatus.toLowerCase().replace(/\s+/g, "-")}`;
    }

    const mainImage = document.querySelector(".main-image img");
    if (mainImage) {
      mainImage.src = animal.image;
      mainImage.alt = animal.name;
    }

    const thumbnails = document.querySelector(".thumbnail-gallery");
    if (thumbnails) {
      thumbnails.innerHTML = animal.images
        .map((img, index) => `
          <div class="thumbnail ${index === 0 ? "active" : ""}">
            <img src="${img}" alt="${animal.name}">
          </div>
        `)
        .join("");

      document.querySelectorAll(".thumbnail").forEach((thumb) => {
        thumb.addEventListener("click", () => {
          console.log("Thumbnail clicked");
          document.querySelectorAll(".thumbnail").forEach((t) => t.classList.remove("active"));
          thumb.classList.add("active");
          mainImage.src = thumb.querySelector("img").src;
        });
      });
    }

    const factsGrid = document.querySelector(".facts-grid");
    if (factsGrid) factsGrid.innerHTML = `
      <div class="fact-item"><div class="fact-icon">🌍</div><div class="fact-label">Habitat</div><div class="fact-value">${animal.habitat}</div></div>
      <div class="fact-item"><div class="fact-icon">🍽️</div><div class="fact-label">Diet</div><div class="fact-value">${animal.diet}</div></div>
      <div class="fact-item"><div class="fact-icon">⏱️</div><div class="fact-label">Lifespan</div><div class="fact-value">${animal.lifespan}</div></div>
      <div class="fact-item"><div class="fact-icon">📏</div><div class="fact-label">Size</div><div class="fact-value">${animal.size}</div></div>
      <div class="fact-item"><div class="fact-icon">⚖️</div><div class="fact-label">Weight</div><div class="fact-value">${animal.weight}</div></div>
      <div class="fact-item"><div class="fact-icon">🌐</div><div class="fact-label">Distribution</div><div class="fact-value">${animal.distribution}</div></div>
    `;

    const overview = document.querySelector(".info-section:nth-child(4) .info-content");
    if (overview) overview.innerHTML = `<p>${animal.overviewText}</p>`;

    const physical = document.querySelector(".info-section:nth-child(5) .info-content");
    if (physical) physical.innerHTML = `<p>${animal.physicalCharacteristics}</p>`;

    const behavior = document.querySelector(".info-section:nth-child(6) .info-content");
    if (behavior) behavior.innerHTML = `<p>${animal.behavior}</p>`;

    const habitat = document.querySelector(".habitat-section .info-content");
    if (habitat) habitat.innerHTML = `<p>${animal.distribution}</p>`;

    const mapImage = document.querySelector(".map-container img");
    if (animal.mapImage && mapImage) {
      mapImage.src = animal.mapImage;
      mapImage.alt = `${animal.name} Distribution Map`;
    }

    const diet = document.querySelector(".info-section:nth-child(8) .info-content");
    if (diet) diet.innerHTML = `<p>${animal.dietDetails}</p>`;

    const reproduction = document.querySelector(".info-section:nth-child(9) .info-content");
    if (reproduction) reproduction.innerHTML = `<p>${animal.reproduction}</p>`;

    const conservation = document.querySelector(".info-section:nth-child(10) .info-content");
    if (conservation) conservation.innerHTML = `<p>${animal.conservationStatus}</p>`;

    const statusMeter = document.querySelector(".current-status");
    if (statusMeter) {
      const statusMap = {
        "Least Concern": 0,
        "Near Threatened": 1,
        "Vulnerable": 2,
        "Endangered": 3,
        "Critically Endangered": 4,
        "Extinct in Wild": 5,
        "Extinct": 6
      };
      const statusIndex = statusMap[animal.conservationStatus] || 2;
      const position = (statusIndex / 6) * 100;
      statusMeter.style.marginLeft = `${position}%`;
    }

    const funFacts = document.querySelector(".fun-facts");
    if (funFacts) funFacts.innerHTML = animal.funFacts
      .map((fact) => `<li>${fact}</li>`)
      .join("");

    const related = document.querySelector(".related-animals");
    if (related) related.innerHTML = animal.relatedAnimals
      .map(
        (rel) => `
          <div class="related-animal-card">
            <img src="${rel.image}" alt="${rel.name}">
            <div class="related-name">${rel.name}</div>
          </div>
        `
      )
      .join("");

    const references = document.querySelector(".references");
    if (references) references.innerHTML = animal.references
      .map((ref) => `<li>${ref}</li>`)
      .join("");

    console.log("DOM update complete");

  } catch (error) {
    console.error("Error fetching animal details:", error);
    if (breadcrumb) {
      breadcrumb.innerHTML = `
        <a href="index.html">Home</a> > 
        <span>Error loading animal</span>
      `;
    }
    document.querySelector(".main-content").innerHTML = "<p>Animal not found or server error. Please try again later.</p>";
  }
}

// Debounce function to limit API calls during typing
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Search function to fetch and display animals based on search query
async function searchAnimals() {
  const searchInput = document.querySelector(".search-bar input");
  const query = searchInput?.value.trim().toLowerCase();

  console.log("Searching for:", query); // Debug: Log the search query

  if (!query) {
    // If search query is empty, show all animals or reset to default
    if (window.location.pathname.includes("animal-info.html")) {
      fetchAnimalDetails(); // Reload the current animal details
    } else {
      handleInitialCategory(); // Reset to categories or all animals on index
    }
    return;
  }

  try {
    const response = await fetch(`/api/animalData?search=${encodeURIComponent(query)}`);
    console.log("API response status:", response.status); // Debug: Log API response status
    if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
    const animals = await response.json();
    console.log("Search results received:", animals);

    displaySearchResults(animals, query);
  } catch (error) {
    console.error("Error searching animals:", error);
    const animalGrid = document.getElementById("animalGrid");
    if (animalGrid) {
      animalGrid.innerHTML = "<p>Failed to search animals. Please try again later.</p>";
    }
  }
}

// Helper function to display search results
function displaySearchResults(animals, query) {
  const animalGrid = document.getElementById("animalGrid");
  const categoryTitle = document.getElementById("categoryTitle");
  const breadcrumb = document.querySelector(".breadcrumb");

  if (!animalGrid || !categoryTitle) throw new Error("DOM elements not found");

  // Filter animals based on name, scientific name, and tags
  const filteredAnimals = animals.filter(animal => 
    animal.name.toLowerCase().includes(query) ||
    (animal.scientificName && animal.scientificName.toLowerCase().includes(query)) ||
    (animal.tags && animal.tags.some(tag => tag.toLowerCase().includes(query)))
  );

  // Update title and breadcrumb for search results
  categoryTitle.textContent = `Search Results for "${query}"`;
  if (breadcrumb && !window.location.pathname.includes("animal-info.html")) {
    breadcrumb.innerHTML = `
      <a href="index.html">Home</a> > 
      <span>Search Results for "${query}"</span>
    `;
  }

  animalGrid.innerHTML = "";

  if (filteredAnimals.length === 0) {
    animalGrid.innerHTML = "<p>No animals found matching your search.</p>";
    return;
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
            ${animal.tags.map((tag) => `<span class="animal-tag">${tag}</span>`).join("")}
          </div>
        </a>
      </div>
    `;
    animalGrid.appendChild(animalCard);
  });
  console.log("Search results updated");
}

async function fetchAnimalDetails() {
  console.log("Starting fetchAnimalDetails");
  const urlParams = new URLSearchParams(window.location.search);
  const animalId = urlParams.get("id");

  const breadcrumb = document.querySelector(".breadcrumb");
  if (breadcrumb) {
    breadcrumb.innerHTML = `
      <a href="index.html">Home</a> > 
      <span>Loading...</span>
    `;
  }

  if (!animalId) {
    console.log("No animal ID provided");
    if (breadcrumb) {
      breadcrumb.innerHTML = `
        <a href="index.html">Home</a> > 
        <span>No animal specified</span>
      `;
    }
    document.querySelector(".main-content").innerHTML = "<p>No animal specified.</p>";
    return;
  }

  try {
    console.log(`Fetching data for ID: ${animalId}`);
    const response = await fetch(`/api/animalData?id=${animalId}`);
    if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
    
    const animal = await response.json();
    console.log("Received animal data:", animal);

    if (!animal || !animal.name) throw new Error("Invalid animal data");

    console.log("Updating DOM");
    document.title = `${animal.name} - Animal Encyclopedia`;
    
    if (breadcrumb) {
      breadcrumb.innerHTML = `
        <a href="index.html">Home</a> > 
        <a href="index.html?classification=${animal.classification}">${animal.classification}s</a> > 
        <span>${animal.name}</span>
      `;
    }

    const headerH1 = document.querySelector(".animal-header h1");
    if (headerH1) headerH1.textContent = animal.name;

    const scientificName = document.querySelector(".scientific-name");
    if (scientificName) scientificName.textContent = animal.scientificName;

    const tags = document.querySelector(".animal-tags");
    if (tags) tags.innerHTML = animal.tags
      .map((tag) => `<span class="animal-tag">${tag}</span>`)
      .join("");

    const statusSpan = document.querySelector(".conservation-status .status");
    if (statusSpan) {
      statusSpan.textContent = animal.conservationStatus;
      statusSpan.className = `status ${animal.conservationStatus.toLowerCase().replace(/\s+/g, "-")}`;
    }

    const mainImage = document.querySelector(".main-image img");
    if (mainImage) {
      mainImage.src = animal.image;
      mainImage.alt = animal.name;
    }

    const thumbnails = document.querySelector(".thumbnail-gallery");
    if (thumbnails) {
      thumbnails.innerHTML = animal.images
        .map((img, index) => `
          <div class="thumbnail ${index === 0 ? "active" : ""}">
            <img src="${img}" alt="${animal.name}">
          </div>
        `)
        .join("");

      document.querySelectorAll(".thumbnail").forEach((thumb) => {
        thumb.addEventListener("click", () => {
          console.log("Thumbnail clicked");
          document.querySelectorAll(".thumbnail").forEach((t) => t.classList.remove("active"));
          thumb.classList.add("active");
          mainImage.src = thumb.querySelector("img").src;
        });
      });
    }

    const factsGrid = document.querySelector(".facts-grid");
    if (factsGrid) factsGrid.innerHTML = `
      <div class="fact-item"><div class="fact-icon">🌍</div><div class="fact-label">Habitat</div><div class="fact-value">${animal.habitat}</div></div>
      <div class="fact-item"><div class="fact-icon">🍽️</div><div class="fact-label">Diet</div><div class="fact-value">${animal.diet}</div></div>
      <div class="fact-item"><div class="fact-icon">⏱️</div><div class="fact-label">Lifespan</div><div class="fact-value">${animal.lifespan}</div></div>
      <div class="fact-item"><div class="fact-icon">📏</div><div class="fact-label">Size</div><div class="fact-value">${animal.size}</div></div>
      <div class="fact-item"><div class="fact-icon">⚖️</div><div class="fact-label">Weight</div><div class="fact-value">${animal.weight}</div></div>
      <div class="fact-item"><div class="fact-icon">🌐</div><div class="fact-label">Distribution</div><div class="fact-value">${animal.distribution}</div></div>
    `;

    const overview = document.querySelector(".info-section:nth-child(4) .info-content");
    if (overview) overview.innerHTML = `<p>${animal.overviewText}</p>`;

    const physical = document.querySelector(".info-section:nth-child(5) .info-content");
    if (physical) physical.innerHTML = `<p>${animal.physicalCharacteristics}</p>`;

    const behavior = document.querySelector(".info-section:nth-child(6) .info-content");
    if (behavior) behavior.innerHTML = `<p>${animal.behavior}</p>`;

    const habitat = document.querySelector(".habitat-section .info-content");
    if (habitat) habitat.innerHTML = `<p>${animal.distribution}</p>`;

    const mapImage = document.querySelector(".map-container img");
    if (animal.mapImage && mapImage) {
      mapImage.src = animal.mapImage;
      mapImage.alt = `${animal.name} Distribution Map`;
    }

    const diet = document.querySelector(".info-section:nth-child(8) .info-content");
    if (diet) diet.innerHTML = `<p>${animal.dietDetails}</p>`;

    const reproduction = document.querySelector(".info-section:nth-child(9) .info-content");
    if (reproduction) reproduction.innerHTML = `<p>${animal.reproduction}</p>`;

    const conservation = document.querySelector(".info-section:nth-child(10) .info-content");
    if (conservation) conservation.innerHTML = `<p>${animal.conservationStatus}</p>`;

    const statusMeter = document.querySelector(".current-status");
    if (statusMeter) {
      const statusMap = {
        "Least Concern": 0,
        "Near Threatened": 1,
        "Vulnerable": 2,
        "Endangered": 3,
        "Critically Endangered": 4,
        "Extinct in Wild": 5,
        "Extinct": 6
      };
      const statusIndex = statusMap[animal.conservationStatus] || 2;
      const position = (statusIndex / 6) * 100;
      statusMeter.style.marginLeft = `${position}%`;
    }

    const funFacts = document.querySelector(".fun-facts");
    if (funFacts) funFacts.innerHTML = animal.funFacts
      .map((fact) => `<li>${fact}</li>`)
      .join("");

    const related = document.querySelector(".related-animals");
    if (related) related.innerHTML = animal.relatedAnimals
      .map(
        (rel) => `
          <div class="related-animal-card">
            <img src="${rel.image}" alt="${rel.name}">
            <div class="related-name">${rel.name}</div>
          </div>
        `
      )
      .join("");

    const references = document.querySelector(".references");
    if (references) references.innerHTML = animal.references
      .map((ref) => `<li>${ref}</li>`)
      .join("");

    console.log("DOM update complete");

  } catch (error) {
    console.error("Error fetching animal details:", error);
    if (breadcrumb) {
      breadcrumb.innerHTML = `
        <a href="index.html">Home</a> > 
        <span>Error loading animal</span>
      `;
    }
    document.querySelector(".main-content").innerHTML = "<p>Animal not found or server error. Please try again later.</p>";
  }
}
