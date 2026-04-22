require("dotenv").config();
const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");

// const profiles = JSON.parse(...).profiles;
const Profile = require("../models/Profile");

// Connect DB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Read JSON file
const filePath = path.join(__dirname, "../data/profiles.json");
const profiles = JSON.parse(fs.readFileSync(filePath, "utf-8")).profiles;

const seedData = async () => {
  try {
    let inserted = 0;
    let skipped = 0;
    console.log(typeof profiles);
    console.log(Array.isArray(profiles));

    for (const p of profiles) {
      // Check duplicate (by name)
      const exists = await Profile.findOne({ name: p.name });

      if (exists) {
        skipped++;
        continue;
      }

      await Profile.create({
        id: p.id,
        name: p.name.toLowerCase(),
        gender: p.gender,
        gender_probability: p.gender_probability,
        age: p.age,
        age_group: p.age_group,
        country_id: p.country_id,
        country_name: p.country_name,
        country_probability: p.country_probability,
        created_at: p.created_at
      });

      inserted++;
    }

    console.log(`Inserted: ${inserted}`);
    console.log(`Skipped: ${skipped}`);

    process.exit();

  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedData();
