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
      image: "https://i.natgeofe.com/n/cdf98bdd-e48d-420e-9a95-2542e7717e33/african-elephant_02.JPG?w=374&h=249",
      overviewText: "Giraffes are known for their long necks...",
    },
{
  id: "lion",
  name: "African Lion",
  scientificName: "Panthera leo",
  diet: "Carnivore",
  classification: "Mammal",
  tags: ["Carnivore", "Mammal", "Big Cat", "Savanna"],
  image: "https://example.com/lion.jpg", // Main image
  images: [ // For gallery thumbnails
    "https://example.com/lion-portrait.jpg",
    "https://example.com/lion-pride.jpg",
    "https://example.com/lion-hunting.jpg",
    "https://example.com/lion-cubs.jpg"
  ],
  overviewText: "Lions are apex predators known as the king of the jungle...",
  habitat: "Grasslands, Savannas, Open Woodlands",
  lifespan: "10-14 years (wild), Up to 20 years (captivity)",
  size: "Male: 1.7-2.5m, Female: 1.4-1.8m",
  weight: "Male: 150-250kg, Female: 120-180kg",
  distribution: "Sub-Saharan Africa, Small population in India",
  conservationStatus: "Vulnerable",
  physicalCharacteristics: "Lions are large, muscular cats with short, tawny coats...",
  behavior: "Lions are unique among cats for their highly social behavior...",
  dietDetails: "Primary prey includes zebras, wildebeest, buffalo...",
  reproduction: "Gestation period is approximately 110 days...",
  funFacts: [
    "A lion’s roar can be heard up to 8 kilometers away.",
    "Lions sleep up to 20 hours a day."
  ],
  relatedAnimals: [
    { id: "tiger", name: "Tiger", image: "https://example.com/tiger.jpg" },
    { id: "leopard", name: "Leopard", image: "https://example.com/leopard.jpg" }
  ],
  references: [
    "Bauer, H., et al. (2023). Panthera leo. The IUCN Red List."
  ]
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
