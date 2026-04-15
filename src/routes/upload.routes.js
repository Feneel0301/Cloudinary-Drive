const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const { getSignature } = require("../controllers/upload.controller");

router.get("/signature", auth, getSignature);

module.exports = router;