const express = require("express");
const router = express.Router();

const { Auth } = require("../Middlewares/Auth");
const { saveGoal, getGoal } = require("../controllers/goalController");

router.post("/save", Auth, saveGoal);
router.get("/get", Auth, getGoal);

module.exports = router;