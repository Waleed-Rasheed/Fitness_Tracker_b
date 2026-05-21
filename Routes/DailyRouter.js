const express = require("express");
const router = express.Router();

const { Auth } = require("../Middlewares/Auth");
const {
  addDaily,
  getDaily,
} = require("../Controllers/DailyController");

router.post("/add", Auth, addDaily);
router.get("/get", Auth, getDaily);
// router.post("/reset", Auth, resetDaily);
module.exports = router;