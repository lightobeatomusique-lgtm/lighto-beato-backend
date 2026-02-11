const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Lighto Beato Backend is running 🚀");
});

// Route test compteur semi
let semiRemaining = 3;
let exclusiveSold = false;

app.get("/api/status", (req, res) => {
  res.json({
    semiRemaining,
    exclusiveSold
  });
});

app.post("/api/buy-semi", (req, res) => {
  if (semiRemaining > 0) {
    semiRemaining--;
    return res.json({ success: true, semiRemaining });
  }
  return res.json({ success: false, message: "Sold Out" });
});

app.post("/api/buy-exclusive", (req, res) => {
  if (!exclusiveSold) {
    exclusiveSold = true;
    return res.json({ success: true });
  }
  return res.json({ success: false, message: "Already Sold" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
