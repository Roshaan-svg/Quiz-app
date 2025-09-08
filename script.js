const questions = [
    {
        question: "Which is the largest animal in the world ?",
        answers: [
            {text: "Shark",correct: false},
            {text: "Blue Whale",correct: true},
            {text: "Elephant",correct: false},
            {text: "Giraffe",correct: false},
        ]
    },
    {
         question: "Which is the Smallest country in the world ?",
        answers: [
            {text: "Vatican City",correct: true},
            {text: "Bhutan",correct: false},
            {text: "Nepal",correct: false},
            {text: "Sri Lanka",correct: false},
        ]
    },
    {
         question: "Which is the largest desert in the world ?",
        answers: [
            {text: "Kalhari",correct: false},
            {text: "Gobi",correct: false},
            {text: "Sahara",correct: false},
            {text: "Antartica",correct: true},
        ]
    },
    {
         question: "Which is the smallest continent in the world ?",
        answers: [
            {text: "Asia",correct: false},
            {text: "Australia",correct: true},
            {text: "Arctic",correct: false},
            {text: "Africa",correct: false},
        ]
    },
    {
         question: "Which is the largest Building in the world ?",
        answers: [
            {text: "Makkah Tower",correct: false},
            {text: "Merdeka",correct: false},
            {text: "Shanghai Tower",correct: false},
            {text: "Burj Khalifa",correct: true},
        ]
    }
];

const questionsElement = document.getElementById("question");
const answerButtons = document.getElementById("answers-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){ 
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionsElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answers => {
        const button = document.createElement("button");
        button.innerHTML = answers.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answers.correct){
            button.dataset.correct = answers.correct;
        }
        button.addEventListener("click", selectAnswer);
    });
}

function resetState(){
    nextButton.style.display = "none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){
    const selectBtn = e.target;
    const isCorrect = selectBtn.dataset.correct === "true";
    if(isCorrect){
        selectBtn.classList.add("correct");
        score++;
    }else{
        selectBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

function showScore(){
    resetState();
    questionsElement.innerHTML = `You Scored ${score} out of ${questions.length} !`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }else{
        showScore();
    }
}
           
nextButton.addEventListener("click", () =>{
    if(nextButton.innerHTML === "Play Again"){
        startQuiz();
      
    }else{
        handleNextButton();
    } 
});

startQuiz();


