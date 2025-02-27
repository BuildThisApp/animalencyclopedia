export default function handler(req, res) {
  const animals = [
    // Original 5 animals with updated public domain images from Wikimedia Commons
    {
      id: "elephant",
      name: "African Elephant",
      scientificName: "Loxodonta africana",
      diet: "Herbivore",
      classification: "Mammal",
      tags: ["Herbivore", "Mammal", "Large"],
      image: "https://upload.wikimedia.org/wikipedia/commons/3/37/African_Bush_Elephant.jpg",
      images: [
        "https://upload.wikimedia.org/wikipedia/commons/3/37/African_Bush_Elephant.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/6/63/African_elephant_warning_raised_trunk.jpg"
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
        { id: "giraffe", name: "Giraffe", image: "https://upload.wikimedia.org/wikipedia/commons/9/9f/Giraffe_standing.jpg" }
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
      image: "https://upload.wikimedia.org/wikipedia/commons/9/9f/Giraffe_standing.jpg",
      images: [
        "https://upload.wikimedia.org/wikipedia/commons/9/9f/Giraffe_standing.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/4/45/Giraffe_Africa.jpg"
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
        { id: "elephant", name: "African Elephant", image: "https://upload.wikimedia.org/wikipedia/commons/3/37/African_Bush_Elephant.jpg" }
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
      image: "https://upload.wikimedia.org/wikipedia/commons/7/73/Lion_waiting_in_Namibia.jpg",
      images: [
        "https://upload.wikimedia.org/wikipedia/commons/7/73/Lion_waiting_in_Namibia.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/4/4f/Lion_%28Panthera_leo%29_male.jpg"
      ],
      overviewText: "Lions are apex predators known as the king of the jungle...",
      habitat: "Grasslands, Savannas, Open Woodlands",
      lifespan: "10-14 years (wild), Up to 20 years (captivity)",
      size: "Male: 1.7-2.5m, Female: 1.4-1.8m",
      weight: "Male: 150-250kg, Female: 120-180kg",
      distribution: "Sub-Saharan Africa, Small population in India",
      conservationStatus: "Vulnerable",
      physicalCharacteristics: "Large, muscular build with tawny coat...",
      behavior: "Social, living in prides with complex hierarchies",
      dietDetails: "Preys on zebras, wildebeest, buffalo...",
      reproduction: "Gestation period is approximately 110 days...",
      funFacts: [
        "A lion’s roar can be heard up to 8 km away.",
        "Lions sleep up to 20 hours a day."
      ],
      relatedAnimals: [
        { id: "tiger", name: "Bengal Tiger", image: "https://upload.wikimedia.org/wikipedia/commons/5/56/Bengal_Tiger_in_Nagpur.jpg" },
        { id: "leopard", name: "Leopard", image: "https://upload.wikimedia.org/wikipedia/commons/7/71/Leopard_africa.jpg" }
      ],
      references: ["IUCN Red List"]
    },
    {
      id: "eagle",
      name: "Bald Eagle",
      scientificName: "Haliaeetus leucocephalus",
      diet: "Carnivore",
      classification: "Bird",
      tags: ["Carnivore", "Bird"],
      image: "https://upload.wikimedia.org/wikipedia/commons/1/1e/Haliaeetus_leucocephalus_-_Alaska.jpg",
      images: [
        "https://upload.wikimedia.org/wikipedia/commons/1/1e/Haliaeetus_leucocephalus_-_Alaska.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/0/00/Bald_Eagle_Portrait.jpg"
      ],
      overviewText: "Bald Eagles are majestic birds of prey...",
      habitat: "Near rivers, lakes, coasts",
      lifespan: "20-30 years",
      size: "Wingspan: 1.8-2.3m",
      weight: "3-6.3 kg",
      distribution: "North America",
      conservationStatus: "Least Concern",
      physicalCharacteristics: "White head and tail with a dark brown body",
      behavior: "Solitary hunters with impressive aerial skills",
      dietDetails: "Fish and small mammals",
      reproduction: "Typically lays 1-3 eggs",
      funFacts: ["National symbol of the USA"],
      relatedAnimals: [
        { id: "bear", name: "Grizzly Bear", image: "https://upload.wikimedia.org/wikipedia/commons/4/44/Grizzly_Bear_in_Rocky_Mountains.jpg" }
      ],
      references: ["Audubon Society"]
    },
    {
      id: "bear",
      name: "Grizzly Bear",
      scientificName: "Ursus arctos horribilis",
      diet: "Omnivore",
      classification: "Mammal",
      tags: ["Omnivore", "Mammal"],
      image: "https://upload.wikimedia.org/wikipedia/commons/4/44/Grizzly_Bear_in_Rocky_Mountains.jpg",
      images: [
        "https://upload.wikimedia.org/wikipedia/commons/4/44/Grizzly_Bear_in_Rocky_Mountains.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/d/d2/Grizzly_Bear_closeup.jpg"
      ],
      overviewText: "Grizzly Bears are powerful omnivores native to North America...",
      habitat: "Forests, Mountains",
      lifespan: "15-20 years",
      size: "Length: 1.8-2.4m",
      weight: "130-360 kg",
      distribution: "North America",
      conservationStatus: "Least Concern",
      physicalCharacteristics: "Thick fur, prominent shoulder hump",
      behavior: "Often solitary and territorial",
      dietDetails: "Berries, fish, and small mammals",
      reproduction: "Gestation period of 6-8 months",
      funFacts: ["Can run up to 48 km/h"],
      relatedAnimals: [
        { id: "eagle", name: "Bald Eagle", image: "https://upload.wikimedia.org/wikipedia/commons/1/1e/Haliaeetus_leucocephalus_-_Alaska.jpg" }
      ],
      references: ["National Park Service"]
    },
    // 20 Additional animals with public domain images
    {
      id: "tiger",
      name: "Bengal Tiger",
      scientificName: "Panthera tigris tigris",
      diet: "Carnivore",
      classification: "Mammal",
      tags: ["Carnivore", "Mammal", "Big Cat", "Striped"],
      image: "https://upload.wikimedia.org/wikipedia/commons/5/56/Bengal_Tiger_in_Nagpur.jpg",
      images: [
        "https://upload.wikimedia.org/wikipedia/commons/5/56/Bengal_Tiger_in_Nagpur.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/1/14/Tiger_in_Ranthambhore.jpg"
      ],
      overviewText: "The Bengal Tiger is a majestic and powerful predator native to Asia...",
      habitat: "Tropical forests, grasslands",
      lifespan: "8-10 years in the wild",
      size: "Length: up to 3.3m",
      weight: "100-260 kg",
      distribution: "India, Bangladesh, Nepal, Bhutan",
      conservationStatus: "Endangered",
      physicalCharacteristics: "Distinctive striped coat and muscular build",
      behavior: "Solitary and territorial",
      dietDetails: "Deer, wild boar, buffalo",
      reproduction: "Gestation period of 104 days",
      funFacts: ["Excellent swimmers", "Largest cat species"],
      relatedAnimals: [
        { id: "lion", name: "African Lion", image: "https://upload.wikimedia.org/wikipedia/commons/7/73/Lion_waiting_in_Namibia.jpg" },
        { id: "leopard", name: "Leopard", image: "https://upload.wikimedia.org/wikipedia/commons/7/71/Leopard_africa.jpg" }
      ],
      references: ["IUCN Red List"]
    },
    {
      id: "leopard",
      name: "Leopard",
      scientificName: "Panthera pardus",
      diet: "Carnivore",
      classification: "Mammal",
      tags: ["Carnivore", "Mammal", "Big Cat", "Spotted"],
      image: "https://upload.wikimedia.org/wikipedia/commons/7/71/Leopard_africa.jpg",
      images: [
        "https://upload.wikimedia.org/wikipedia/commons/7/71/Leopard_africa.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/2/28/Leopard_in_Tanzania.jpg"
      ],
      overviewText: "Leopards are adaptable big cats known for their beautiful spotted coats...",
      habitat: "Forests, mountains, savannas",
      lifespan: "12-17 years",
      size: "Length: up to 2.5m",
      weight: "30-90 kg",
      distribution: "Sub-Saharan Africa, Asia",
      conservationStatus: "Vulnerable",
      physicalCharacteristics: "Spotted fur and excellent climbing skills",
      behavior: "Solitary and stealthy hunters",
      dietDetails: "Small to medium-sized ungulates",
      reproduction: "Gestation of 90-105 days",
      funFacts: ["Great climbers", "Ambush predators"],
      relatedAnimals: [
        { id: "tiger", name: "Bengal Tiger", image: "https://upload.wikimedia.org/wikipedia/commons/5/56/Bengal_Tiger_in_Nagpur.jpg" }
      ],
      references: ["IUCN Red List"]
    },
    {
      id: "penguin",
      name: "Emperor Penguin",
      scientificName: "Aptenodytes forsteri",
      diet: "Carnivore",
      classification: "Bird",
      tags: ["Carnivore", "Bird", "Flightless"],
      image: "https://upload.wikimedia.org/wikipedia/commons/1/17/Emperor_Penguin_Manchot_empereur.jpg",
      images: [
        "https://upload.wikimedia.org/wikipedia/commons/1/17/Emperor_Penguin_Manchot_empereur.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/3/3c/Emperor_Penguins_in_Antarctica.jpg"
      ],
      overviewText: "Emperor Penguins are the largest of all penguin species, thriving in the harsh Antarctic climate...",
      habitat: "Antarctic",
      lifespan: "15-20 years",
      size: "Height: 1.1m",
      weight: "20-40 kg",
      distribution: "Antarctic region",
      conservationStatus: "Near Threatened",
      physicalCharacteristics: "Black and white plumage with a robust body",
      behavior: "Social, forming large breeding colonies",
      dietDetails: "Fish, krill, squid",
      reproduction: "Breed during the Antarctic winter",
      funFacts: ["Endure extreme cold", "Unique breeding cycles"],
      relatedAnimals: [],
      references: ["Antarctic Research"]
    },
    {
      id: "elephant-seal",
      name: "Northern Elephant Seal",
      scientificName: "Mirounga angustirostris",
      diet: "Carnivore",
      classification: "Mammal",
      tags: ["Carnivore", "Mammal", "Marine"],
      image: "https://upload.wikimedia.org/wikipedia/commons/5/5a/Northern_Elephant_Seal.jpg",
      images: [
        "https://upload.wikimedia.org/wikipedia/commons/5/5a/Northern_Elephant_Seal.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/4/4f/Northern_Elephant_Seal_at_Lost_Creek.jpg"
      ],
      overviewText: "Northern Elephant Seals are known for their impressive diving ability and massive size...",
      habitat: "Coastal regions and open ocean",
      lifespan: "14-20 years",
      size: "Length: up to 4.2m",
      weight: "1000-2300 kg",
      distribution: "Pacific Coast of North America",
      conservationStatus: "Least Concern",
      physicalCharacteristics: "Robust body with a trunk-like snout",
      behavior: "Social on land, solitary in water",
      dietDetails: "Fish and squid",
      reproduction: "Seasonal breeding on beaches",
      funFacts: ["Can hold their breath for over 20 minutes"],
      relatedAnimals: [],
      references: ["Marine Mammal Journal"]
    },
    {
      id: "koala",
      name: "Koala",
      scientificName: "Phascolarctos cinereus",
      diet: "Herbivore",
      classification: "Mammal",
      tags: ["Herbivore", "Mammal", "Marsupial"],
      image: "https://upload.wikimedia.org/wikipedia/commons/4/49/Koala_climbing_tree.jpg",
      images: [
        "https://upload.wikimedia.org/wikipedia/commons/4/49/Koala_climbing_tree.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/3/38/Koala_in_tree.jpg"
      ],
      overviewText: "Koalas are tree-dwelling marsupials known for their cuddly appearance and eucalyptus diet...",
      habitat: "Eucalyptus forests",
      lifespan: "13-18 years",
      size: "Length: 60-85 cm",
      weight: "4-15 kg",
      distribution: "Eastern Australia",
      conservationStatus: "Vulnerable",
      physicalCharacteristics: "Furry ears and stout body",
      behavior: "Mostly sedentary, sleeping up to 20 hours a day",
      dietDetails: "Eucalyptus leaves",
      reproduction: "Short gestation followed by extended pouch life",
      funFacts: ["Unique fingerprints"],
      relatedAnimals: [],
      references: ["Australian Koala Foundation"]
    },
    {
      id: "kangaroo",
      name: "Red Kangaroo",
      scientificName: "Macropus rufus",
      diet: "Herbivore",
      classification: "Mammal",
      tags: ["Herbivore", "Mammal", "Marsupial", "Jumping"],
      image: "https://upload.wikimedia.org/wikipedia/commons/7/76/Red_Kangaroo_-_Melbourne_Zoo.jpg",
      images: [
        "https://upload.wikimedia.org/wikipedia/commons/7/76/Red_Kangaroo_-_Melbourne_Zoo.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/2/24/Red_Kangaroo_Australia.jpg"
      ],
      overviewText: "Red Kangaroos are the largest marsupials, recognized for their powerful hind legs and leaps...",
      habitat: "Australian Outback",
      lifespan: "6-8 years in the wild",
      size: "Height: up to 2m",
      weight: "18-90 kg",
      distribution: "Australia",
      conservationStatus: "Least Concern",
      physicalCharacteristics: "Strong hind legs and muscular tail",
      behavior: "Social, often seen in groups",
      dietDetails: "Grasses and shrubs",
      reproduction: "Gestation period around 30-36 days",
      funFacts: ["Can cover 9 meters in a single leap"],
      relatedAnimals: [],
      references: ["Australian Wildlife Journal"]
    },
    {
      id: "panda",
      name: "Giant Panda",
      scientificName: "Ailuropoda melanoleuca",
      diet: "Herbivore",
      classification: "Mammal",
      tags: ["Herbivore", "Mammal", "Bear"],
      image: "https://upload.wikimedia.org/wikipedia/commons/0/0f/Giant_Panda_in_Beijing_Zoo.jpg",
      images: [
        "https://upload.wikimedia.org/wikipedia/commons/0/0f/Giant_Panda_in_Beijing_Zoo.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/9/97/Giant_Panda_eating.jpg"
      ],
      overviewText: "Giant Pandas are known for their distinctive black and white coat and bamboo diet...",
      habitat: "Temperate broadleaf and mixed forests",
      lifespan: "20 years in the wild",
      size: "Length: 1.2-1.5m",
      weight: "70-100 kg",
      distribution: "China",
      conservationStatus: "Vulnerable",
      physicalCharacteristics: "Round face with distinctive patches around the eyes",
      behavior: "Mostly solitary, spending much time eating bamboo",
      dietDetails: "Primarily bamboo with occasional small animals",
      reproduction: "Low birth rate with a long gestation period",
      funFacts: ["Icon of wildlife conservation"],
      relatedAnimals: [],
      references: ["WWF"]
    },
    {
      id: "polar-bear",
      name: "Polar Bear",
      scientificName: "Ursus maritimus",
      diet: "Carnivore",
      classification: "Mammal",
      tags: ["Carnivore", "Mammal", "Arctic"],
      image: "https://upload.wikimedia.org/wikipedia/commons/1/1f/Polar_Bear_-_Alaska.jpg",
      images: [
        "https://upload.wikimedia.org/wikipedia/commons/1/1f/Polar_Bear_-_Alaska.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/6/62/Polar_Bear_on_ice.jpg"
      ],
      overviewText: "Polar Bears are apex predators of the Arctic, well-adapted to life on sea ice...",
      habitat: "Arctic regions, sea ice",
      lifespan: "20-25 years",
      size: "Height: up to 3m when standing",
      weight: "350-700 kg",
      distribution: "Arctic Circle",
      conservationStatus: "Vulnerable",
      physicalCharacteristics: "Thick white fur and robust body",
      behavior: "Excellent swimmers and solitary hunters",
      dietDetails: "Primarily seals",
      reproduction: "Long gestation with delayed implantation",
      funFacts: ["Can swim for days in search of food"],
      relatedAnimals: [],
      references: ["Polar Bear International"]
    },
    {
      id: "wolf",
      name: "Gray Wolf",
      scientificName: "Canis lupus",
      diet: "Carnivore",
      classification: "Mammal",
      tags: ["Carnivore", "Mammal", "Pack Animal"],
      image: "https://upload.wikimedia.org/wikipedia/commons/1/15/Gray_Wolf_in_the_Forest.jpg",
      images: [
        "https://upload.wikimedia.org/wikipedia/commons/1/15/Gray_Wolf_in_the_Forest.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/7/76/Gray_Wolf_running.jpg"
      ],
      overviewText: "Gray Wolves are renowned for their pack behavior and vocal howls...",
      habitat: "Forests, tundra, and mountains",
      lifespan: "6-8 years in the wild",
      size: "Length: 1-1.5m",
      weight: "30-80 kg",
      distribution: "North America, Europe, Asia",
      conservationStatus: "Least Concern",
      physicalCharacteristics: "Thick fur and strong jaws",
      behavior: "Pack hunters with complex social structures",
      dietDetails: "Ungulates and smaller mammals",
      reproduction: "Gestation of about 63 days",
      funFacts: ["Howling is a key form of communication"],
      relatedAnimals: [],
      references: ["National Geographic"]
    },
    {
      id: "crocodile",
      name: "Nile Crocodile",
      scientificName: "Crocodylus niloticus",
      diet: "Carnivore",
      classification: "Reptile",
      tags: ["Carnivore", "Reptile", "Aquatic"],
      image: "https://upload.wikimedia.org/wikipedia/commons/6/6b/Nile_Crocodile.jpg",
      images: [
        "https://upload.wikimedia.org/wikipedia/commons/6/6b/Nile_Crocodile.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/d/dd/Nile_crocodile_closeup.jpg"
      ],
      overviewText: "Nile Crocodiles are large aquatic reptiles found across Sub-Saharan Africa...",
      habitat: "Rivers and lakes",
      lifespan: "70-100 years",
      size: "Length: up to 6m",
      weight: "400-1000 kg",
      distribution: "Sub-Saharan Africa",
      conservationStatus: "Least Concern",
      physicalCharacteristics: "Powerful jaws and rugged, armored skin",
      behavior: "Ambush predators with stealthy approaches",
      dietDetails: "Fish, mammals, and birds",
      reproduction: "Lays 20-60 eggs",
      funFacts: ["Can remain submerged for long periods"],
      relatedAnimals: [],
      references: ["IUCN Red List"]
    },
    {
      id: "snake",
      name: "King Cobra",
      scientificName: "Ophiophagus hannah",
      diet: "Carnivore",
      classification: "Reptile",
      tags: ["Carnivore", "Reptile", "Venomous"],
      image: "https://upload.wikimedia.org/wikipedia/commons/1/17/King_Cobra_2005.jpg",
      images: [
        "https://upload.wikimedia.org/wikipedia/commons/1/17/King_Cobra_2005.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/0/0d/King_Cobra_in_Sunset.jpg"
      ],
      overviewText: "King Cobras are the longest venomous snakes, recognized for their potent venom...",
      habitat: "Forests and grasslands in South and Southeast Asia",
      lifespan: "20 years",
      size: "Length: up to 5.5m",
      weight: "Up to 6 kg",
      distribution: "South and Southeast Asia",
      conservationStatus: "Vulnerable",
      physicalCharacteristics: "Hooded head with venomous fangs",
      behavior: "Solitary and territorial",
      dietDetails: "Other snakes and small mammals",
      reproduction: "Lays eggs",
      funFacts: ["Can raise a significant portion of its body off the ground"],
      relatedAnimals: [],
      references: ["IUCN Red List"]
    },
    {
      id: "chameleon",
      name: "Veiled Chameleon",
      scientificName: "Chamaeleo calyptratus",
      diet: "Insectivore",
      classification: "Reptile",
      tags: ["Insectivore", "Reptile", "Color-changing"],
      image: "https://upload.wikimedia.org/wikipedia/commons/4/4a/Veiled_Chameleon.jpg",
      images: [
        "https://upload.wikimedia.org/wikipedia/commons/4/4a/Veiled_Chameleon.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/6/63/Veiled_Chameleon_closeup.jpg"
      ],
      overviewText: "Veiled Chameleons are celebrated for their ability to change color and their distinctive head crest...",
      habitat: "Arid, rocky regions in the Middle East",
      lifespan: "5-7 years",
      size: "Length: up to 60 cm",
      weight: "Up to 0.5 kg",
      distribution: "Parts of the Middle East and Africa",
      conservationStatus: "Least Concern",
      physicalCharacteristics: "Distinct head crest and independently moving eyes",
      behavior: "Generally territorial and slow-moving",
      dietDetails: "Insects and small invertebrates",
      reproduction: "Lays eggs",
      funFacts: ["Can alter color based on environment and mood"],
      relatedAnimals: [],
      references: ["Reptile Database"]
    },
    {
      id: "frog",
      name: "Red-eyed Tree Frog",
      scientificName: "Agalychnis callidryas",
      diet: "Insectivore",
      classification: "Amphibian",
      tags: ["Insectivore", "Amphibian", "Colorful"],
      image: "https://upload.wikimedia.org/wikipedia/commons/8/89/Red-eyed_tree_frog.jpg",
      images: [
        "https://upload.wikimedia.org/wikipedia/commons/8/89/Red-eyed_tree_frog.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/e/e3/Red-eyed_tree_frog_in_tree.jpg"
      ],
      overviewText: "Red-eyed Tree Frogs are celebrated for their vibrant red eyes and striking coloration...",
      habitat: "Rainforests of Central America",
      lifespan: "5-10 years",
      size: "Length: around 7 cm",
      weight: "Up to 30 grams",
      distribution: "Central America",
      conservationStatus: "Least Concern",
      physicalCharacteristics: "Bright green body with red eyes",
      behavior: "Arboreal and predominantly nocturnal",
      dietDetails: "Insects and small invertebrates",
      reproduction: "Lays eggs in water",
      funFacts: ["Exceptional camouflage abilities"],
      relatedAnimals: [],
      references: ["Amphibian Ark"]
    },
    {
      id: "dolphin",
      name: "Bottlenose Dolphin",
      scientificName: "Tursiops truncatus",
      diet: "Carnivore",
      classification: "Mammal",
      tags: ["Carnivore", "Mammal", "Marine"],
      image: "https://upload.wikimedia.org/wikipedia/commons/4/4f/Bottlenose_dolphin.jpg",
      images: [
        "https://upload.wikimedia.org/wikipedia/commons/4/4f/Bottlenose_dolphin.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/9/95/Bottlenose_dolphin_in_water.jpg"
      ],
      overviewText: "Bottlenose Dolphins are intelligent and sociable marine mammals known for their playful behavior...",
      habitat: "Oceans and coastal areas worldwide",
      lifespan: "20-30 years",
      size: "Length: 2-4m",
      weight: "150-650 kg",
      distribution: "Worldwide",
      conservationStatus: "Least Concern",
      physicalCharacteristics: "Streamlined body with a curved dorsal fin",
      behavior: "Highly social and acrobatic",
      dietDetails: "Fish and squid",
      reproduction: "Gestation period of around 12 months",
      funFacts: ["Use echolocation to navigate"],
      relatedAnimals: [],
      references: ["Marine Mammal Institute"]
    },
    {
      id: "shark",
      name: "Great White Shark",
      scientificName: "Carcharodon carcharias",
      diet: "Carnivore",
      classification: "Fish",
      tags: ["Carnivore", "Fish", "Apex Predator"],
      image: "https://upload.wikimedia.org/wikipedia/commons/5/56/Great_white_shark.jpg",
      images: [
        "https://upload.wikimedia.org/wikipedia/commons/5/56/Great_white_shark.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/2/29/Great_white_shark_closeup.jpg"
      ],
      overviewText: "Great White Sharks are formidable apex predators of the ocean, widely recognized for their size and strength...",
      habitat: "Coastal and offshore waters in temperate zones",
      lifespan: "70 years",
      size: "Length: up to 6m",
      weight: "Up to 2,268 kg",
      distribution: "Worldwide in temperate waters",
      conservationStatus: "Vulnerable",
      physicalCharacteristics: "Robust build with a powerful jaw",
      behavior: "Solitary, ambush predators",
      dietDetails: "Seals, fish, and sea lions",
      reproduction: "Ovoviviparous",
      funFacts: ["Iconic apex predator"],
      relatedAnimals: [],
      references: ["National Geographic"]
    },
    {
      id: "octopus",
      name: "Common Octopus",
      scientificName: "Octopus vulgaris",
      diet: "Carnivore",
      classification: "Cephalopod",
      tags: ["Carnivore", "Cephalopod", "Intelligent"],
      image: "https://upload.wikimedia.org/wikipedia/commons/9/93/Octopus_vulgaris.jpg",
      images: [
        "https://upload.wikimedia.org/wikipedia/commons/9/93/Octopus_vulgaris.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/3/30/Octopus.jpg"
      ],
      overviewText: "Common Octopuses are known for their intelligence and remarkable camouflage abilities...",
      habitat: "Oceans and coral reefs worldwide",
      lifespan: "1-2 years",
      size: "Length: up to 1m",
      weight: "Up to 10 kg",
      distribution: "Worldwide",
      conservationStatus: "Not Evaluated",
      physicalCharacteristics: "Eight flexible arms and soft body",
      behavior: "Solitary and curious",
      dietDetails: "Crustaceans and small fish",
      reproduction: "Lays clusters of eggs",
      funFacts: ["Can squeeze through tiny openings"],
      relatedAnimals: [],
      references: ["Marine Biology Journal"]
    },
    {
      id: "seahorse",
      name: "Seahorse",
      scientificName: "Hippocampus kuda",
      diet: "Carnivore",
      classification: "Fish",
      tags: ["Carnivore", "Fish", "Unique"],
      image: "https://upload.wikimedia.org/wikipedia/commons/6/6f/Seahorse_%28Hippocampus_kuda%29.jpg",
      images: [
        "https://upload.wikimedia.org/wikipedia/commons/6/6f/Seahorse_%28Hippocampus_kuda%29.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/1/14/Seahorse_Closeup.jpg"
      ],
      overviewText: "Seahorses are fascinating for their upright swimming posture and unique reproductive behavior...",
      habitat: "Coral reefs and seagrass beds",
      lifespan: "1-5 years",
      size: "Length: 10-30 cm",
      weight: "Up to 0.2 kg",
      distribution: "Worldwide in tropical and temperate waters",
      conservationStatus: "Vulnerable",
      physicalCharacteristics: "Curved snout and bony armor",
      behavior: "Slow swimmers with monogamous pair bonding",
      dietDetails: "Small crustaceans and plankton",
      reproduction: "Males carry eggs in a brood pouch",
      funFacts: ["Unique reproductive role reversal"],
      relatedAnimals: [],
      references: ["Marine Conservation Institute"]
    },
    {
      id: "butterfly",
      name: "Monarch Butterfly",
      scientificName: "Danaus plexippus",
      diet: "Herbivore",
      classification: "Insect",
      tags: ["Herbivore", "Insect", "Migratory"],
      image: "https://upload.wikimedia.org/wikipedia/commons/8/80/Monarch_Butterfly_Danaus_plexippus.jpg",
      images: [
        "https://upload.wikimedia.org/wikipedia/commons/8/80/Monarch_Butterfly_Danaus_plexippus.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/5/5d/Monarch_butterfly_on_flower.jpg"
      ],
      overviewText: "Monarch Butterflies are renowned for their extensive migratory journeys across North America...",
      habitat: "Meadows, fields, and gardens",
      lifespan: "Up to 6 weeks as adults",
      size: "Wingspan: 8-10 cm",
      weight: "Up to 0.5 g",
      distribution: "North and Central America",
      conservationStatus: "Near Threatened",
      physicalCharacteristics: "Vivid orange and black wings with white spots",
      behavior: "Notable for long-distance migration",
      dietDetails: "Nectar from various flowers",
      reproduction: "Lay clusters of eggs on milkweed",
      funFacts: ["Migrates thousands of kilometers"],
      relatedAnimals: [],
      references: ["Butterfly Conservation"]
    },
    {
      id: "bee",
      name: "Honey Bee",
      scientificName: "Apis mellifera",
      diet: "Herbivore",
      classification: "Insect",
      tags: ["Herbivore", "Insect", "Pollinator"],
      image: "https://upload.wikimedia.org/wikipedia/commons/5/55/Honey_bee_close_up.jpg",
      images: [
        "https://upload.wikimedia.org/wikipedia/commons/5/55/Honey_bee_close_up.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/a/a8/Honey_bee_on_flower.jpg"
      ],
      overviewText: "Honey Bees are vital pollinators in many ecosystems and play a crucial role in agriculture...",
      habitat: "Gardens, meadows, and forests",
      lifespan: "5-6 weeks for workers; queens live longer",
      size: "Length: around 1.2 cm",
      weight: "Up to 0.1 g",
      distribution: "Worldwide",
      conservationStatus: "Not Evaluated",
      physicalCharacteristics: "Fuzzy body with distinctive stripes",
      behavior: "Highly social and organized within hives",
      dietDetails: "Nectar and pollen",
      reproduction: "Queens continuously lay eggs",
      funFacts: ["Essential for plant pollination"],
      relatedAnimals: [],
      references: ["Entomology Journal"]
    },
    {
      id: "platypus",
      name: "Platypus",
      scientificName: "Ornithorhynchus anatinus",
      diet: "Carnivore",
      classification: "Mammal",
      tags: ["Carnivore", "Mammal", "Monotreme"],
      image: "https://upload.wikimedia.org/wikipedia/commons/0/0b/Platypus.jpg",
      images: [
        "https://upload.wikimedia.org/wikipedia/commons/0/0b/Platypus.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/e/e8/Platypus_-_National_Photographic_Archive.jpg"
      ],
      overviewText: "The Platypus is a unique egg-laying mammal notable for its duck-bill and beaver-like tail...",
      habitat: "Freshwater rivers and lakes",
      lifespan: "10-17 years",
      size: "Length: 40-60 cm",
      weight: "Up to 2.4 kg",
      distribution: "Eastern Australia",
      conservationStatus: "Near Threatened",
      physicalCharacteristics: "Duck-bill, webbed feet, and dense fur",
      behavior: "Mostly nocturnal and solitary",
      dietDetails: "Small aquatic invertebrates",
      reproduction: "Egg-laying with an incubation period of about 10 days",
      funFacts: ["One of the few egg-laying mammals"],
      relatedAnimals: [],
      references: ["Australian Museum"]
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
