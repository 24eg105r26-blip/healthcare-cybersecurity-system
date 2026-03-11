const Log = require("../models/Log");

const securityCheck = async(req,res,next)=>{

try{

const ip = req.ip;

const failedAttempts = await Log.countDocuments({
ipAddress:ip,
status:"FAILED"
});

if(failedAttempts >= 3){

console.log("Suspicious activity detected");

}

next();

}catch(error){

next();

}

};

module.exports = securityCheck;