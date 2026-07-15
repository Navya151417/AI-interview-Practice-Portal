// AI Interview Practice Portal
// app.js

console.log("AI Interview Practice Portal Loaded Successfully!");

// Smooth scrolling for navigation links
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function (e) {
        const target = this.getAttribute("href");

        if (target.startsWith("#")) {
            e.preventDefault();

            document.querySelector(target).scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// Welcome message
window.addEventListener("load", () => {
    console.log("Welcome to AI Interview Practice Portal");
});
window.onload = function () {

    let message = new SpeechSynthesisUtterance(
        "Welcome to the AI Interview Practice Portal. Practice interviews, improve your skills, and get ready for your dream job. Click Get Started to begin."
    );

    message.rate = 1;
    message.pitch = 1;
    message.volume = 1;

    speechSynthesis.speak(message);

};