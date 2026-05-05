const express = require("express");
const router = express.Router();
const { register, login } = require("../controllers/authController");

router.get("/register", (req, res) => {
  res.status(405).json({
    message: "Use POST /api/auth/register with username, email, and password in the request body."
  });
});

router.get("/login", (req, res) => {
  res.status(405).json({
    message: "Use POST /api/auth/login with email and password in the request body."
  });
});

router.post("/register", register);
router.post("/login", login);

module.exports = router;
