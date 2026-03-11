function login(){

let username = document.getElementById("username").value;
let password = document.getElementById("password").value;

fetch("/api/login",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
username,
password
})

})

.then(res=>res.json())

.then(data=>{

if(data.success){

window.location="dashboard.html";

}else{

alert("Login Failed");

}

});

}