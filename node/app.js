require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { initDB } = require("./db");
const authRouter = require("./router/auth");
const profileRouter = require("./router/profile");
const authenticateToken = require("./middleware");
const app = express();

initDB();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Server is up" });
});

app.use("/auth", authRouter);
app.use("/profile", authenticateToken, profileRouter);

app.listen(process.env.PORT, () => {
  console.log(`Server is up and running on port ${process.env.PORT}`);
});
