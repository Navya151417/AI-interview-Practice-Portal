let user = JSON.parse(localStorage.getItem("user"));
let subject = localStorage.getItem("subject");

document.getElementById("userName").innerHTML =
"Congratulations " + user.name + " 🎉";

document.getElementById("subjectName").innerHTML =
subject + " Interview";

let answers = JSON.parse(localStorage.getItem("answers"));
let data = questions[subject];

let score = 0;

// Calculate Score
for (let i = 0; i < data.length; i++) {

    if (subject !== "HR") {

        let correctAnswer = data[i].answer;

        if (answers[i] == correctAnswer) {
            score++;
        }

    }
}

// Percentage
let percentage = Math.round((score / data.length) * 100);

// Save Score
localStorage.setItem("score", percentage);

// Dashboard Statistics
let completed = Number(localStorage.getItem("completedInterview")) || 0;
completed++;

localStorage.setItem("completedInterview", completed);
localStorage.setItem("bestScore", percentage);
localStorage.setItem("averageScore", percentage);

// Display Result
document.getElementById("score").innerHTML = percentage + "%";
document.getElementById("correct").innerHTML =
"✅ Correct Answers : " + score;

document.getElementById("wrong").innerHTML =
"❌ Wrong Answers : " + (data.length - score);

// Buttons
function downloadCertificate() {
    window.location.href = "certificate.html";
}

function reviewAnswers() {
    window.location.href = "review.html";
}

function goDashboard() {
    window.location.href = "dashboard.html";
}