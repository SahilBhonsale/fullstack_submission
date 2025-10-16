const express = require("express");
const homeRoutes = require("./src/routes/homeRoutes");

const app = express();
const PORT = process.env.PORT || 8080; 

app.use(express.json());
app.use("/", homeRoutes);

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
