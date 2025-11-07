const quizContainer = document.getElementById("quizContainer");
const startButton = document.getElementById("startQuiz");
const result = document.getElementById("result");

// Quiz questions related to oversharing photos and locations
const questions = [
  { q: "Would you post your exact location on social media?", a: "No" },
  { q: "Is it okay to post your friend’s photo without asking them first?", a: "No" },
  { q: "Should you share your school name or uniform photo publicly?", a: "No" },
  { q: "Is checking your privacy settings a good habit?", a: "Yes" },
  { q: "Can everything you post online be saved or shared by others?", a: "Yes" },
];

let score = 0;
let current = 0;

// Default start state → reflects Responsibility & Self-Control (CCL Value)
startButton.addEventListener("click", () => {
  score = 0;
  current = 0;
  result.innerText = "";
  showQuestion();
});

function showQuestion() {
  if (current < questions.length) {
    quizContainer.innerHTML = `
      <p>${questions[current].q}</p>
      <button onclick="answer('Yes')">Yes</button>
      <button onclick="answer('No')">No</button>
    `;
  } else {
    quizContainer.innerHTML = "";
    let message = "";

    if (score === 5) message = "🌟 Excellent! You are very privacy-smart!";
    else if (score >= 3) message = "👍 Good job! You’re learning to post wisely.";
    else message = "💭 Be careful! Think more before you post.";

    result.innerText = `${message} Your score: ${score}/${questions.length}`;

    // Display reflection message → reflects Dharma & Karma (doing right brings good results)
    setTimeout(() => {
      alert("Remember: Doing what is right (Dharma) brings good Karma 🌸");
    }, 1000);
  }
}

// Check the answer and move to next question
function answer(choice) {
  if (choice === questions[current].a) score++;
  current++;
  showQuestion();
}
