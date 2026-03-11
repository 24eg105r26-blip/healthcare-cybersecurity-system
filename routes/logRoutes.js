const express = require("express");
const router = express.Router();
const Log = require("../models/Log");

// GET all logs
router.get("/logs", async (req, res) => {
    try {
        const logs = await Log.find().sort({ time: -1 });
        res.json(logs);
    } catch (error) {
        res.status(500).json({ message: "Error fetching logs" });
    }
});

// CREATE log
router.post("/logs", async (req, res) => {
    try {

        const { user, action, ip } = req.body;

        const newLog = new Log({
            user,
            action,
            ip
        });

        await newLog.save();

        res.json({ message: "Log created successfully" });

    } catch (error) {
        res.status(500).json({ message: "Error creating log" });
    }
});

module.exports = router;