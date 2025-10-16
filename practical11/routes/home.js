const express = require("express");
const router = express.Router();

// GET /home
router.get("/", (req, res) => {
  res.render("home", {
    title: "Dashboard",
    message: "Hello 👋 Welcome to your Dashboard Page!",
  });
});

module.exports = router;
