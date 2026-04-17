const express = require("express");
const router = express.Router();
const { getAllProfiles } = require("../controllers/profileController");
const {
  createProfile,
  getSingleProfile
} = require("../controllers/profileController");
const { deleteProfile } = require("../controllers/profileController");

router.post("/profiles", createProfile);
router.get("/profiles", getAllProfiles);

router.get("/profiles/:id", getSingleProfile);
router.delete("/profiles/:id", deleteProfile);

module.exports = router;