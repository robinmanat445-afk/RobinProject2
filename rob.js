 const questions = [

{
    question: "Which language is used for web development?",
    options: ["Python", "Java", "JavaScript", "C++"],
    answer: "JavaScript"
},

{
    question: "HTML stands for?",
    options: [
        "Hyper Text Markup Language",
        "High Text Machine Language",
        "Hyper Tool Markup Language",
        "Home Text Markup Language"
    ],
    answer: "Hyper Text Markup Language"
},

{
    question: "Which keyword is used to define a function in Python?",
    options: ["define", "func", "def", "function"],
    answer: "def"
},

{
    question: "Which keyword is used for inheritance in Java?",
    options: ["inherit", "extends", "super", "implements"],
    answer: "extends"
},

{
    question: "Which CSS property changes text color?",
    options: ["font-size", "color", "display", "background"],
    answer: "color"
}

];

let currentQuestion = 0;
let score = 0;

const question = document.getElementById("question");
const options = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");

function loadQuestion() {

    options.innerHTML = "";

    document.getElementById("progress").innerText =
        `Question ${currentQuestion + 1} / ${questions.length}`;

    let q = questions[currentQuestion];

    question.innerText = q.question;

    q.options.forEach(option => {

        const btn = document.createElement("div");

        btn.className = "option";

        btn.innerText = option;

        btn.onclick = () => checkAnswer(btn, option);

        options.appendChild(btn);

    });

}

function checkAnswer(btn, selected) {

    const correct = questions[currentQuestion].answer;

    const all = document.querySelectorAll(".option");

    all.forEach(item => item.style.pointerEvents = "none");

    if (selected === correct) {

        btn.classList.add("correct");

        score++;

    } else {

        btn.classList.add("wrong");

        all.forEach(item => {

            if (item.innerText === correct) {

                item.classList.add("correct");

            }

        });

    }

}

nextBtn.addEventListener("click", () => {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        loadQuestion();

    } else {

        document.getElementById("quiz").classList.add("hide");

        document.getElementById("result").classList.remove("hide");

        document.getElementById("score").innerHTML =
            `Your Score: ${score} / ${questions.length}`;

    }

});

loadQuestion();