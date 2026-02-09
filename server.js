const express = require("express");
const cors = require("cors");
require("dotenv").config();
const usersRouter = require("./routes/users");

const app = express();
const port = process.env.PORT || 3000;

// === Activer CORS ===
app.use(cors());

app.use(express.json());
app.use("/users", usersRouter);

app.get("/", (req, res) => {
  res.send("API Node.js pour gérer les utilisateurs");
});


app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
