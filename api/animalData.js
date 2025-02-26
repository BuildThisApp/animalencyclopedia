// api/animalData.js
import { getAnimalInfo } from './db'; // Hypothetical function to get data from a database

export default async function handler(req, res) {
  try {
    const data = await getAnimalInfo(); // Querying database or external API
    res.status(200).json(data); // Send data back as JSON
  } catch (error) {
    res.status(500).json({ error: 'Could not fetch animal data' });
  }
}