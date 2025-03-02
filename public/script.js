document.addEventListener("DOMContentLoaded", () => {
  console.log("DOMContentLoaded fired for:", window.location.pathname);

  // Check which page we're on and initialize accordingly
  if (window.location.pathname.includes("animal-info.html")) {
    fetchAnimalDetails();
  } else {
    // For index.html, always fetch animals and handle URL parameters
    handleInitialCategory();
    // Check for search query in URL on index.html
    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get("search");
    if (searchQuery) {
      document.querySelector(".search-bar input").value = searchQuery;
      searchAnimals();
    }
  }

  // Search functionality
  const searchInput = document.querySelector(".search-bar input");
  console.log("Search input element:", searchInput);
  if (searchInput) {
    searchInput.addEventListener("input", debounce(searchAnimals, 300));
    searchInput.addEventListener("keypress", (e) => {
      console.log("Keypress event:", e.key);
      if (e.key === "Enter") {
        searchAnimals();
      }
    });
    console.log("Search event listeners attached");
  } else {
    console.error("Search input not found in DOM");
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

document.addEventListener("DOMContentLoaded", () => {
  console.log("DOMContentLoaded fired for:", window.location.pathname);

  // Check which page we're on and initialize accordingly
  if (window.location.pathname.includes("animal-info.html")) {
    fetchAnimalDetails();
  } else {
    // For index.html, always fetch animals and handle URL parameters
    handleInitialCategory();
    // Check for search query in URL on index.html
    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get("search");
    if (searchQuery) {
      document.querySelector(".search-bar input").value = searchQuery;
      searchAnimals();
    }
  }

  // Search functionality
  const searchInput = document.querySelector(".search-bar input");
  console.log("Search input element:", searchInput);
  if (searchInput) {
    searchInput.addEventListener("input", debounce(searchAnimals, 300));
    searchInput.addEventListener("keypress", (e) => {
      console.log("Keypress event:", e.key);
      if (e.key === "Enter") {
        searchAnimals();
      }
    });
    console.log("Search event listeners attached");
  } else {
    console.error("Search input not found in DOM");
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

  if (type && value) {
    fetchAnimals(type, value, title);
    const activeItem = document.querySelector(`.category-item[data-type="${type}"][data-value="${value}"]`);
    if (activeItem) activeItem.classList.add("active");
    updateBreadcrumbForCategory(type, value, title);
  } else {
    fetchAnimals();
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

    // Toggle class based on number of cards
    animalGrid.className = "animal-grid";
    if (animals.length === 1) {
      animalGrid.classList.add("single-card");
    } else {
      animalGrid.classList.add("multi-card");
    }

    animals.forEach((animal) => {
      const animalCard = document.createElement("div"); // Corrected typo: 'animal Card' to 'animalCard'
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

    // Update header using explicit IDs
    document.getElementById("animal-name").textContent = animal.name;
    document.getElementById("scientific-name").textContent = animal.scientificName;
    document.getElementById("animal-tags").innerHTML = animal.tags
      .map((tag) => `<a href="#" class="animal-tag" data-type="${getTagType(tag)}" data-value="${tag}">${tag}</a>`)
      .join("");

    // Add click event listeners to animal tags in the detail page
    const tagLinks = document.querySelectorAll("#animal-tags .animal-tag");
    tagLinks.forEach((tagLink) => {
      tagLink.addEventListener("click", (e) => {
        e.preventDefault();
        const type = tagLink.getAttribute("data-type");
        const value = tagLink.getAttribute("data-value");
        window.location.href = `index.html?${type}=${encodeURIComponent(value)}`;
      });
    });

    // Update main image
    const mainImage = document.getElementById("main-image");
    if (mainImage) {
      mainImage.src = animal.image;
      mainImage.alt = animal.name;
    }

    // Update facts grid
    const factsGrid = document.querySelector(".facts-grid");
    if (factsGrid) {
      factsGrid.innerHTML = `
        <div class="fact-item"><div class="fact-icon">🌍</div><div class="fact-label">Habitat</div><div class="fact-value">${animal.habitat}</div></div>
        <div class="fact-item"><div class="fact-icon">🍽️</div><div class="fact-label">Diet</div><div class="fact-value">${animal.diet}</div></div>
        <div class="fact-item"><div class="fact-icon">⏱️</div><div class="fact-label">Lifespan</div><div class="fact-value">${animal.lifespan}</div></div>
        <div class="fact-item"><div class="fact-icon">📏</div><div class="fact-label">Size</div><div class="fact-value">${animal.size}</div></div>
        <div class="fact-item"><div class="fact-icon">⚖️</div><div class="fact-label">Weight</div><div class="fact-value">${animal.weight}</div></div>
        <div class="fact-item"><div class="fact-icon">🌐</div><div class="fact-label">Distribution</div><div class="fact-value">${animal.distribution}</div></div>
      `;
    }

    // Update each section using explicit IDs
    const overview = document.querySelector("#overview .info-content");
    if (overview) overview.innerHTML = `<p>${animal.overviewText}</p>`;

    const physical = document.querySelector("#physical .info-content");
    if (physical) physical.innerHTML = `<p>${animal.physicalCharacteristics}</p>`;

    const behavior = document.querySelector("#behavior .info-content");
    if (behavior) behavior.innerHTML = `<p>${animal.behavior}</p>`;

    const habitatSection = document.querySelector("#habitat .info-content");
    if (habitatSection) habitatSection.innerHTML = `<p>${animal.distribution}</p>`;

    if (animal.mapImage) {
      const mapImage = document.getElementById("map-image");
      if (mapImage) {
        mapImage.src = animal.mapImage;
        mapImage.alt = `${animal.name} Distribution Map`;
      }
    }

    const dietSection = document.querySelector("#diet .info-content");
    if (dietSection) dietSection.innerHTML = `<p>${animal.dietDetails}</p>`;

    const reproduction = document.querySelector("#reproduction .info-content");
    if (reproduction) reproduction.innerHTML = `<p>${animal.reproduction}</p>`;

    // Update Fun Facts
    const funFacts = document.querySelector(".fun-facts");
    if (funFacts) {
      funFacts.innerHTML = animal.funFacts
        .map((fact) => `<li>${fact}</li>`)
        .join("");
    }

    // Update Related Animals with clickable links
    const related = document.querySelector(".related-animals");
    if (related) {
      related.innerHTML = animal.relatedAnimals
        .map((rel) => `
          <div class="related-animal-card" data-id="${rel.id}">
            <img src="${rel.image}" alt="${rel.name}" loading="lazy" style="width: 100px; height: 100px; object-fit: cover;">
            <div class="related-name">${rel.name}</div>
          </div>
        `)
        .join("");

      // Add click event listeners to related animals
      const relatedCards = related.querySelectorAll(".related-animal-card");
      relatedCards.forEach((card) => {
        card.addEventListener("click", () => {
          const relatedId = card.getAttribute("data-id");
          console.log(`Navigating to related animal with ID: ${relatedId}`);
          window.location.href = `/animal-info.html?id=${relatedId}`;
        });
      });
    }

    // Conservation section
    const conservation = document.querySelector("#conservation .info-content");
    if (conservation) {
      if (animal.iucnLink) {
        conservation.innerHTML = `<a href="${animal.iucnLink}" target="_blank">View conservation status on IUCN Red List</a>`;
      } else {
        conservation.innerHTML = `<a href="https://www.iucnredlist.org/" target="_blank">View conservation status on IUCN Red List</a>`;
      }
    }
    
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

// Helper function to determine the type of tag
function getTagType(tag) {
  if (["Herbivore", "Carnivore", "Omnivore"].includes(tag)) return "diet";
  if (["Mammal", "Bird", "Reptile", "Amphibian", "Fish", "Insect"].includes(tag)) return "classification";
  if (["Endangered", "Extinct", "Mythical", "Large"].includes(tag)) return "special";
  return "special"; // Default to special for unknown tags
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

  console.log("Searching for:", query);

  // If on animal-info.html, redirect to index.html with search query
  if (window.location.pathname.includes("animal-info.html")) {
    if (query) {
      window.location.href = `index.html?search=${encodeURIComponent(query)}`;
    }
    return;
  }

  // If no query, reset to initial state on index.html
  if (!query) {
    handleInitialCategory();
    return;
  }

  try {
    const response = await fetch(`/api/animalData?search=${encodeURIComponent(query)}`);
    console.log("API response status:", response.status);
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
