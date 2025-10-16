// calculator.js
const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const port = 3090;

app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files (like style.css)
app.use(express.static(path.join(__dirname)));

// Home route with calculator form
app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>practical12</title>
      <link rel="stylesheet" href="style.css">
    </head>
    <body>
      <h2>🧮 Fun Kids Calculator 🎉</h2>
      <form action="/calculate" method="post">
        <input type="text" name="num1" placeholder="Enter first number" required />
        <input type="text" name="num2" placeholder="Enter second number" required />
        <br><br>
        <select name="operation" required>
          <option value="add">🍎 ➕ 🍊 Add</option>
          <option value="subtract">🍭 ➖ 🍬 Subtract</option>
          <option value="multiply">🐰 ✖ 🐥 Multiply</option>
          <option value="divide">🍕 ➗ 🍔 Divide</option>
        </select>
        <br><br>
        <button type="submit">✨ Calculate ✨</button>
      </form>
    </body>
    </html>
  `);
});

// Handle calculation
app.post("/calculate", (req, res) => {
  let { num1, num2, operation } = req.body;

  num1 = parseFloat(num1);
  num2 = parseFloat(num2);

  if (isNaN(num1) || isNaN(num2)) {
    return res.send(`
      <!DOCTYPE html>
      <html>
      <head><link rel="stylesheet" href="style.css"></head>
      <body>
        <h3>❌ Invalid input! Please enter numbers only.</h3>
        <a href="/">🔙 Try again</a>
      </body>
      </html>
    `);
  }

  let result;
  switch (operation) {
    case "add":
      result = num1 + num2;
      break;
    case "subtract":
      result = num1 - num2;
      break;
    case "multiply":
      result = num1 * num2;
      break;
    case "divide":
      if (num2 === 0) {
        return res.send(`
          <!DOCTYPE html>
          <html>
          <head><link rel="stylesheet" href="style.css"></head>
          <body>
            <h3>⚠️ Cannot divide by zero!</h3>
            <a href="/">🔙 Try again</a>
          </body>
          </html>
        `);
      }
      result = num1 / num2;
      break;
    default:
      return res.send(`
        <!DOCTYPE html>
        <html>
        <head><link rel="stylesheet" href="style.css"></head>
        <body>
          <h3>❌ Unknown operation!</h3>
          <a href="/">🔙 Try again</a>
        </body>
        </html>
      `);
  }

  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <link rel="stylesheet" href="style.css">
    </head>
    <body>
      <h3>✅ Result: ${result}</h3>
      <a href="/">🔄 Calculate Again</a>
    </body>
    </html>
  `);
});

app.listen(port, () => {
  console.log(`🚀 Kids Calculator running at http://localhost:${port}`);
});
