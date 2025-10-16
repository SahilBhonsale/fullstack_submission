const express = require("express");
const multer = require("multer");
const path = require("path");

const app = express();
const PORT = 3040;

// Serve static HTML form
app.use(express.static(path.join(__dirname, "public")));

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype === "application/pdf") cb(null, true);
  else cb(new Error("Only PDF files are allowed!"), false);
};

const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB
  fileFilter,
}).single("resume");

// Upload route
app.post("/upload", (req, res) => {
  upload(req, res, function (err) {
    if (err) {
      if (err instanceof multer.MulterError && err.code === "LIMIT_FILE_SIZE") {
        return res.send(
          '<h3 style="color:red;">File too large! Max size 2MB.</h3>'
        );
      }
      return res.send(`<h3 style="color:red;">${err.message}</h3>`);
    }
    if (!req.file)
      return res.send('<h3 style="color:red;">Please select a PDF file.</h3>');
    res.send(
      `<h3 style="color:green;">File uploaded successfully: ${req.file.filename}</h3>`
    );
  });
});

// Start server
app.listen(PORT, () =>
  console.log(`Server running at http://localhost:${PORT}`)
);
