const express = require("express");
const cors = require("cors");
const sequelize = require("./config/database");
const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(cors()); // ⭐ frontend-оос хандах зөвшөөрөл
app.use(express.json());

app.use("/users", userRoutes);

sequelize.sync().then(() => {
  console.log("DB connected");
  app.listen(3000, () => {
    console.log("Backend running on http://localhost:3000");
  });
});
