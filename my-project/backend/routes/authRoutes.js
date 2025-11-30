const express = require("express");
const router = express.Router();
const { registerUser, loginUser, verifyUser } = require("../controllers/authController");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/verify", verifyUser); // ✅ مهم

module.exports = router;
