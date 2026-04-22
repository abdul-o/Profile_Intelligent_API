const axios = require("axios");
const Profile = require("../models/Profile");
const { v7: uuidv7 } = require("uuid");
const { parseQuery } = require("../utils/parser");

exports.createProfile = async (req, res) => {
  try {
    const { name } = req.body;

    // 1. Validation
    if (!name) {
      return res.status(400).json({
        status: "error",
        message: "Name is required"
      });
    }

    if (typeof name !== "string") {
      return res.status(422).json({
        status: "error",
        message: "Name must be a string"
      });
    }

    const normalizedName = name.toLowerCase();

    // 2. Check duplicate (idempotency)
    const existingProfile = await Profile.findOne({ name: normalizedName });

    if (existingProfile) {
      return res.status(200).json({
        status: "success",
        message: "Profile already exists",
        data: existingProfile
      });
    }

    // 3. Call external APIs
    const [genderRes, ageRes, nationRes] = await Promise.all([
      axios.get(`https://api.genderize.io?name=${normalizedName}`),
      axios.get(`https://api.agify.io?name=${normalizedName}`),
      axios.get(`https://api.nationalize.io?name=${normalizedName}`)
    ]);

    const genderData = genderRes.data;
    const ageData = ageRes.data;
    const nationData = nationRes.data;

    // 4. Edge cases
    if (!genderData.gender || genderData.count === 0) {
      return res.status(502).json({
        status: "error",
        message: "Genderize returned an invalid response"
      });
    }

    if (!ageData.age) {
      return res.status(502).json({
        status: "error",
        message: "Agify returned an invalid response"
      });
    }

    if (!nationData.country || nationData.country.length === 0) {
      return res.status(502).json({
        status: "error",
        message: "Nationalize returned an invalid response"
      });
    }

    // 5. Age group logic
    let age_group;
    if (ageData.age <= 12) age_group = "child";
    else if (ageData.age <= 19) age_group = "teenager";
    else if (ageData.age <= 59) age_group = "adult";
    else age_group = "senior";

    // 6. Get highest probability country
    const topCountry = nationData.country.reduce((prev, current) =>
      prev.probability > current.probability ? prev : current
    );

    // 7. Create profile object
    const profile = new Profile({
      id: uuidv7(),
      name: normalizedName,
      gender: genderData.gender,
      gender_probability: genderData.probability,
      sample_size: genderData.count,
      age: ageData.age,
      age_group,
      country_id: topCountry.country_id,
      country_probability: topCountry.probability,
      created_at: new Date().toISOString()
    });



    // 8. Save to DB
    await profile.save();

    // 9. Return response
    return res.status(201).json({
      status: "success",
      data: profile
    });

  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Server error"
    });
  }
};

exports.getSingleProfile = async (req, res) => {
  try {
    const { id } = req.params;

    const profile = await Profile.findOne({ id });

    if (!profile) {
      return res.status(404).json({
        status: "error",
        message: "Profile not found"
      });
    }

    return res.status(200).json({
      status: "success",
      data: profile
    });

  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Server error"
    });
  }
};


exports.getAllProfiles = async (req, res) => {
  try {
    let {
      gender,
      age_group,
      country_id,
      min_age,
      max_age,
      min_gender_probability,
      min_country_probability,
      sort_by = "created_at",
      order = "desc",
      page = 1,
      limit = 10
    } = req.query;

    // Convert numbers
    page = parseInt(page);
    limit = parseInt(limit);

    if (limit > 50) limit = 50;

    // 🧠 Build filter object
    let filter = {};

    if (gender) filter.gender = gender.toLowerCase();
    if (age_group) filter.age_group = age_group.toLowerCase();
    if (country_id) filter.country_id = country_id.toUpperCase();

    // Age range
    if (min_age || max_age) {
      filter.age = {};
      if (min_age) filter.age.$gte = parseInt(min_age);
      if (max_age) filter.age.$lte = parseInt(max_age);
    }

    // Probability filters
    if (min_gender_probability) {
      filter.gender_probability = { $gte: parseFloat(min_gender_probability) };
    }

    if (min_country_probability) {
      filter.country_probability = { $gte: parseFloat(min_country_probability) };
    }

    // 🧠 Sorting
    let sortOptions = {};
    const allowedSort = ["age", "created_at", "gender_probability"];

    if (!allowedSort.includes(sort_by)) {
      return res.status(422).json({
        status: "error",
        message: "Invalid query parameters"
      });
    }

    sortOptions[sort_by] = order === "asc" ? 1 : -1;

    // 🧠 Pagination
    const skip = (page - 1) * limit;

    // 🧠 Query DB
    const profiles = await Profile.find(filter)
      .sort(sortOptions)
      .skip(skip)
      .limit(limit);

    const total = await Profile.countDocuments(filter);

    return res.status(200).json({
      status: "success",
      page,
      limit,
      total,
      data: profiles
    });

  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Server error"
    });
  }
};






// exports.getAllProfiles = async (req, res) => {
//   try {
//     const { gender, country_id, age_group } = req.query;

//     // Build filter object
//     let filter = {};

//     if (gender) {
//       filter.gender = gender.toLowerCase();
//     }

//     if (country_id) {
//       filter.country_id = country_id.toUpperCase();
//     }

//     if (age_group) {
//       filter.age_group = age_group.toLowerCase();
//     }

//     const profiles = await Profile.find(filter);

//     // Return only required fields
//     const formatted = profiles.map(p => ({
//       id: p.id,
//       name: p.name,
//       gender: p.gender,
//       age: p.age,
//       age_group: p.age_group,
//       country_id: p.country_id
//     }));

//     return res.status(200).json({
//       status: "success",
//       count: formatted.length,
//       data: formatted
//     });

//   } catch (error) {
//     return res.status(500).json({
//       status: "error",
//       message: "Server error"
//     });
//   }
// };



exports.deleteProfile = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Profile.findOneAndDelete({ id });

    if (!deleted) {
      return res.status(404).json({
        status: "error",
        message: "Profile not found"
      });
    }

    return res.status(204).send();

  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Server error"
    });
  }
};



exports.searchProfiles = async (req, res) => {
  try {
    let { q, page = 1, limit = 10 } = req.query;

    if (!q) {
      return res.status(400).json({
        status: "error",
        message: "Missing query parameter"
      });
    }

    const parsed = parseQuery(q);

    if (!parsed) {
      return res.status(400).json({
        status: "error",
        message: "Unable to interpret query"
      });
    }

    page = parseInt(page);
    limit = parseInt(limit);
    const skip = (page - 1) * limit;

    let filter = {};

    if (parsed.gender) filter.gender = parsed.gender;
    if (parsed.age_group) filter.age_group = parsed.age_group;
    if (parsed.country_id) filter.country_id = parsed.country_id;

    if (parsed.min_age || parsed.max_age) {
      filter.age = {};
      if (parsed.min_age) filter.age.$gte = parsed.min_age;
      if (parsed.max_age) filter.age.$lte = parsed.max_age;
    }

    const profiles = await Profile.find(filter)
      .skip(skip)
      .limit(limit);

    const total = await Profile.countDocuments(filter);

    return res.status(200).json({
      status: "success",
      page,
      limit,
      total,
      data: profiles
    });

  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Server error"
    });
  }
};