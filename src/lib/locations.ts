export const DISTRICTS = [
  // Wayanad (primary)
  "Kalpetta",
  "Sulthan Bathery",
  "Mananthavady",
  "Vythiri",
  "Meenangadi",
  // Kerala
  "Kozhikode",
  "Kannur",
  "Kasaragod",
  "Malappuram",
  "Palakkad",
  "Thrissur",
  "Ernakulam",
  "Kochi",
  "Idukki",
  "Kottayam",
  "Alappuzha",
  "Pathanamthitta",
  "Kollam",
  "Thiruvananthapuram",
  // Karnataka
  "Mysuru",
  "Mangaluru",
  "Bengaluru",
  "Coorg",
  // Tamil Nadu
  "Coimbatore",
  "Ooty",
  "Chennai",
] as const;

export type District = (typeof DISTRICTS)[number];
