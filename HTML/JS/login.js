let form = document.getElementById("loginForm");

let email = document.getElementById("email");

let password = document.getElementById("password");

let message = document.getElementById("message");

form.addEventListener("submit",function(e){

e.preventDefault();

let user = JSON.parse(localStorage.getItem("user"));

if(user==null){

message.style.display="block";
message.style.background="red";
message.style.color="white";
message.innerHTML="❌ No account found! Please Signup first.";

setTimeout(function(){

window.location.href="signup.html";

},1500);

return;

}

if(

email.value.trim()==user.email &&
password.value==user.password

){

localStorage.setItem("loggedIn","true");

message.style.display="block";
message.style.background="green";
message.style.color="white";
message.innerHTML="✅ Login Successful";

setTimeout(function(){

window.location.href="dashboard.html";

},1500);

}
else{

message.style.display="block";
message.style.background="red";
message.style.color="white";
message.innerHTML="❌ Invalid Email or Password";

}

});