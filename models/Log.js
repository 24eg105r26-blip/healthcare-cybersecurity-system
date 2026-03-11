const mongoose = require("mongoose");

const logSchema = new mongoose.Schema({
    user: String,
    action: String,
    ip: String,
    time: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Log", logSchema);