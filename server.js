require("dotenv").config();
const app = require("./src/app");
const connectDB = require("./src/config/db");
const cloudinary = require("./src/config/cloudinary");
connectDB();

cloudinary.api.ping((error, result) => {
  console.log("Cloudinary Test:", result);
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
