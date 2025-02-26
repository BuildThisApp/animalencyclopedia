async function fetchAnimalDetails() {
  const pathParts = window.location.pathname.split("/").filter(Boolean);
  console.log("Path parts:", pathParts); // Debug log
  if (pathParts.length < 3) {
    document.querySelector(".main-content").innerHTML = "<p>No animal specified.</p>";
    return;
  }

  const [, , animalName] = pathParts;
  const formattedName = animalName.replace(/-/g, " ").toLowerCase();
  console.log("Formatted name:", formattedName); // Debug log

  try {
    const response = await fetch("/api/animalData");
    const animals = await response.json();
    console.log("Animals from API:", animals); // Debug log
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
