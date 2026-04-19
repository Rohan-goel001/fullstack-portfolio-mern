const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());

const resumeData = require("./data/resume.json");

app.get("/api/resume", (req, res) => {
  res.json(resumeData);
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));