export default function handler(req, res) {
  const animals = [
    {
      id: "elephant",
      name: "African Elephant",
      scientificName: "Loxodonta africana",
      diet: "Herbivore",
      classification: "Mammal",
      tags: ["Herbivore", "Mammal"],
      image: "https://i.natgeofe.com/n/cdf98bdd-e48d-420e-9a95-2542e7717e33/african-elephant_02.JPG?w=374&h=249",
      overviewText: "The African Elephant is the largest land animal on Earth...",
    },
    {
      id: "giraffe",
      name: "Giraffe",
      scientificName: "Giraffa camelopardalis",
      diet: "Herbivore",
      classification: "Mammal",
      tags: ["Herbivore", "Mammal"],
      image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg0ZroZUU6wQCVu1KndtmwIEomPCEpkot9_FX8EfEGFMOaUfRx4NDUi6nDFh0cOSBLvZg141uiDbiGklAZYV6dqL2ztg4WyO3ZzHIToMrg8SE6Gd0MalYppQYJz732h2p-Pip_HXLfcjuk/s1600/RS33503_2017_08_16+giraffe-4+(1).jpg",
      overviewText: "Giraffes are known for their long necks...",
    },
    {
      id: "lion",
      name: "Lion",
      scientificName: "Panthera leo",
      diet: "Carnivore",
      classification: "Mammal",
      tags: ["Carnivore", "Mammal"],
      image: "https://example.com/lion.jpg",
      overviewText: "Lions are apex predators known as the king of the jungle...",
    },
    {
      id: "eagle",
      name: "Bald Eagle",
      scientificName: "Haliaeetus leucocephalus",
      diet: "Carnivore",
      classification: "Bird",
      tags: ["Carnivore", "Bird"],
      image: "https://example.com/eagle.jpg",
      overviewText: "Bald Eagles are majestic birds of prey...",
    },
    {
      id: "bear",
      name: "Grizzly Bear",
      scientificName: "Ursus arctos horribilis",
      diet: "Omnivore",
      classification: "Mammal",
      tags: ["Omnivore", "Mammal"],
      image: "https://example.com/bear.jpg",
      overviewText: "Grizzly Bears are powerful omnivores...",
    },
  ];

  if (req.method === "GET") {
    const { id, diet, classification, special } = req.query;

    let filteredAnimals = [...animals];

    // Filter by individual animal ID
    if (id) {
      const animal = animals.find((a) => a.id === id);
      if (animal) {
        return res.status(200).json(animal);
      }
      return res.status(404).json({ error: "Animal not found" });
    }

    // Filter by diet
    if (diet) {
      filteredAnimals = filteredAnimals.filter((a) => a.diet.toLowerCase() === diet.toLowerCase());
    }

    // Filter by classification
    if (classification) {
      filteredAnimals = filteredAnimals.filter(
        (a) => a.classification.toLowerCase() === classification.toLowerCase()
      );
    }

    // Filter by special tags (e.g., Endangered, Extinct, Mythical)
    if (special) {
      filteredAnimals = filteredAnimals.filter((a) =>
        a.tags.map((t) => t.toLowerCase()).includes(special.toLowerCase())
      );
    }

    res.status(200).json(filteredAnimals);
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}
