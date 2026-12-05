export interface BiharDistrict {
  name: string;
  zone: "Zone I (North-West Alluvial)" | "Zone II (North-East Alluvial)" | "Zone IIIA (South-East Alluvial)" | "Zone IIIB (South-West Alluvial)";
  soilNote: string;
  kvkReference: string;
}

export const BIHAR_DISTRICTS: BiharDistrict[] = [
  {
    name: "Patna",
    zone: "Zone IIIB (South-West Alluvial)",
    soilNote: "Clay loam to heavy alluvial (Tal & Diara tracts common); check drainage during early Rabi.",
    kvkReference: "KVK Barh, Patna",
  },
  {
    name: "Purnia",
    zone: "Zone II (North-East Alluvial)",
    soilNote: "Sandy loam to silty loam, slightly acidic; major winter & Kharif maize belt.",
    kvkReference: "KVK Jalalgarh, Purnia",
  },
  {
    name: "Bhagalpur",
    zone: "Zone IIIA (South-East Alluvial)",
    soilNote: "Alluvial Gangetic plains; BAU Sabour research zone.",
    kvkReference: "KVK Sabour, Bhagalpur",
  },
  {
    name: "Samastipur",
    zone: "Zone I (North-West Alluvial)",
    soilNote: "Calcareous alluvial soil; RPCAU Pusa research zone.",
    kvkReference: "KVK Birauli, Samastipur",
  },
  {
    name: "Muzaffarpur",
    zone: "Zone I (North-West Alluvial)",
    soilNote: "Calcareous sandy loam; monitor zinc deficiency in paddy-wheat systems.",
    kvkReference: "KVK Saraiya, Muzaffarpur",
  },
  {
    name: "Katihar",
    zone: "Zone II (North-East Alluvial)",
    soilNote: "Silty loam with high winter maize intensity; avoid waterlogging.",
    kvkReference: "KVK Katihar",
  },
  {
    name: "Gaya",
    zone: "Zone IIIB (South-West Alluvial)",
    soilNote: "Older alluvial / clay loam; moisture conservation critical under limited irrigation.",
    kvkReference: "KVK Manpur, Gaya",
  },
  {
    name: "Nalanda",
    zone: "Zone IIIB (South-West Alluvial)",
    soilNote: "Medium to heavy alluvial plains; strong rice-wheat cropping system.",
    kvkReference: "KVK Harnaut, Nalanda",
  },
];