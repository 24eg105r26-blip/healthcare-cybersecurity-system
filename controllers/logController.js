const Log = require("../models/Log");

exports.getLogs = async(req,res)=>{

try{

const logs = await Log.find().sort({time:-1});

res.json(logs);

}catch(error){

res.status(500).json({message:"Error fetching logs"});

}

};

exports.addLog = async(req,res)=>{

try{

const {username,ipAddress,status} = req.body;

const newLog = new Log({
username,
ipAddress,
status
});

await newLog.save();

res.json({message:"Log saved"});

}catch(error){

res.status(500).json({message:"Error saving log"});

}

};