// server.js
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 4020;

// Path to the log file
const logFilePath = path.join(__dirname, "logs", "error.txt");

// Home route
app.get("/", (req, res) => {
  fs.readFile(logFilePath, "utf8", (err, data) => {
    if (err) {
      if (err.code === "ENOENT") {
        // File not found
        return res
          .status(404)
          .send("<h2 style='color:red;'>Error: Log file not found!</h2>");
      } else {
        // Other file system errors
        return res
          .status(500)
          .send("<h2 style='color:red;'>Error reading log file!</h2>");
      }
    }

    // Display log content inside a styled page
    res.send(`
      <html>
        <head>
          <title>Error Logs</title>
          <style>
            body { font-family: monospace; background: #111; color: #0f0; padding: 20px; }
            h1 { color: #0ff; }
            pre { background: #000; padding: 15px; border-radius: 10px; }
          </style>
        </head>
        <body>
          <h1>📄 Server Error Logs</h1>
          <pre>${data}</pre>
        </body>
      </html>
    `);
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
