const signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.getElementById("name").value;
let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if(password !== confirmPassword){

        alert("Passwords do not match!");
        return;

    }

    let user = {

        name:name,
        email:email,
        password:password

    };
localStorage.removeItem("user");
    localStorage.setItem("user", JSON.stringify(user));

    alert("Account Created Successfully!");

    window.location.href="login.html";

});