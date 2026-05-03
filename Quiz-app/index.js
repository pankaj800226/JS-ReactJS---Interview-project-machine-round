
let currentQuestion = 0;
let score = 0;
let select = null

const quiz = [
    {
        question: "What is the capital of India?",
        options: ["Mumbai", "Delhi", "Kolkata", "Chennai"],
        answer: "Delhi"
    },
    {
        question: "Which language runs in a web browser?",
        options: ["Python", "Java", "C++", "JavaScript"],
        answer: "JavaScript"
    },
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Trainer Marking Language",
            "Hyper Text Markup Language",
            "Hyper Text Marketing Language",
            "Hyper Tool Multi Language"
        ],
        answer: "Hyper Text Markup Language"
    }
];


const questionElement = document.getElementById('question');
const resultElement = document.getElementById('result');
const nextButton = document.getElementById('next-btn');


const loadQuestion = () => {
    const data = quiz[currentQuestion]

    questionElement.innerHTML = data.question

    const optionElement = document.getElementById('options')
    optionElement.innerHTML = ''

    data.options.forEach(option => {
        const div = document.createElement('div')
        div.classList.add('option')
        div.innerHTML = option

        div.onclick = () => selectOption(option, div)
        optionElement.appendChild(div)
    })

}

// select option
const selectOption = (op, div) => {
    select = op

    document.querySelectorAll('.option').forEach(opt => {
        opt.style.background = '#eee'
    })
    div.style.background = "blue"
    div.style.color = "white"

}


function nextQuestion() {

    if (!select) {
        alert("Option is required")
        return
    }

    if (select === quiz[currentQuestion].answer) {
        score += 1
        resultElement.innerHTML = 'Correct'
    }

    select = null
    currentQuestion += 1

    if (currentQuestion < quiz.length) {
        loadQuestion()
    } else {
        resultElement.innerHTML = `<h2>Your Score: ${score} / ${quiz.length}</h2>`

        const resetBtn = document.createElement("button")
        resetBtn.innerHTML = "Reset Btn"
        document.getElementById('options').appendChild(resetBtn)

        resetBtn.addEventListener('click', () => {
            currentQuestion = 0
            score = 0
            loadQuestion()
        })

    }

}

loadQuestion()


