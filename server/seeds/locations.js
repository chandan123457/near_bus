const Location = require("../models/Location");

const locationData = [
  // Major cities in Nepal
  { name: "Kathmandu", district: "Kathmandu" },
  { name: "Pokhara", district: "Kaski" },
  { name: "Chitwan", district: "Chitwan" },
  { name: "Lumbini", district: "Rupandehi" },
  { name: "Biratnagar", district: "Morang" },
  { name: "Birgunj", district: "Parsa" },
  { name: "Dharan", district: "Sunsari" },
  { name: "Butwal", district: "Rupandehi" },
  { name: "Hetauda", district: "Makwanpur" },
  { name: "Janakpur", district: "Dhanusha" },
  { name: "Nepalgunj", district: "Banke" },
  { name: "Bhairahawa", district: "Rupandehi" },
  { name: "Dhangadhi", district: "Kailali" },
  { name: "Mahendranagar", district: "Kanchanpur" },
  { name: "Ilam", district: "Ilam" },
  { name: "Gorkha", district: "Gorkha" },
  { name: "Tansen", district: "Palpa" },
  { name: "Syangja", district: "Syangja" },
  { name: "Baglung", district: "Baglung" },
  { name: "Bandipur", district: "Tanahun" }
];

exports.seedLocations = async () => {
  try {
    // Check if locations already exist
    const existingLocations = await Location.countDocuments();
    if (existingLocations > 0) {
      console.log("Locations already seeded, skipping...");
      return;
    }

    // Insert all locations
    await Location.insertMany(locationData);
    console.log("✅ Locations seeded successfully - " + locationData.length + " locations added");
  } catch (error) {
    console.error("❌ Error seeding locations:", error);
  }
};