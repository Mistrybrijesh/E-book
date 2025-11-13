// const multer = require('multer');
// const path = require('path');
// const fs = require('fs');

// //create uploads directory if not exists

// const uploadDir = 'uploads';

// if (!fs.existsSync(uploadDir)){
//     fs.mkdirSync(uploadDir, { recursive: true });
// }

// // Set up storage engine

// const storage = multer.diskStorage({
//     destination: function (req, file, cb) {
//         cb(null, uploadDir);
//     },
//     filename: function (req, file, cb) {
//         cb(
//             null,
//             '${file.fieldname}-${Date.now()}${path.extname(file.originalname)}'         
//         );
//     },
// });

// //check file type
// function checkFileType(file, cb) {
//     const filetypes = /jpeg|jpg|png|gif/;
//     const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
//     const mimetype = filetypes.test(mimetype);

//     if (mimetype && extname) {
//         return cb(null, true);
//     }
//     else {
//         cb('Error: Images Only!');
//     }
// }

// // Initialize upload
// const upload = multer({
//     storage: storage,
//     limits: { fileSize: 2 * 1024 * 1024 }, // 2MB limit
//     fileFilter:function(req,file,cb)
//     {
//         checkFileType(file,cb);
//     },
// }).single("coverImage");

// module.exports=upload;

const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Make sure uploads folder exists
const uploadPath = path.join(__dirname, "../uploads");
if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath);
}

// Configure storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    cb(null, `cover-${Date.now()}${path.extname(file.originalname)}`);
  },
});

// Allow only image files
const fileFilter = (req, file, cb) => {
  const allowed = /jpeg|jpg|png|webp/;
  const extname = allowed.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowed.test(file.mimetype);
  if (extname && mimetype) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed"));
  }
};

// Export upload instance
const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB limit
});

module.exports = upload;


