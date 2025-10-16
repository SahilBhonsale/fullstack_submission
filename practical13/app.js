const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");
const fs = require("fs"); // For file operations

const app = express();
const PORT = 3010;

app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// GET form
app.get("/", (req, res) => {
  res.render("form", { values: { income1: "", income2: "" } });
});

// POST calculate
app.post("/calculate", (req, res) => {
  const income1 = parseFloat(req.body.income1);
  const income2 = parseFloat(req.body.income2);
  const total = income1 + income2;

  res.render("result", { income1, income2, total });
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
