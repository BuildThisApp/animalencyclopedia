export default function handler(req, res) {
  const animals = [
    {
      id: "elephant",
      name: "African Elephant",
      scientificName: "Loxodonta africana",
      diet: "Herbivore",
      classification: "Mammal",
      tags: ["Herbivore", "Mammal", "Large"],
      image: "https://i.natgeofe.com/n/cdf98bdd-e48d-420e-9a95-2542e7717e33/african-elephant_02.JPG?w=374&h=249",
      images: [
        "https://i.natgeofe.com/n/cdf98bdd-e48d-420e-9a95-2542e7717e33/african-elephant_02.JPG",
        "https://example.com/elephant-herd.jpg",
        "https://example.com/elephant-water.jpg"
      ],
      overviewText: "The African Elephant is the largest land animal on Earth...",
      habitat: "Savannas, Forests, Deserts",
      lifespan: "60-70 years",
      size: "Height: 2-4m at shoulder",
      weight: "2,000-14,000 kg",
      distribution: "Sub-Saharan Africa",
      conservationStatus: "Vulnerable",
      physicalCharacteristics: "Large ears, long trunk, thick skin...",
      behavior: "Highly social, lives in matriarchal herds...",
      dietDetails: "Grasses, leaves, bark...",
      reproduction: "Gestation period is 22 months...",
      funFacts: [
        "Elephants never forget!",
        "They use their trunks to breathe underwater."
      ],
      relatedAnimals: [
        { id: "giraffe", name: "Giraffe", image: "https://example.com/giraffe.jpg" }
      ],
      references: ["IUCN Red List"]
    },
    {
      id: "giraffe",
      name: "Giraffe",
      scientificName: "Giraffa camelopardalis",
      diet: "Herbivore",
      classification: "Mammal",
      tags: ["Herbivore", "Mammal", "Tall"],
      image: "https://example.com/giraffe.jpg",
      images: [
        "https://example.com/giraffe-neck.jpg",
        "https://example.com/giraffe-eating.jpg"
      ],
      overviewText: "Giraffes are known for their long necks...",
      habitat: "Savannas, Grasslands",
      lifespan: "15-25 years",
      size: "Height: 4.3-5.7m",
      weight: "800-1,200 kg",
      distribution: "Eastern and Southern Africa",
      conservationStatus: "Vulnerable",
      physicalCharacteristics: "Long neck, spotted coat...",
      behavior: "Solitary or small groups...",
      dietDetails: "Acacia leaves, twigs...",
      reproduction: "Gestation period is 15 months...",
      funFacts: ["Tallest land animal"],
      relatedAnimals: [
        { id: "elephant", name: "African Elephant", image: "https://example.com/elephant.jpg" }
      ],
      references: ["National Geographic"]
    },
    {
      id: "lion",
      name: "African Lion",
      scientificName: "Panthera leo",
      diet: "Carnivore",
      classification: "Mammal",
      tags: ["Carnivore", "Mammal", "Big Cat", "Savanna"],
      image: "https://example.com/lion.jpg",
      images: [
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
      references: ["Bauer, H., et al. (2023). Panthera leo. The IUCN Red List."]
    },
    {
      id: "eagle",
      name: "Bald Eagle",
      scientificName: "Haliaeetus leucocephalus",
      diet: "Carnivore",
      classification: "Bird",
      tags: ["Carnivore", "Bird"],
      image: "https://example.com/eagle.jpg",
      images: ["https://example.com/eagle-flight.jpg", "https://example.com/eagle-nest.jpg"],
      overviewText: "Bald Eagles are majestic birds of prey...",
      habitat: "Near rivers, lakes, coasts",
      lifespan: "20-30 years",
      size: "Wingspan: 1.8-2.3m",
      weight: "3-6.3 kg",
      distribution: "North America",
      conservationStatus: "Least Concern",
      physicalCharacteristics: "White head, brown body...",
      behavior: "Solitary hunters...",
      dietDetails: "Fish, small mammals...",
      reproduction: "Lays 1-3 eggs...",
      funFacts: ["Symbol of the USA"],
      relatedAnimals: [{ id: "bear", name: "Grizzly Bear", image: "https://example.com/bear.jpg" }],
      references: ["Audubon Society"]
    },
    {
      id: "bear",
      name: "Grizzly Bear",
      scientificName: "Ursus arctos horribilis",
      diet: "Omnivore",
      classification: "Mammal",
      tags: ["Omnivore", "Mammal"],
      image: "https://example.com/bear.jpg",
      images: ["https://example.com/bear-forest.jpg", "https://example.com/bear-river.jpg"],
      overviewText: "Grizzly Bears are powerful omnivores...",
      habitat: "Forests, Mountains",
      lifespan: "15-20 years",
      size: "Length: 1.8-2.4m",
      weight: "130-360 kg",
      distribution: "North America",
      conservationStatus: "Least Concern",
      physicalCharacteristics: "Thick fur, strong claws...",
      behavior: "Solitary, territorial...",
      dietDetails: "Berries, fish, mammals...",
      reproduction: "Gestation 6-8 months...",
      funFacts: ["Can run up to 48 km/h"],
      relatedAnimals: [{ id: "eagle", name: "Bald Eagle", image: "https://example.com/eagle.jpg" }],
      references: ["National Park Service"]
    }
  ];

  if (req.method === "GET") {
    const { id, diet, classification, special } = req.query;
    let filteredAnimals = [...animals];

    if (id) {
      const animal = animals.find((a) => a.id === id);
      if (animal) return res.status(200).json(animal);
      return res.status(404).json({ error: "Animal not found" });
    }

    if (diet) filteredAnimals = filteredAnimals.filter((a) => a.diet.toLowerCase() === diet.toLowerCase());
    if (classification) filteredAnimals = filteredAnimals.filter((a) => a.classification.toLowerCase() === classification.toLowerCase());
    if (special) filteredAnimals = filteredAnimals.filter((a) => a.tags.map((t) => t.toLowerCase()).includes(special.toLowerCase()));

    res.status(200).json(filteredAnimals);
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}
