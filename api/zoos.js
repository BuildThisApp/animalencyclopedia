// api/zoos.js — UK zoos API (Vercel serverless function, same style as api/animalData.js)
//
// Endpoints:
//   /api/zoos                      -> all zoos
//   /api/zoos?id=chester-zoo       -> one zoo
//   /api/zoos?animal=elephant      -> zoos that keep that animal (uses ids from animalData.js)
//   /api/zoos?country=Scotland     -> England | Scotland | Wales | Northern Ireland
//   /api/zoos?lat=51.5&lng=-0.12   -> sorted by distance (adds distanceKm); add &limit=5
//
// NOTE: coordinates are approximate (city-level to site-level) and the `animals`
// lists are starter data — check each zoo's website before relying on them.

const zoos = [
  { id: "london-zoo", name: "ZSL London Zoo", city: "London", country: "England", lat: 51.5353, lng: -0.1534, website: "https://www.londonzoo.org", animals: ["giraffe", "lion", "tiger", "gorilla", "penguin"] },
  { id: "whipsnade-zoo", name: "ZSL Whipsnade Zoo", city: "Dunstable", country: "England", lat: 51.8487, lng: -0.5441, website: "https://www.whipsnadezoo.org", animals: ["elephant", "giraffe", "rhinoceros", "lion", "cheetah"] },
  { id: "chester-zoo", name: "Chester Zoo", city: "Chester", country: "England", lat: 53.2268, lng: -2.8840, website: "https://www.chesterzoo.org", animals: ["elephant", "giraffe", "rhinoceros", "jaguar", "chimpanzee"] },
  { id: "bristol-zoo-project", name: "Bristol Zoo Project", city: "Bristol", country: "England", lat: 51.5410, lng: -2.5890, website: "https://bristolzoo.org.uk", animals: ["gorilla", "zebra", "lion", "giraffe"] },
  { id: "twycross-zoo", name: "Twycross Zoo", city: "Atherstone", country: "England", lat: 52.6375, lng: -1.5175, website: "https://twycrosszoo.org", animals: ["gorilla", "chimpanzee", "orangutan", "snow-leopard"] },
  { id: "colchester-zoo", name: "Colchester Zoo", city: "Colchester", country: "England", lat: 51.8582, lng: 0.8297, website: "https://www.colchester-zoo.com", animals: ["elephant", "giraffe", "rhinoceros", "lion", "tiger"] },
  { id: "marwell-zoo", name: "Marwell Zoo", city: "Winchester", country: "England", lat: 50.9921, lng: -1.2808, website: "https://www.marwell.org.uk", animals: ["giraffe", "zebra", "rhinoceros", "snow-leopard", "tiger"] },
  { id: "paignton-zoo", name: "Paignton Zoo", city: "Paignton", country: "England", lat: 50.4297, lng: -3.5845, website: "https://www.paigntonzoo.org.uk", animals: ["giraffe", "rhinoceros", "lion", "gorilla"] },
  { id: "dudley-zoo", name: "Dudley Zoo and Castle", city: "Dudley", country: "England", lat: 52.5133, lng: -2.0817, website: "https://www.dudleyzoo.org.uk", animals: ["lion", "tiger", "giraffe", "penguin"] },
  { id: "yorkshire-wildlife-park", name: "Yorkshire Wildlife Park", city: "Doncaster", country: "England", lat: 53.4950, lng: -1.0480, website: "https://www.yorkshirewildlifepark.com", animals: ["polar-bear", "lion", "tiger", "giraffe"] },
  { id: "blackpool-zoo", name: "Blackpool Zoo", city: "Blackpool", country: "England", lat: 53.8167, lng: -3.0105, website: "https://www.blackpoolzoo.org.uk", animals: ["elephant", "giraffe", "gorilla", "lion"] },
  { id: "knowsley-safari", name: "Knowsley Safari", city: "Prescot", country: "England", lat: 53.4316, lng: -2.8200, website: "https://www.knowsleysafari.co.uk", animals: ["elephant", "rhinoceros", "lion", "giraffe"] },
  { id: "longleat-safari", name: "Longleat Safari Park", city: "Warminster", country: "England", lat: 51.1866, lng: -2.2768, website: "https://www.longleat.co.uk", animals: ["lion", "tiger", "giraffe", "rhinoceros", "gorilla"] },
  { id: "west-midland-safari", name: "West Midland Safari Park", city: "Bewdley", country: "England", lat: 52.3804, lng: -2.2797, website: "https://www.wmsp.co.uk", animals: ["elephant", "lion", "giraffe", "rhinoceros"] },
  { id: "woburn-safari", name: "Woburn Safari Park", city: "Woburn", country: "England", lat: 51.9840, lng: -0.6060, website: "https://www.woburnsafari.co.uk", animals: ["elephant", "lion", "tiger", "giraffe", "rhinoceros"] },
  { id: "port-lympne", name: "Port Lympne Safari Park", city: "Hythe", country: "England", lat: 51.0750, lng: 1.0230, website: "https://www.aspinallfoundation.org/port-lympne", animals: ["gorilla", "rhinoceros", "lion", "giraffe"] },
  { id: "howletts", name: "Howletts Wild Animal Park", city: "Canterbury", country: "England", lat: 51.2690, lng: 1.1560, website: "https://www.aspinallfoundation.org/howletts", animals: ["gorilla", "elephant", "tiger"] },
  { id: "banham-zoo", name: "Banham Zoo", city: "Norwich", country: "England", lat: 52.4520, lng: 1.0400, website: "https://www.banhamzoo.co.uk", animals: ["giraffe", "tiger", "snow-leopard"] },
  { id: "flamingo-land", name: "Flamingo Land", city: "Malton", country: "England", lat: 54.2085, lng: -0.8070, website: "https://www.flamingoland.co.uk", animals: ["giraffe", "rhinoceros", "lion", "tiger"] },
  { id: "south-lakes-safari", name: "South Lakes Safari Zoo", city: "Dalton-in-Furness", country: "England", lat: 54.1550, lng: -3.1940, website: "https://www.safarizoo.co.uk", animals: ["giraffe", "rhinoceros", "lion"] },
  { id: "drusillas-park", name: "Drusillas Park", city: "Alfriston", country: "England", lat: 50.8240, lng: 0.1550, website: "https://www.drusillas.co.uk", animals: ["penguin", "meerkat"] },
  { id: "edinburgh-zoo", name: "Edinburgh Zoo", city: "Edinburgh", country: "Scotland", lat: 55.9425, lng: -3.2700, website: "https://www.edinburghzoo.org.uk", animals: ["penguin", "lion", "chimpanzee", "koala"] },
  { id: "highland-wildlife-park", name: "Highland Wildlife Park", city: "Kingussie", country: "Scotland", lat: 57.1040, lng: -3.9640, website: "https://www.highlandwildlifepark.org.uk", animals: ["polar-bear", "snow-leopard", "tiger"] },
  { id: "blair-drummond", name: "Blair Drummond Safari Park", city: "Stirling", country: "Scotland", lat: 56.1690, lng: -4.0090, website: "https://www.blairdrummond.com", animals: ["elephant", "lion", "giraffe", "rhinoceros"] },
  { id: "five-sisters-zoo", name: "Five Sisters Zoo", city: "West Calder", country: "Scotland", lat: 55.8530, lng: -3.5620, website: "https://www.fivesisterszoo.co.uk", animals: ["lion", "bear"] },
  { id: "welsh-mountain-zoo", name: "Welsh Mountain Zoo", city: "Colwyn Bay", country: "Wales", lat: 53.2930, lng: -3.7420, website: "https://www.welshmountainzoo.org", animals: ["chimpanzee", "snow-leopard", "penguin"] },
  { id: "folly-farm", name: "Folly Farm", city: "Kilgetty", country: "Wales", lat: 51.7470, lng: -4.7470, website: "https://www.folly-farm.co.uk", animals: ["giraffe", "lion", "rhinoceros", "penguin"] },
  { id: "belfast-zoo", name: "Belfast Zoo", city: "Belfast", country: "Northern Ireland", lat: 54.6570, lng: -5.9480, website: "https://www.belfastzoo.co.uk", animals: ["elephant", "giraffe", "gorilla", "lion"] },
];

function distanceKm(lat1, lng1, lat2, lng2) {
  const R = 6371, toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1), dLng = toRad(lng2 - lng1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return Math.round(2 * R * Math.asin(Math.sqrt(a)) * 10) / 10;
}

export default function handler(req, res) {
  const { id, animal, country, lat, lng, limit } = req.query || {};
  res.setHeader("Cache-Control", "s-maxage=86400, stale-while-revalidate");

  if (id) {
    const zoo = zoos.find((z) => z.id === id);
    return zoo ? res.status(200).json(zoo) : res.status(404).json({ error: "Zoo not found" });
  }

  let result = zoos;
  if (animal) result = result.filter((z) => z.animals.includes(String(animal).toLowerCase()));
  if (country) result = result.filter((z) => z.country.toLowerCase() === String(country).toLowerCase());

  const la = parseFloat(lat), ln = parseFloat(lng);
  if (!isNaN(la) && !isNaN(ln)) {
    result = result
      .map((z) => ({ ...z, distanceKm: distanceKm(la, ln, z.lat, z.lng) }))
      .sort((a, b) => a.distanceKm - b.distanceKm);
  }

  const n = parseInt(limit, 10);
  if (n > 0) result = result.slice(0, n);

  res.status(200).json({ count: result.length, zoos: result });
}
