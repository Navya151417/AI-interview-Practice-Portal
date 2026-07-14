// Check Login

if(localStorage.getItem("loggedIn")!="true"){

window.location.href="login.html";

}

// Display Name

let user=JSON.parse(localStorage.getItem("user"));

document.getElementById("username").innerHTML="👋 "+user.name;

// Logout

function logout(){

localStorage.removeItem("loggedIn");

window.location.href="login.html";

}

// Start Interview

function startInterview(subject){

localStorage.setItem("subject",subject);

window.location.href="interview.html";

}
// Dashboard Statistics

let completed = localStorage.getItem("completedInterview") || 0;

let bestScore = localStorage.getItem("bestScore") || 0;

let averageScore = localStorage.getItem("averageScore") || 0;

document.getElementById("completedInterview").innerHTML = completed;

document.getElementById("bestScore").innerHTML = bestScore + "%";

document.getElementById("averageScore").innerHTML = averageScore + "%";