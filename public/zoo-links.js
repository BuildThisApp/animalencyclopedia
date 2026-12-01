// public/zoo-links.js — adds "Where it lives" (GBIF map) and "See it in a UK zoo"
// to animal-info.html. Add before </body> in animal-info.html:
//
//   <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
//   <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
//   <script src="zoo-links.js"></script>

(async function () {
  const id = new URLSearchParams(location.search).get("id");
  if (!id) return;

  const pretty = (s) => s.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  const container = document.querySelector("main") || document.body;

  const section = document.createElement("section");
  section.className = "zoo-links-section";
  section.style.cssText = "margin:24px 0;";
  section.innerHTML = `
    <h2>Where it lives in the wild</h2>
    <div id="range-map" style="height:360px;border-radius:12px;margin-bottom:6px;"></div>
    <small>Sightings data: <a href="https://www.gbif.org" target="_blank" rel="noopener">GBIF</a></small>
    <h2 style="margin-top:24px;">See it in a UK zoo</h2>
    <div id="zoo-matches">Loading…</div>`;
  container.appendChild(section);

  // 1) Wild range map from GBIF, using the animal's scientific name
  try {
    const data = await (await fetch("/api/animalData")).json();
    const animals = Array.isArray(data) ? data : data.animals || [];
    const animal = animals.find((a) => a.id === id);
    const map = L.map("range-map").setView([20, 0], 2);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
    }).addTo(map);

    if (animal && animal.scientificName) {
      const match = await (await fetch(
        "https://api.gbif.org/v1/species/match?name=" + encodeURIComponent(animal.scientificName)
      )).json();
      if (match.usageKey) {
        L.tileLayer(
          `https://api.gbif.org/v2/map/occurrence/density/{z}/{x}/{y}@1x.png?taxonKey=${match.usageKey}&style=orange.marker&bin=hex&hexPerTile=40`,
          { opacity: 0.85 }
        ).addTo(map);
      }
    }
  } catch (e) {
    document.getElementById("range-map").textContent = "Range map unavailable.";
  }

  // 2) UK zoos that keep this animal
  try {
    const { zoos } = await (await fetch("/api/zoos?animal=" + encodeURIComponent(id))).json();
    const el = document.getElementById("zoo-matches");
    if (!zoos.length) {
      el.innerHTML = `<p>We don't know of a UK zoo with this animal yet. <a href="zoos.html">Browse all UK zoos</a></p>`;
      return;
    }
    el.innerHTML =
      `<ul style="padding-left:18px;">` +
      zoos.map((z) => `<li><a href="${z.website}" target="_blank" rel="noopener">${z.name}</a> — ${z.city}, ${z.country}</li>`).join("") +
      `</ul><a href="zoos.html?animal=${encodeURIComponent(id)}">See them on a map →</a>`;
  } catch (e) {
    document.getElementById("zoo-matches").textContent = "Zoo list unavailable.";
  }
})();
