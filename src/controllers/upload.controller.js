const cloudinary = require("../config/cloudinary");

exports.getSignature = async (req, res) => {
  try {
    const userId = req.user.id;

    const { fileType } = req.query; // image / video / other

    let folderType = "others";

    if (fileType === "image") folderType = "images";
    if (fileType === "video") folderType = "videos";

    const timestamp = Math.round(new Date().getTime() / 1000);

    const folder = `users/${userId}/${folderType}`;

    const params = {
      timestamp,
      folder
    };

    const signature = cloudinary.utils.api_sign_request(
      params,
      process.env.API_SECRET
    );

    res.json({
      timestamp,
      signature,
      api_key: process.env.API_KEY,
      cloud_name: process.env.CLOUD_NAME,
      folder
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};