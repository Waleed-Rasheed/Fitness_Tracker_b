const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const cors = require("cors");
const AuthRouter = require("./Routes/AuthRouter.js");
const categoryRouter = require("./Routes/CategoryRouter.js");
const exerciseRouter = require("./Routes/ExerciseRouter.js");
const goalRouter = require("./Routes/GoalRouter.js");
const ProfileRouter = require("./Routes/ProfileRouter.js");
const dailyRouter = require("./Routes/DailyRouter.js");
const NutritionRouter = require("./Routes/NutritionRouter.js");
require("dotenv").config();
require("./Models/db");

const PORT = process.env.PORT || 8080;

app.use(bodyParser.json());
app.use(cors());

app.get("/ping", (req, res) => {
  res.send("PONG");
});

app.use("/auth", AuthRouter);
app.use("/api/category", categoryRouter);
app.use("/api/exercise", exerciseRouter);
app.use("/api/goal", goalRouter);
app.use("/api/nutrition", NutritionRouter);
app.use("/api", ProfileRouter);
app.use("/api/daily", dailyRouter);


app.listen(PORT, () => {
  console.log(`Server is Running on ${PORT}`);
});