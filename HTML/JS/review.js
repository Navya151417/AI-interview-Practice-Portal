let subject = localStorage.getItem("subject");

let data = questions[subject];

let answers = JSON.parse(localStorage.getItem("answers"));

let container = document.getElementById("reviewContainer");

let html = "";

for(let i=0;i<data.length;i++){

let correct = answers[i]===data[i].answer;

html += `

<div class="review">

<h2>Question ${i+1}</h2>

<p><b>${data[i].question}</b></p>

<p>Your Answer :
${answers[i] ?? "Not Answered"}</p>

<p>Correct Answer :
${data[i].answer}</p>

<p class="${correct?"correct":"wrong"}">

${correct?"✅ Correct":"❌ Wrong"}

</p>

</div>

`;

}

container.innerHTML = html;