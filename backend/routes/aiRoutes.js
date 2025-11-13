const { protect } = require("../middlewares/authMiddleware");
const express = require("express");
const router = express.Router();

const {
   generateOutline, 
   generateChapterContent,
 } = require("../controllers/aiController");


 //apply protection middleware to chapter content route

 router.use(protect);

 router.post("/generate-outline", generateOutline);
 router.post("/generate-chapter-content", generateChapterContent);

  module.exports = router;