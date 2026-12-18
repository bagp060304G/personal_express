require("dotenv").config();

const express = require("express");
const path = require("path");
const personalRoutes = require("./routes/personal.routes");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use("/", personalRoutes);

app.listen(PORT, () => {
  console.log(`Servidor listo en http://localhost:${PORT}`);
});