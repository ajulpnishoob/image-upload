import express from "express";
import multer from "multer";
import cors from "cors";
import path from "path";

const app = express();
app.use(cors());

// Serve uploaded images
app.use("/uploads", express.static("uploads"));

/* ------------------ Multer Configuration ------------------ */

// Storage location & filename
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null,`${file.originalname}`);
  },
});

// // File filter (only images)
// const fileFilter = (req, file, cb) => {
//   if (file.mimetype.startsWith("image/")) {
//     cb(null, true);
//   } else {
//     cb(new Error("Only image files allowed!"), false);
//   }
// };

const upload = multer({
  storage,
  // fileFilter,
  // limits: { fileSize: 2 * 1024 * 1024 }, // 2MB
});

/* ------------------ Upload Route ------------------ */

app.post("/upload", upload.single("image"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "No file uploaded" });
  }

  res.json({
    message: "Image uploaded successfully",
    file: req.file.filename,
    imageUrl: `http://localhost:5000/uploads/${req.file.filename}`,
  });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
