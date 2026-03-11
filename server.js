const express = require("express");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const logRoutes = require("./routes/logRoutes");
const alertRoutes = require("./routes/alertRoutes");

const securityCheck = require("./middleware/securityMiddleware");

const app = express();

connectDB();

app.use(express.json());
app.use(securityCheck);

app.use(express.static("public"));

app.use("/api", authRoutes);
app.use("/api", logRoutes);
app.use("/api", alertRoutes);

app.listen(3000, () => {
console.log("Server running on port 3000");
});