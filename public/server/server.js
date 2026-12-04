
const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());

const publicPath = path.join(__dirname, "../public");

app.use(express.static(publicPath));

app.get("/health", (req, res) => {
  res.json({
    status: "online",
    project: "CS2 GOLD"
  });
});

app.get("/{*splat}", (req, res) => {
  res.sendFile(path.join(publicPath, "index.html"));
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("CS2 GOLD Server is running!");
});
