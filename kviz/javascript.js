
const questions = [
    {
        question: "Šta je skraćenica HTML?",
        options: [
            "HyperText Markup Language",
            "HighText Markdown Language",
            "HyperText Makeup Language"
        ],
        correct: [0],
        multiple: false
    },
    {
        question: "Koje se oznake koriste za izradu popisa u HTML-u?",
        options: [
            "<ul>",
            "<ol>",
            "<li>",
            "<br>"
        ],
        correct: [0, 1, 2],
        multiple: true
    },
    {
        question: "Koja se oznaka koristi za umetanje slike?",
        options: [
            "<image>",
            "<img>",
            "<src>"
        ],
        correct: [1],
        multiple: false
    },
    {
        question: "Koji od sljedećih su valjani HTML atributi?",
        options: [
            "href",
            "src",
            "bold",
            "alt"
        ],
        correct: [0, 1, 3],
        multiple: true
    },
    {
        question: "Koji je ispravan način za stvaranje linkova u HTML-u?",
        options: [
            '<a url="example.com">Click</a>',
            '<a href="example.com">Click</a>',
            '<link>Click</link>'
        ],
        correct: [1],
        multiple: false
    }
];

const questionsContainer = document.getElementById("questions");
const quizForm = document.getElementById("quizForm");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");
const result = document.getElementById("result");
const scoreDisplay = document.getElementById("score");
const scoreMessage = document.getElementById("scoreMessage");
const checkBtn = document.getElementById("checkBtn");
const resetBtn = document.getElementById("resetBtn");

function createQuiz() {
    questionsContainer.innerHTML = "";
    result.hidden = true;
    checkBtn.disabled = false;

    questions.forEach((item, index) => {
        const card = document.createElement("section");

        card.className = "question";

        const title = document.createElement("h3");

        title.textContent = `${index + 1}. ${item.question}`;

        const type = document.createElement("p");

        type.className = "question-type";

        type.textContent = item.multiple
            ? "Odaberi sve tačne odgovore."
            : "Odaberi jedan tačan odgovor.";

        card.appendChild(title);
        card.appendChild(type);

        item.options.forEach((option, optionIndex) => {
            const label = document.createElement("label");
            const input = document.createElement("input");
            const text = document.createElement("span");

            label.className = "option";

            input.type = item.multiple
                ? "checkbox"
                : "radio";

            input.name = `q${index}`;
            input.value = optionIndex;

            text.textContent = option;

            input.addEventListener("change", updateProgress);

            label.appendChild(input);
            label.appendChild(text);

            card.appendChild(label);
        });

        questionsContainer.appendChild(card);
    });

    updateProgress();
}

function updateProgress() {
    let answered = 0;

    questions.forEach((item, index) => {
        const selected = document.querySelector(
            `input[name="q${index}"]:checked`
        );

        if (selected) {
            answered++;
        }
    });

    progressText.textContent =
        `${answered} / ${questions.length}`;

    progressFill.style.width =
        `${answered / questions.length * 100}%`;
}

function checkAnswers(e) {
    e.preventDefault();

    let score = 0;

    const cards = document.querySelectorAll(".question");

    questions.forEach((item, index) => {
        const inputs = Array.from(
            cards[index].querySelectorAll("input")
        );

        const selected = inputs
            .filter(input => input.checked)
            .map(input => Number(input.value));

        const isCorrect =
            selected.length === item.correct.length &&
            selected.every(value =>
                item.correct.includes(value)
            );

        if (isCorrect) {
            score++;
        }

        cards[index].classList.add(
            isCorrect
                ? "question-correct"
                : "question-incorrect"
        );

        inputs.forEach(input => {
            const value = Number(input.value);
            const label = input.closest(".option");

            if (item.correct.includes(value)) {
                label.classList.add("correct");
            } else if (input.checked) {
                label.classList.add("incorrect");
            }

            input.disabled = true;
        });
    });

    const percentage =
        Math.round(score / questions.length * 100);

    scoreDisplay.textContent =
        `${score} / ${questions.length} (${percentage}%)`;

    if (percentage === 100) {
        scoreMessage.textContent =
            "Odlično! Tačno si odgovorio na sva pitanja.";
    } else if (percentage >= 60) {
        scoreMessage.textContent =
            "Dobar rezultat! Pregledaj odgovore i pokušaj ponovo.";
    } else {
        scoreMessage.textContent =
            "Ponovi osnove HTML-a i pokušaj ponovo.";
    }

    result.hidden = false;
    checkBtn.disabled = true;

    result.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

quizForm.addEventListener("submit", checkAnswers);

resetBtn.addEventListener("click", () => {
    createQuiz();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

createQuiz();
