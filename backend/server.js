const dns = require("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());
const applicationRoutes = require("./routes/applications");
const authRoutes = require("./routes/auth");

app.use("/api/applications", applicationRoutes);
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
    res.send("InternTrack API is Running");
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();
