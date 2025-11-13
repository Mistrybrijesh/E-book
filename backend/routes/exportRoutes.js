const express = require("express");
const router = express.Router();
const {exportAsPDF, exportAsDocument} = require("../controllers/exportController");
const { protect } = require("../middleware/authMiddleware");

router.post("/:id/pdf", protect, exportAsPDF);
router.post("/:id/document", protect, exportAsDocument);

module.exports = router;