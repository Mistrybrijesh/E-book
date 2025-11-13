const express = require("express");
const router = express.Router();


const {
  createBook,
  getBooks,
  getBookById,
  updateBook,
  deleteBook,
  updateBookCover,
} = require("../controllers/bookController");

const { protect } = require("../middlewares/authMiddleware");
const upload = require("../middlewares/uploadMiddleware");

// Apply authentication to all routes in this file
router.use(protect);

// // Routes
// router.route("/")
//   .get(getBooks)        // GET /api/books
//   .post(createBook);       // POST /api/books
  
// router.route("/:id")
//   .get(getBookById)       // GET /api/books/:ida
//   .get(updateBook)        // PUT /api/books/:id 
//   .delete(deleteBook);

// // Upload cover image
// // router.put("/:id/cover", upload, updateBookCover);
// router.put("/:id/cover", protect, upload.single("cover"), updateBookCover);

// module.exports = router;

router.post("/", createBook);
router.get("/", getBooks);
router.get("/:id", getBookById);
router.put("/:id", updateBook);
router.delete("/:id", deleteBook);

// Upload book cover
router.put('/:id/cover', upload.single('cover'), updateBookCover);


module.exports = router;


