const express = require("express");
require("dotenv").config();
const bodyParser = require("body-parser");
const cors = require("cors"); // ✅ ADD THIS

const app = express();

const PORT = process.env.PORT || 8080;

// ✅ CORS enable karo
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

// DB connect
require("./models/db");

const employeeRouter = require("./routes/employeeRoutes");

app.use(bodyParser.json());

app.get("/", (req, res) => {
  res.send("Employee Management server is running");
});

app.use("/api/employees", employeeRouter);

app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});