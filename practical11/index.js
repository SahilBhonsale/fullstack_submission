const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Set view engine to EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middleware
app.use(express.json());

// Routes
const homeRoute = require("./routes/home");
app.use("/home", homeRoute);

// Root route
app.get("/", (req, res) => {
  res.render("index", { title: "Welcome Page" });
});
app.get("/about", (req, res) => {
  res.render("about", { title: "About Page" });
});

app.get("/contact", (req, res) => {
  res.send("<h1>Contact Page</h1><p>Get in touch with us!</p>");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
