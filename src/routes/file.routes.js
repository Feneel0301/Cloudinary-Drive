const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const { saveFile, getFiles, getStorage, deleteFile, getLogs } = require("../controllers/file.controller");
router.get("/", auth, getFiles);
router.post("/", auth, saveFile);
router.get("/storage", auth, getStorage);
router.delete("/:id", auth, deleteFile);
router.get("/logs", auth, getLogs);
module.exports = router;