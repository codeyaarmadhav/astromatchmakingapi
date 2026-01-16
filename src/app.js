const express = require("express");
const cors = require("cors");

const matchRoutes = require("./routes/match.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/match", matchRoutes);

app.get("/", (req, res) => {
  res.send("AstroNexus Ashtakoot API is running");
});

module.exports = app;
