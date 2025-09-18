const { seedSuperAdmin } = require("./superadmin");
const { seedLocations } = require("./locations");
const { seedTravels } = require("./travels");
const { seedUsers } = require("./users");
const { seedBuses } = require("./buses");

const runSeed = async () => {
  console.log("🌱 Starting database seeding...");
  
  try {
    // Seed in order of dependencies
    await seedSuperAdmin();
    await seedLocations();
    await seedTravels();
    await seedUsers();
    await seedBuses(); // This needs locations, travels, and owners to exist
    
    console.log("🎉 Database seeding completed successfully!");
  } catch (error) {
    console.error("❌ Error during seeding:", error);
  }
};

module.exports = runSeed;
