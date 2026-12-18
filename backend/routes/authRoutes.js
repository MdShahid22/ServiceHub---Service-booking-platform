
const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const router = express.Router();

const {
  registerUser,
  loginUser
} = require("../controllers/authController");

// Registration
router.post("/register", registerUser);

// Login
router.post("/login", loginUser);

router.get("/protected", protect, (req, res) => {
  res.status(200).json({
    message: "You accessed a protected route successfully!",
    user: req.user,
  });
});

module.exports = router;
