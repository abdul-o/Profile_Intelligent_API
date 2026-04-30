const express = require("express");
const router = express.Router();

const { login, refreshToken, logout, githubAuth, githubCallback } = require("../controllers/authController");

router.post("/login", login);
router.post("/refresh", refreshToken);
router.post("/logout", logout);
router.get("/github", githubAuth);
router.get("/github/callback", githubCallback);

module.exports = router;