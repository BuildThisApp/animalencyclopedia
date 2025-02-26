// api/animalData.js (Vercel serverless function)
export default function handler(req, res) {
  const animalData = [
    { id: 1, name: 'African Elephant', scientific: 'Loxodonta africana', imageUrl: '/api/placeholder/400/320' },
    { id: 2, name: 'Giraffe', scientific: 'Giraffa camelopardalis', imageUrl: '/api/placeholder/400/320' },
    { id: 3, name: 'Giant Panda', scientific: 'Ailuropoda melanoleuca', imageUrl: '/api/placeholder/400/320' },
    { id: 4, name: 'Koala', scientific: 'Phascolarctos cinereus', imageUrl: '/api/placeholder/400/320' },
    // Add more animals here...
  ];

  res.status(200).json(animalData); // Return the list of animals
}
