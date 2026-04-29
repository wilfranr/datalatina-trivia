const questions = [
    {
        question: "¿Quién es el responsable directo de mantener la política y guiar su implementación en Datalatina?",
        options: [
            "El Gerente General",
            "Jefe de Seguridad de la Información",
            "El Departamento de RRHH",
            "El Auditor Externo"
        ],
        correct: 1
    },
    {
        question: "¿Cuál es la tríada que caracteriza la seguridad de la información según la política?",
        options: [
            "Rapidez, Eficiencia y Costo",
            "Hardware, Software y Redes",
            "Confidencialidad, Integridad y Disponibilidad",
            "Privacidad, Control y Vigilancia"
        ],
        correct: 2
    },
    {
        question: "¿Cada cuánto se deben establecer anualmente los objetivos de seguridad en la firma?",
        options: [
            "Cada dos años",
            "Mensualmente",
            "Semestralmente",
            "Anualmente"
        ],
        correct: 3
    },
    {
        question: "¿Qué software desarrollado por Datalatina debe protegerse según el alcance de la política?",
        options: [
            "Meycor",
            "Windows 11",
            "Salesforce",
            "SAP Business One"
        ],
        correct: 0
    },
    {
        question: "¿Quién es responsable de registrar y reportar las violaciones a la seguridad, confirmadas o sospechadas?",
        options: [
            "Solo los supervisores",
            "Solo el equipo de TI",
            "Todo empleado",
            "La empresa de seguridad física"
        ],
        correct: 2
    },
    {
        question: "¿Bajo qué estándar internacional está certificada Datalatina para asegurar su calidad?",
        options: [
            "ISO 9001",
            "ISO/IEC 27001",
            "NIST CSF",
            "PCI DSS"
        ],
        correct: 1
    },
    {
        question: "¿Cuál es el objetivo del proceso de análisis de riesgos en la empresa?",
        options: [
            "Eliminar todos los gastos de TI",
            "Identificar errores de programación",
            "Tratar riesgos inaceptables según el Manual de Gestión",
            "Sancionar a los empleados descuidados"
        ],
        correct: 2
    },
    {
        question: "¿Qué debe hacerse antes de otorgar acceso a la información de Datalatina a un tercero?",
        options: [
            "Solo pedirle una identificación",
            "Firmar un acuerdo de confidencialidad",
            "Darle acceso total y luego revisar",
            "No es necesario hacer nada especial"
        ],
        correct: 1
    },
    {
        question: "¿Cómo se clasifican los activos de información en Datalatina?",
        options: [
            "Importantes y No Importantes",
            "Nuevos y Viejos",
            "Según su valor, criticidad y sensibilidad",
            "Por el tamaño del archivo"
        ],
        correct: 2
    },
    {
        question: "¿Cuál es la consecuencia de incumplir intencionalmente las políticas de seguridad?",
        options: [
            "No hay consecuencias",
            "Un correo de advertencia",
            "Medidas disciplinarias según el reglamento interno",
            "Un bono por honestidad"
        ],
        correct: 2
    }
];

let currentQuestionIndex = 0;
let score = 0;
let canAnswer = true;

// DOM Elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const endScreen = document.getElementById('end-screen');
const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const questionText = document.getElementById('question-text');
const optionButtons = document.querySelectorAll('.option-btn');
const prizeItems = document.querySelectorAll('#prize-list li');
const questionNumberDisplay = document.getElementById('question-number');
const progressBar = document.getElementById('progress-bar');
const resultTitle = document.getElementById('result-title');
const resultMessage = document.getElementById('result-message');
const finalScoreDisplay = document.getElementById('final-score');
const currentScoreDisplay = document.getElementById('current-score');

// Initialize Game
startBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', startGame);

function startGame() {
    currentQuestionIndex = 0;
    score = 0;
    canAnswer = true;
    
    startScreen.classList.remove('active');
    endScreen.classList.remove('active');
    quizScreen.classList.add('active');
    
    updatePyramid();
    showQuestion();
}

function showQuestion() {
    const question = questions[currentQuestionIndex];
    questionText.textContent = question.question;
    questionNumberDisplay.textContent = `Pregunta ${currentQuestionIndex + 1}/10`;
    currentScoreDisplay.textContent = `Puntos: ${score}`;
    
    // Update progress bar
    const progress = ((currentQuestionIndex) / questions.length) * 100;
    progressBar.style.width = `${progress}%`;

    optionButtons.forEach((btn, index) => {
        btn.textContent = question.options[index];
        btn.className = 'option-btn'; // Reset classes
        btn.onclick = () => handleAnswer(index);
    });
    
    canAnswer = true;
    updatePyramid();
}

function handleAnswer(selectedIndex) {
    if (!canAnswer) return;
    canAnswer = false;

    const correctIndex = questions[currentQuestionIndex].correct;
    const buttons = document.querySelectorAll('.option-btn');

    if (selectedIndex === correctIndex) {
        buttons[selectedIndex].classList.add('correct');
        score++;
        
        // Efecto visual de pirámide completada
        prizeItems[currentQuestionIndex].classList.add('completed');
        
        setTimeout(() => {
            nextQuestion();
        }, 1500);
    } else {
        buttons[selectedIndex].classList.add('wrong');
        buttons[correctIndex].classList.add('correct');
        
        setTimeout(() => {
            endGame();
        }, 2000);
    }
}

function nextQuestion() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        endGame();
    }
}

function updatePyramid() {
    prizeItems.forEach((item, index) => {
        item.classList.remove('active');
        if (index === currentQuestionIndex) {
            item.classList.add('active');
            item.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    });
}

function endGame() {
    quizScreen.classList.remove('active');
    endScreen.classList.add('active');
    
    // Update progress bar to final
    progressBar.style.width = '100%';

    finalScoreDisplay.textContent = `${score}/10`;
    
    if (score === 10) {
        resultTitle.textContent = "¡MISIÓN CUMPLIDA!";
        resultMessage.textContent = "Has demostrado ser un experto en la seguridad de Datalatina. ¡Felicidades, Millonario de la Ciberseguridad!";
    } else if (score >= 7) {
        resultTitle.textContent = "MISIÓN COMPLETADA";
        resultMessage.textContent = "Buen trabajo, Agente. Tu conocimiento es sólido, pero aún hay detalles por pulir para llegar a la cima.";
    } else {
        resultTitle.textContent = "MISIÓN FALLIDA";
        resultMessage.textContent = "Necesitas repasar la Política de Seguridad de la Información. La integridad de Datalatina depende de todos.";
    }
}
