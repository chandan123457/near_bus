const Bus = require("../models/Bus");
const Location = require("../models/Location");
const Travel = require("../models/Travel");
const Owner = require("../models/Owner");

exports.seedBuses = async () => {
  try {
    // Check if buses already exist
    const existingBuses = await Bus.countDocuments();
    if (existingBuses > 0) {
      console.log("Buses already seeded, skipping...");
      return;
    }

    // Get locations, travels, and owners
    const locations = await Location.find();
    const travels = await Travel.find();
    const owners = await Owner.find();

    if (locations.length === 0 || travels.length === 0 || owners.length === 0) {
      console.log("⚠️  Cannot seed buses: Missing required data");
      console.log(`Found: ${locations.length} locations, ${travels.length} travels, ${owners.length} owners`);
      return;
    }

    // Create a map of locations by name for easy access
    const locationMap = {};
    locations.forEach(loc => {
      locationMap[loc.name] = loc._id;
    });

    // Define popular bus routes with multiple buses per route
    const busRoutes = [
      // Kathmandu to other cities
      {
        from: "Kathmandu", to: "Pokhara", 
        buses: [
          {name: "Kathmandu Express", type: "AC", busNumber: "BA 1 KHA 1234", fare: 1500, time: "06:00 AM"},
          {name: "Pokhara Deluxe", type: "Delux", busNumber: "BA 2 GA 5678", fare: 1200, time: "08:00 AM"},
          {name: "Tourist Comfort", type: "Suspense AC", busNumber: "BA 3 JHA 9012", fare: 1800, time: "10:00 AM"}
        ]
      },
      {
        from: "Kathmandu", to: "Chitwan",
        buses: [
          {name: "Chitwan Safari", type: "Normal", busNumber: "BA 4 CHA 3456", fare: 800, time: "07:00 AM"},
          {name: "Jungle Express", type: "Delux", busNumber: "BA 5 TA 7890", fare: 1000, time: "09:00 AM"}
        ]
      },
      {
        from: "Kathmandu", to: "Lumbini",
        buses: [
          {name: "Lumbini Express", type: "AC", busNumber: "BA 6 THA 2468", fare: 1600, time: "06:30 AM"},
          {name: "Buddha Journey", type: "Suspense Delux", busNumber: "BA 7 DA 1357", fare: 1400, time: "08:30 AM"}
        ]
      },
      {
        from: "Kathmandu", to: "Biratnagar",
        buses: [
          {name: "Eastern Highway", type: "AC", busNumber: "BA 8 NA 9753", fare: 2000, time: "07:00 PM"},
          {name: "Night Rider", type: "Suspense AC", busNumber: "BA 9 PA 8642", fare: 2200, time: "09:00 PM"}
        ]
      },
      {
        from: "Kathmandu", to: "Butwal",
        buses: [
          {name: "Valley Shuttle", type: "Delux", busNumber: "BA 10 FA 7531", fare: 1100, time: "08:00 AM"},
          {name: "West Express", type: "Normal", busNumber: "BA 11 BA 9642", fare: 900, time: "02:00 PM"}
        ]
      },
      // Return routes
      {
        from: "Pokhara", to: "Kathmandu",
        buses: [
          {name: "Mountain View Return", type: "AC", busNumber: "BA 12 LA 8531", fare: 1500, time: "07:00 AM"},
          {name: "Lake City Express", type: "Delux", busNumber: "BA 13 MA 7420", fare: 1200, time: "09:00 AM"},
          {name: "Annapurna Comfort", type: "Suspense AC", busNumber: "BA 14 VA 6309", fare: 1800, time: "11:00 AM"}
        ]
      },
      {
        from: "Chitwan", to: "Kathmandu",
        buses: [
          {name: "Return Safari", type: "Normal", busNumber: "BA 15 RA 5198", fare: 800, time: "08:00 AM"},
          {name: "Wildlife Express", type: "Delux", busNumber: "BA 16 SHA 4087", fare: 1000, time: "10:00 AM"}
        ]
      },
      // Cross routes
      {
        from: "Pokhara", to: "Chitwan",
        buses: [
          {name: "Cross Country", type: "Normal", busNumber: "BA 17 SA 3976", fare: 700, time: "09:00 AM"}
        ]
      },
      {
        from: "Chitwan", to: "Lumbini",
        buses: [
          {name: "Terai Express", type: "Delux", busNumber: "BA 18 HA 2865", fare: 900, time: "10:00 AM"}
        ]
      },
      {
        from: "Biratnagar", to: "Kathmandu",
        buses: [
          {name: "Eastern Return", type: "AC", busNumber: "BA 19 KHA 1754", fare: 2000, time: "08:00 PM"}
        ]
      }
    ];

    let busCount = 0;
    
    for (const route of busRoutes) {
      const fromLocationId = locationMap[route.from];
      const toLocationId = locationMap[route.to];
      
      if (!fromLocationId || !toLocationId) {
        console.log(`⚠️  Skipping route ${route.from} to ${route.to} - location not found`);
        continue;
      }

      for (let i = 0; i < route.buses.length; i++) {
        const busInfo = route.buses[i];
        
        const busData = {
          name: busInfo.name,
          type: busInfo.type,
          busNumber: busInfo.busNumber,
          fare: busInfo.fare,
          features: getBusFeatures(busInfo.type),
          description: getBusDescription(busInfo.type, route.from, route.to),
          seatsAvailable: getBusSeats(busInfo.type),
          numberOfSeats: getBusSeats(busInfo.type),
          departure_time: busInfo.time,
          isAvailable: true,
          travel: travels[busCount % travels.length]._id,
          startLocation: fromLocationId,
          endLocation: toLocationId,
          journeyDate: "2025-09-20",
          owner: owners[0]._id, // Use superadmin as owner
          boardingPoints: getBoardingPoints(route.from),
          droppingPoints: getDroppingPoints(route.to),
          bookedSeat: getRandomBookedSeats(),
          soldSeat: []
        };

        try {
          await Bus.create(busData);
          busCount++;
          console.log(`✅ Created bus: ${busInfo.name} (${route.from} → ${route.to})`);
        } catch (error) {
          if (error.code === 11000) {
            console.log(`⚠️  Skipping duplicate bus: ${busInfo.name}`);
          } else {
            console.error(`❌ Error creating bus ${busInfo.name}:`, error.message);
          }
        }
      }
    }
    
    console.log(`🎉 Buses seeding completed - ${busCount} buses created with diverse routes`);
  } catch (error) {
    console.error("❌ Error seeding buses:", error);
  }
};

// Helper functions
function getBusFeatures(type) {
  const features = {
    "AC": ["AC", "WiFi", "Charging Port", "Entertainment", "Water Bottle"],
    "Delux": ["Reclining Seats", "Reading Light", "Blanket", "Music System"],
    "Normal": ["Basic Seating", "Music System"],
    "Suspense AC": ["Suspension", "AC", "Comfortable Seats", "Water Bottle", "Premium Service"],
    "Suspense Delux": ["Suspension", "Reclining Seats", "Meal Service", "Entertainment"]
  };
  return features[type] || ["Basic Amenities"];
}

function getBusDescription(type, from, to) {
  const descriptions = {
    "AC": `Luxury AC bus service from ${from} to ${to} with modern amenities`,
    "Delux": `Comfortable deluxe bus service from ${from} to ${to}`,
    "Normal": `Economic bus service from ${from} to ${to}`,
    "Suspense AC": `Premium suspension AC bus for smooth journey from ${from} to ${to}`,
    "Suspense Delux": `Deluxe suspension bus with excellent comfort from ${from} to ${to}`
  };
  return descriptions[type] || `Bus service from ${from} to ${to}`;
}

function getBusSeats(type) {
  const seats = {
    "AC": 30,
    "Delux": 32,
    "Normal": 35,
    "Suspense AC": 28,
    "Suspense Delux": 30
  };
  return seats[type] || 30;
}

function getBoardingPoints(city) {
  const points = {
    "Kathmandu": ["New Bus Park", "Old Bus Park", "Kalanki", "Balkhu"],
    "Pokhara": ["Pokhara Bus Park", "Prithvi Chowk", "Lakeside"],
    "Chitwan": ["Bharatpur Bus Park", "Narayanghat"],
    "Lumbini": ["Lumbini Bus Park", "Bhairahawa"],
    "Biratnagar": ["Biratnagar Bus Park", "Traffic Chowk"],
    "Butwal": ["Butwal Bus Park", "Traffic Chowk"]
  };
  return points[city] || [`${city} Bus Park`];
}

function getDroppingPoints(city) {
  const points = {
    "Kathmandu": ["New Bus Park", "Old Bus Park", "Ratna Park", "Koteshwor"],
    "Pokhara": ["Pokhara Bus Park", "Lakeside", "Mahendrapul", "Prithvi Chowk"],
    "Chitwan": ["Bharatpur Bus Park", "Sauraha", "Narayanghat"],
    "Lumbini": ["Lumbini Bus Park", "Tilaurakot", "Bhairahawa"],
    "Biratnagar": ["Biratnagar Bus Park", "Traffic Chowk", "Airport"],
    "Butwal": ["Butwal Bus Park", "Traffic Chowk"]
  };
  return points[city] || [`${city} Bus Park`];
}

function getRandomBookedSeats() {
  const possibleSeats = ["A1", "A2", "B1", "B2", "C1", "C2", "D1", "D2"];
  const numBooked = Math.floor(Math.random() * 3); // 0-2 random booked seats
  const bookedSeats = [];
  
  for (let i = 0; i < numBooked; i++) {
    const randomSeat = possibleSeats[Math.floor(Math.random() * possibleSeats.length)];
    if (!bookedSeats.includes(randomSeat)) {
      bookedSeats.push(randomSeat);
    }
  }
  
  return bookedSeats;
}