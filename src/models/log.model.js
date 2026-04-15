const mongoose = require("mongoose");

const logSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  action: {
    type: String,
    enum: ["UPLOAD", "DELETE"],
    required: true
  },
  fileName: String,
  public_id: String,
  size: Number
}, { timestamps: true });

module.exports = mongoose.model("Log", logSchema);