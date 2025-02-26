document.addEventListener("DOMContentLoaded", () => {
  if (window.location.pathname.includes("animal-info.html")) {
    fetchAnimalDetails();
  } else {
    fetchAnimals();
  }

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

    if (!animal.name) throw new Error("Animal not found");

    // Update document title
    document.title = `${animal.name} - Animal Encyclopedia`;

    // Breadcrumb
    document.querySelector(".breadcrumb").innerHTML = `
      <a href="index.html">Home</a> > 
      <a href="index.html?classification=${animal.classification}">${animal.classification}s</a> > 
      <span>${animal.name}</span>
    `;

    // Animal Header
    document.querySelector(".animal-header h1").textContent = animal.name;
    document.querySelector(".scientific-name").textContent = animal.scientificName;
    document.querySelector(".animal-tags").innerHTML = animal.tags
      .map((tag) => `<span class="tag">${tag}</span>`)
      .join("");
    const statusSpan = document.querySelector(".conservation-status .status");
    statusSpan.textContent = animal.conservationStatus;
    statusSpan.className = `status ${animal.conservationStatus.toLowerCase()}`;

    // Gallery
    document.querySelector(".main-image img").src = animal.image;
    document.querySelector(".main-image img").alt = animal.name;
    const thumbnails = document.querySelector(".thumbnail-gallery");
    thumbnails.innerHTML = animal.images
      .map((img, index) => `
        <div class="thumbnail ${index === 0 ? "active" : ""}">
          <img src="${img}" alt="${animal.name}">
        </div>
      `)
      .join("");

    // Thumbnail interactivity
    document.querySelectorAll(".thumbnail").forEach((thumb) => {
      thumb.addEventListener("click", () => {
        document.querySelectorAll(".thumbnail").forEach((t) => t.classList.remove("active"));
        thumb.classList.add("active");
        document.querySelector(".main-image img").src = thumb.querySelector("img").src;
      });
    });

    // Quick Facts
    document.querySelector(".facts-grid").innerHTML = `
      <div class="fact-item"><div class="fact-icon">🌍</div><div class="fact-label">Habitat</div><div class="fact-value">${animal.habitat}</div></div>
      <div class="fact-item"><div class="fact-icon">🍽️</div><div class="fact-label">Diet</div><div class="fact-value">${animal.diet}</div></div>
      <div class="fact-item"><div class="fact-icon">⏱️</div><div class="fact-label">Lifespan</div><div class="fact-value">${animal.lifespan}</div></div>
      <div class="fact-item"><div class="fact-icon">📏</div><div class="fact-label">Size</div><div class="fact-value">${animal.size}</div></div>
      <div class="fact-item"><div class="fact-icon">⚖️</div><div class="fact-label">Weight</div><div class="fact-value">${animal.weight}</div></div>
      <div class="fact-item"><div class="fact-icon">🌐</div><div class="fact-label">Distribution</div><div class="fact-value">${animal.distribution}</div></div>
    `;

    // Overview
    document.querySelector(".info-section:nth-child(2) .info-content").innerHTML = `<p>${animal.overviewText}</p>`;

    // Physical Characteristics
    document.querySelector(".info-section:nth-child(3) .info-content").innerHTML = `<p>${animal.physicalCharacteristics}</p>`;

    // Behavior
    document.querySelector(".info-section:nth-child(4) .info-content").innerHTML = `<p>${animal.behavior}</p>`;

    // Habitat & Distribution
    document.querySelector(".habitat-section .info-content").innerHTML = `<p>${animal.distribution}</p>`;
    // Note: Add a map image to the data if you want to populate the map dynamically

    // Diet & Feeding
    document.querySelector(".info-section:nth-child(6) .info-content").innerHTML = `<p>${animal.dietDetails}</p>`;

    // Reproduction
    document.querySelector(".info-section:nth-child(7) .info-content").innerHTML = `<p>${animal.reproduction}</p>`;

    // Conservation Status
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
    document.querySelector(".current-status").style.marginLeft = `${position}%`;

    // Fun Facts
    document.querySelector(".fun-facts").innerHTML = animal.funFacts
      .map((fact) => `<li>${fact}</li>`)
      .join("");

    // Related Animals
    document.querySelector(".related-animals").innerHTML = animal.relatedAnimals
      .map(
        (rel) => `
          <div class="related-animal-card">
            <img src="${rel.image}" alt="${rel.name}">
            <div class="related-name">${rel.name}</div>
          </div>
        `
      )
      .join("");

    // References
    document.querySelector(".references").innerHTML = animal.references
      .map((ref) => `<li>${ref}</li>`)
      .join("");

  } catch (error) {
    console.error("Error fetching animal details:", error);
    document.querySelector(".main-content").innerHTML = "<p>Animal not found or server error. Please try again later.</p>";
  }
}
