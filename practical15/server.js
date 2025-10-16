const express = require("express");
const session = require("express-session");
const bodyParser = require("body-parser");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3050;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(
  session({
    secret: "librarySecret123",
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 30 * 60 * 1000 }, // 30 min
  })
);

// Serve static HTML
app.use(express.static(path.join(__dirname, "public")));

// Helper to render templates
function renderTemplate(filePath, replacements) {
  let content = fs.readFileSync(filePath, "utf8");
  for (let key in replacements) {
    content = content.replace(new RegExp(`{{${key}}}`, "g"), replacements[key]);
  }
  return content;
}

// Login route
app.post("/login", (req, res) => {
  const { name } = req.body;
  if (!name) return res.send('<h3 style="color:red;">Name is required!</h3>');

  const loginTime = new Date().toLocaleString();

  // Store session info
  req.session.user = { name, loginTime };

  // Keep session logs
  if (!req.session.logs) req.session.logs = [];
  req.session.logs.push(`Login at: ${loginTime}`);

  res.redirect("/profile");
});

// Profile page
app.get("/profile", (req, res) => {
  if (!req.session.user) return res.redirect("/");
  const { name, loginTime } = req.session.user;

  const html = renderTemplate(path.join(__dirname, "public/profile.html"), {
    name,
    loginTime,
  });
  res.send(html);
});

// Session logs page
app.get("/logs", (req, res) => {
  if (!req.session.user) return res.redirect("/");
  const logs = req.session.logs.map((log) => `<li>${log}</li>`).join("");
  const html = renderTemplate(path.join(__dirname, "public/sessionLogs.html"), {
    logs,
  });
  res.send(html);
});

// Logout route
app.get("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) return res.send('<h3 style="color:red;">Error logging out!</h3>');
    res.redirect("/");
  });
});

// Start server
app.listen(PORT, () =>
  console.log(`Server running at http://localhost:${PORT}`)
);
