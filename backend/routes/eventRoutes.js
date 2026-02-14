const express = require("express");
const router = express.Router();

// Temporary dummy events data
router.get("/", (req, res) => {
  res.json([
    {
      _id: "1",
      title: "Music Festival",
      description: "Live music event",
      date: "2026-03-10"
    },
    {
      _id: "2",
      title: "Tech Conference",
      description: "Technology event",
      date: "2026-04-15"
    }
  ]);
});

module.exports = router;
