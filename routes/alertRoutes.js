const express = require("express");
const router = express.Router();

const Alert = require("../models/Alert");

router.get("/alerts",async(req,res)=>{

try{

const alerts = await Alert.find().sort({time:-1});

res.json(alerts);

}catch(error){

res.status(500).json({message:"Error fetching alerts"});

}

});

router.post("/alerts",async(req,res)=>{

try{

const {message,severity} = req.body;

const newAlert = new Alert({
message,
severity
});

await newAlert.save();

res.json({message:"Alert created"});

}catch(error){

res.status(500).json({message:"Error creating alert"});

}

});

module.exports = router;