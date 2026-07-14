let user = JSON.parse(localStorage.getItem("user"));
let subject = localStorage.getItem("subject");

document.getElementById("studentName").innerHTML = user.name;
document.getElementById("subject").innerHTML =
subject + " Interview Assessment";

let percentage = Number(localStorage.getItem("score")) || 0;

document.getElementById("marks").innerHTML =
percentage + "%";

let today = new Date();
document.getElementById("date").innerHTML =
today.toDateString();

const badge = document.getElementById("badge");

if (percentage >= 90) {

    badge.innerHTML = "🥇 Gold Achiever";
    badge.style.color = "gold";

}
else if (percentage >= 75) {

    badge.innerHTML = "🥈 Silver Achiever";
    badge.style.color = "gray";

}
else {

    badge.innerHTML = "🥉 Bronze Achiever";
    badge.style.color = "#cd7f32";

}