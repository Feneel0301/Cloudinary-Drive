const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());

// routes
app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/upload", require("./routes/upload.routes"));
app.use("/api/files", require("./routes/file.routes"))

module.exports = app;
