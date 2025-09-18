const Travel = require("../models/Travel");

const travelData = [
  { name: "Golden Travels" },
  { name: "Buddha Air Travel" },
  { name: "Himalayan Express" },
  { name: "Nepal Yatayat" },
  { name: "Sajha Yatayat" },
  { name: "Greenline Tours" },
  { name: "Tourist Bus Service" },
  { name: "Deluxe Travel Service" },
  { name: "Mountain Express" },
  { name: "Valley Transport" },
  { name: "Royal Journey" },
  { name: "Comfort Line" },
  { name: "Safe Journey" },
  { name: "Fast Track Travel" },
  { name: "City Express" }
];

exports.seedTravels = async () => {
  try {
    // Check if travels already exist
    const existingTravels = await Travel.countDocuments();
    if (existingTravels > 0) {
      console.log("Travel companies already seeded, skipping...");
      return;
    }

    // Insert all travel companies
    await Travel.insertMany(travelData);
    console.log("✅ Travel companies seeded successfully - " + travelData.length + " companies added");
  } catch (error) {
    console.error("❌ Error seeding travel companies:", error);
  }
};