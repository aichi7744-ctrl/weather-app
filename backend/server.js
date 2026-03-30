require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const weatherRoutes = require("./routes/weather");

// ✅ THIS must be a function/router
app.use("/api", weatherRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});