const Profile = require("../Models/Profile");

const getProfile = async (req, res) => {
  try {
    const userId = req.user.id;

    const profile = await Profile.findOne({ userId });

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }

    res.status(200).json({
      success: true,
      profile,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

const upsertProfile = async (req, res) => {
  try {
    const userId = req.user.id;

    const updatedProfile = await Profile.findOneAndUpdate(
      { userId },
      {
        userId,
        image: req.body.image,
        age: req.body.age,
        address: req.body.address,
        goal: req.body.goal,
        bio: req.body.bio,
        weight: req.body.weight,
        height: req.body.height,
      },
      { new: true, upsert: true }
    );

    res.status(200).json({
      success: true,
      message: "Profile saved successfully",
      profile: updatedProfile,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

const updateProfileImage = async (req, res) => {
  try {
    const userId = req.user.id;

    const profile = await Profile.findOneAndUpdate(
      { userId },
      { image: req.body.image },
      { new: true, upsert: true }
    );

    res.status(200).json({
      success: true,
      message: "Image updated",
      profile,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

module.exports = {
  getProfile,
  upsertProfile,
  updateProfileImage,
};