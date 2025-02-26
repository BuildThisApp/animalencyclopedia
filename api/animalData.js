export default function handler(req, res) {
  const animals = [
    {
      id: "elephant",
      name: "African Elephant",
      scientificName: "Loxodonta africana",
      diet: "Herbivore",
      classification: "Mammal",
      tags: ["Herbivore", "Mammal"],
      image: "https://example.com/elephant.jpg",
      overviewText: "The African Elephant is the largest land animal on Earth...",
    },
    {
      id: "giraffe",
      name: "Giraffe",
      scientificName: "Giraffa camelopardalis",
      diet: "Herbivore",
      classification: "Mammal",
      tags: ["Herbivore", "Mammal"],
      image: "https://example.com/giraffe.jpg",
      overviewText: "Giraffes are known for their long necks and distinctive spots...",
    },
    {
      id: "panda",
      name: "Giant Panda",
      scientificName: "Ailuropoda melanoleuca",
      diet: "Herbivore",
      classification: "Mammal",
      tags: ["Herbivore", "Mammal", "Endangered"],
      image: "https://example.com/panda.jpg",
      overviewText: "Giant Pandas are famous for their black-and-white fur...",
    },
  ];

  if (req.method === "GET") {
    // If an 'id' query parameter is provided, return a single animal
    const { id } = req.query;
    if (id) {
      const animal = animals.find((a) => a.id === id);
      if (animal) {
        res.status(200).json(animal);
      } else {
        res.status(404).json({ error: "Animal not found" });
      }
    } else {
      // Otherwise, return the full list of animals
      res.status(200).json(animals);
    }
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}
