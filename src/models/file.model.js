const mongoose = require("mongoose");

const fileSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  url: {
    type: String,
    required: true
  },
  public_id: {
    type: String,
    required: true
    // 👉 Unique ID in Cloudinary
  },
  size: Number,
  format: String,
  resource_type: String
}, { timestamps: true });

module.exports = mongoose.model("File", fileSchema);