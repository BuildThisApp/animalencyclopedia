document.addEventListener("DOMContentLoaded", () => {
  if (window.location.pathname.includes("animal-info.html")) {
    fetchAnimalDetails();
  } else {
    fetchAnimals();
  }
});

async function fetchAnimals() {
  try {
    const response = await fetch("/api/animalData");
    const animals = await response.json();
    const animalGrid = document.querySelector(".animal-grid");
    animalGrid.innerHTML = "";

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
  }
}

async function fetchAnimalDetails() {
  const urlParams = new URLSearchParams(window.location.search);
  const animalId = urlParams.get("id");

  if (!animalId) {
    document.querySelector(".animal-container").innerHTML = "<p>No animal specified.</p>";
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
    document.getElementById("breadcrumbs").innerHTML = `
      <a href="/">Home</a> > 
      <a href="/${animal.classification}">${animal.classification}</a> > 
      <a href="/${animal.diet}">${animal.diet}</a> > 
      <span>${animal.name}</span>
    `;
    document.getElementById("mainImage").src = animal.image;
    document.getElementById("overviewText").textContent = animal.overviewText;
    document.getElementById("editBtn").onclick = () => editAnimal(animal.id);
    document.getElementById("bookmarkBtn").onclick = () => bookmarkAnimal(animal.id);
  } catch (error) {
    console.error("Error fetching animal details:", error);
    document.querySelector(".animal-container").innerHTML = "<p>Animal not found.</p>";
  }
}

function editAnimal(id) {
  alert(`Edit functionality for animal ${id} not implemented yet.`);
}

function bookmarkAnimal(id) {
  alert(`Bookmark functionality for animal ${id} not implemented yet.`);
}

function switchTab(tab) {
  // Add tab-switching logic here if you expand the content sections
  console.log(`Switching to ${tab} tab`);
}
