let subject = localStorage.getItem("subject");

document.getElementById("subject").innerHTML = subject + " Interview";

let current = 0;
let data = questions[subject];

// Store user answers
let userAnswers = new Array(data.length).fill(null);

function showQuestion() {

    // Progress
    document.getElementById("progress").innerHTML =
        `Question ${current + 1} of ${data.length}`;

    let percent = ((current + 1) / data.length) * 100;

    document.getElementById("progressFill").style.width =
        percent + "%";

    // Question
    document.getElementById("question").innerHTML =
        (current + 1) + ". " + data[current].question;

    // HR Interview
    if (subject === "HR") {

        document.getElementById("options").style.display = "none";
        document.getElementById("hrAnswer").style.display = "block";

        document.getElementById("hrAnswer").value =
            userAnswers[current] || "";

    } else {

        document.getElementById("options").style.display = "block";
        document.getElementById("hrAnswer").style.display = "none";

        let optionsHTML = "";

        data[current].options.forEach((option, index) => {

            let checked =
                userAnswers[current] === option ? "checked" : "";

            optionsHTML += `
            <div class="option">

                <input
                    type="radio"
                    name="option"
                    id="option${index}"
                    value="${option}"
                    ${checked}
                >

                <label for="option${index}">
                    ${option}
                </label>

            </div>
            `;

        });

        document.getElementById("options").innerHTML =
            optionsHTML;
    }

    // Previous Button
    document.getElementById("previousBtn").disabled =
        (current === 0);

    // Next & Submit Button
    if (current === data.length - 1) {

        document.getElementById("nextBtn").style.display =
            "none";

        document.getElementById("submitBtn").style.display =
            "inline-block";

    } else {

        document.getElementById("nextBtn").style.display =
            "inline-block";

        document.getElementById("submitBtn").style.display =
            "none";

    }

}

showQuestion();


// ================= TIMER =================

let time = 600;

function startTimer() {

    let minutes = Math.floor(time / 60);
    let seconds = time % 60;

    document.getElementById("timer").innerHTML =
        `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;

    if (time > 0) {

        time--;

    } else {

        alert("Time is Up!");

        submitInterview();

    }

}

setInterval(startTimer, 1000);


// ================= SAVE ANSWER =================

function saveAnswer() {

    if (subject === "HR") {

        userAnswers[current] =
            document.getElementById("hrAnswer").value;

        return;

    }

    let selected =
        document.querySelector('input[name="option"]:checked');

    if (selected) {

        userAnswers[current] = selected.value;

    }

}


// ================= NEXT =================

function nextQuestion() {

    if (subject === "HR") {

        let answer =
            document.getElementById("hrAnswer").value.trim();

        if (answer === "") {

            alert("Please enter your answer.");

            return;

        }

    } else {

        let selected =
            document.querySelector('input[name="option"]:checked');

        if (!selected) {

            alert("Please select an answer.");

            return;

        }

    }

    saveAnswer();

    if (current < data.length - 1) {

        current++;

        showQuestion();

    }

}


// ================= PREVIOUS =================

function previousQuestion() {

    saveAnswer();

    if (current > 0) {

        current--;

        showQuestion();

    }

}


// ================= SUBMIT =================

function submitInterview() {

    if (subject === "HR") {

        let answer =
            document.getElementById("hrAnswer").value.trim();

        if (answer === "") {

            alert("Please enter your answer.");

            return;

        }

    } else {

        let selected =
            document.querySelector('input[name="option"]:checked');

        if (!selected) {

            alert("Please select an answer.");

            return;

        }

    }

    saveAnswer();

    localStorage.setItem(
        "answers",
        JSON.stringify(userAnswers)
    );

    window.location.href = "result.html";

}