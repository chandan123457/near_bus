const User = require("../models/User");

const userData = [
  {
    name: "Ram Bahadur",
    address: "Kathmandu, Nepal",
    email: "ram.bahadur@email.com",
    phone: 9841234567,
    password: "password123",
    isVerified: true
  },
  {
    name: "Sita Sharma",
    address: "Pokhara, Nepal",
    email: "sita.sharma@email.com",
    phone: 9851234567,
    password: "password123",
    isVerified: true
  },
  {
    name: "Hari Prasad",
    address: "Chitwan, Nepal",
    email: "hari.prasad@email.com",
    phone: 9861234567,
    password: "password123",
    isVerified: true
  },
  {
    name: "Maya Gurung",
    address: "Butwal, Nepal",
    email: "maya.gurung@email.com",
    phone: 9871234567,
    password: "password123",
    isVerified: false
  },
  {
    name: "Krishna Tamang",
    address: "Biratnagar, Nepal",
    email: "krishna.tamang@email.com",
    phone: 9881234567,
    password: "password123",
    isVerified: true
  },
  {
    name: "Anita Shrestha",
    address: "Hetauda, Nepal",
    email: "anita.shrestha@email.com",
    phone: 9891234567,
    password: "password123",
    isVerified: true
  },
  {
    name: "Bikash Thapa",
    address: "Dharan, Nepal",
    email: "bikash.thapa@email.com",
    phone: 9801234567,
    password: "password123",
    isVerified: false
  },
  {
    name: "Sunita Rai",
    address: "Janakpur, Nepal",
    email: "sunita.rai@email.com",
    phone: 9811234567,
    password: "password123",
    isVerified: true
  }
];

exports.seedUsers = async () => {
  try {
    // Check if users already exist (excluding the default ones)
    const existingUsers = await User.countDocuments();
    if (existingUsers > 0) {
      console.log("Users already seeded, skipping...");
      return;
    }

    // Insert all users
    await User.insertMany(userData);
    console.log("✅ Users seeded successfully - " + userData.length + " users added");
  } catch (error) {
    console.error("❌ Error seeding users:", error);
  }
};