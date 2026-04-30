const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");
const { checkVersion } = require("../middleware/versionMiddleware");
const { getAllProfiles } = require("../controllers/profileController");
const {
  createProfile,
  getSingleProfile,
  searchProfiles,
  exportProfiles
} = require("../controllers/profileController");
const { deleteProfile } = require("../controllers/profileController");
router.use(protect);
router.use(checkVersion);
// router.post("/profiles", createProfile);
// router.get("/profiles/search", searchProfiles);
// router.get("/profiles", getAllProfiles);

// router.get("/profiles/:id", getSingleProfile);
// router.delete("/profiles/:id", deleteProfile);


// Read Routes (User alone)
router.get("/profiles/search", authorize("admin", "analyst"), searchProfiles);
router.get("/profiles", authorize("admin", "analyst"), getAllProfiles);
router.get("/profiles/export", authorize("admin", "analyst"), exportProfiles);
router.get("/profiles/:id", authorize("admin", "analyst"), getSingleProfile);




// Write Routes  (Admin Only)

router.post("/profiles", authorize("admin"), createProfile);
router.delete("/profiles/:id", authorize("admin"), deleteProfile);






module.exports = router;