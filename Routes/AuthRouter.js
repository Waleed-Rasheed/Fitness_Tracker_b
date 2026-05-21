const { signup, login, getProfile, updateProfile } = require('../Controllers/AuthController.js');
const { Auth } = require('../Middlewares/Auth');
const { signupValidation, loginValidation } = require('../Middlewares/AuthValidation.js');
const { roleMiddleware } = require('../Middlewares/roleMiddlewares.js');
const upload = require("../Middlewares/upload.js");

const router = require('express').Router();

router.post('/login', loginValidation, login);
router.post('/signup', signupValidation, signup);

router.get("/profile", Auth, getProfile);
router.put("/update", Auth, updateProfile);

// router.put("/update", Auth ,upload.single("avatar"),updateProfile);



router.get("/admin", Auth, roleMiddleware("admin"), (req, res) => {
    res.json({ message: "Admin Profile" });
});



router.get("/attendee", Auth, roleMiddleware("admin",  "attendee"), (req, res) => {
    res.json({ message: "Attendee Profile" });
});

module.exports = router;