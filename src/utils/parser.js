const countryMap = {
  nigeria: "NG",
  kenya: "KE",
  angola: "AO",
  usa: "US",
  india: "IN"
  // 👉 Add more if needed
};

exports.parseQuery = (q) => {
  if (!q || typeof q !== "string") return null;

  q = q.toLowerCase();

  let filter = {};

  // Gender
  if (q.includes("male")) filter.gender = "male";
  if (q.includes("female")) filter.gender = "female";

  // Age group
  if (q.includes("child")) filter.age_group = "child";
  if (q.includes("teenager")) filter.age_group = "teenager";
  if (q.includes("adult")) filter.age_group = "adult";
  if (q.includes("senior")) filter.age_group = "senior";

  // Special keyword: young
  if (q.includes("young")) {
    filter.min_age = 16;
    filter.max_age = 24;
  }

  // Age conditions
  const ageMatch = q.match(/above (\d+)/);
  if (ageMatch) {
    filter.min_age = parseInt(ageMatch[1]);
  }

  // Country
  for (let country in countryMap) {
    if (q.includes(country)) {
      filter.country_id = countryMap[country];
    }
  }

  return Object.keys(filter).length ? filter : null;
};