const Log = require("../models/log.model");
const File = require("../models/file.model");
const cloudinary = require("../config/cloudinary");

exports.saveFile = async (req, res) => {
  try {
    const userId = req.user.id;

    const file = await File.create({
      user: userId,
      url: req.body.url,
      public_id: req.body.public_id,
      size: req.body.bytes,
      format: req.body.format,
      resource_type: req.body.resource_type
    });

    // 🔥 CREATE LOG
    await Log.create({
      user: userId,
      action: "UPLOAD",
      fileName: req.body.public_id,
      public_id: req.body.public_id,
      size: req.body.bytes
    });

    res.json(file);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getStorage = async (req, res) => {
  try {
    const userId = req.user.id;

    const files = await File.find({ user: userId });

    let total = 0;
    let image = 0;
    let video = 0;
    let other = 0;

    files.forEach(file => {
      const size = file.size || 0;

      total += size;

      if (file.resource_type === "image") {
        image += size;
      } else if (file.resource_type === "video") {
        video += size;
      } else {
        other += size;
      }
    });

    res.json({
      totalMB: (total / (1024 * 1024)).toFixed(2),
      imageMB: (image / (1024 * 1024)).toFixed(2),
      videoMB: (video / (1024 * 1024)).toFixed(2),
      otherMB: (other / (1024 * 1024)).toFixed(2)
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getFiles = async (req, res) => {
  try {
    const userId = req.user.id;
    const { type } = req.query;

    let filter = { user: userId };

    // 🔥 Apply filter if provided
    if (type) {
      filter.resource_type = type; // image / video / raw
    }

    const files = await File.find(filter)
      .sort({ createdAt: -1 });

    res.json(files);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteFile = async (req, res) => {
  try {
    const { id } = req.params;

    const file = await File.findById(id);

    if (!file) {
      return res.status(404).json({ message: "File not found" });
    }

    // 🔥 delete from cloudinary
    await cloudinary.uploader.destroy(file.public_id);

    // 🔥 delete from DB
    await file.deleteOne();

    // 🔥 CREATE LOG
    await Log.create({
      user: file.user,
      action: "DELETE",
      fileName: file.public_id,
      public_id: file.public_id,
      size: file.size
    });

    res.json({ message: "File deleted successfully" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getLogs = async (req, res) => {
  try {
    const userId = req.user.id;

    const logs = await Log.find({ user: userId })
      .sort({ createdAt: -1 })
      .limit(20); // latest 20 logs

    res.json(logs);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};