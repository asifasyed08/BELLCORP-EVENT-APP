const express = require("express");
const router = express.Router();

router.get("/my", (req, res) => {
  res.send("Bookings API Working");
});

module.exports = router;
