const palabras = [
    { word: "Serendipia", type: "sustantivo femenino", def: "Hallazgo afortunado e inesperado que se produce cuando se está buscando otra cosa distinta.", example: '"El descubrimiento de la penicilina fue una pura serendipia."' },
    { word: "Efímero", type: "adjetivo", def: "Aquello que dura por un período muy corto de tiempo; pasajero.", example: '"El arte con hielo es hermoso pero lamentablemente efímero."' },
    { word: "Inmarcesible", type: "adjetivo", def: "Que no se puede marchitar; que mantiene su belleza o vigor de forma permanente.", example: '"Dejó un legado inmarcesible en la historia de la literatura."' },
    { word: "Nefelibata", type: "adjetivo / sustantivo", def: "Dicho de una persona soñadora que no se apercibe de la realidad; que anda por las nubes.", example: '"No presta atención a los problemas reales, es un nefelibata."' }
];

const datosMundo = [
    { topic: "Geografía e Historia", body: "El desierto del Sahara no es el más grande del mundo. El desierto más grande del planeta es la Antártida, ya que técnicamente un desierto se define por sus bajas precipitaciones.", extra: "Solo el 25% del Sahara es arena; el resto son rocas y grava." },
    { topic: "Naturaleza y Ciencia", body: "Los hongos están más cerca genéticamente de los animales que de las plantas. No realizan la fotosíntesis y absorben nutrientes de su entorno igual que nosotros.", extra: "El organismo vivo más grande del mundo es un hongo en Oregón." },
    { topic: "Fauna Increíble", body: "Los pulpos tienen tres corazones, nueve cerebros y su sangre es de color azul debido a que utilizan cobre en lugar de hierro para transportar el oxígeno.", extra: "Dos de sus corazones dejan de latir cuando el pulpo nada." },
    { topic: "Espacio y Tiempo", body: "Un día en Venus dura más que un año entero en Venus. Tarda más tiempo en dar un giro sobre su propio eje que en dar una vuelta completa alrededor del Sol.", extra: "Además, Venus gira en sentido contrario a la mayoría de planetas." }
];

const juegoQuizData = [
    { word: "Efímero", opciones: ["Que causa un daño enorme.", "Que dura por un período muy corto de tiempo.", "Que no se puede borrar o deshacer."], correcta: 1 },
    { word: "Nefelibata", opciones: ["Persona soñadora que anda por las nubes.", "Persona experta en predecir el clima.", "Sustancia volátil de origen químico."], correcta: 0 },
    { word: "Serendipia", opciones: ["Miedo irracional a los cambios bruscos.", "Sonido agradable y armonioso.", "Hallazgo afortunado e inesperado."], correcta: 2 }
];

const juegoCompleteData = [
    { sentence: '"Dejó un legado _______________ en la historia de la música universal."', correcta: "Inmarcesible" },
    { sentence: '"Su felicidad fue _______________, ya que pronto recibió malas noticias."', correcta: "Efímero" },
    { sentence: '"Juan vive obsesionado con la fantasía, es un total _______________."', correcta: "Nefelibata" }
];

let currentWordIndex = 0;
let currentFactIndex = 0;
let quizIndex = 0;
let completeIndex = 0;
let activeGame = 'quiz';

function getRandomWord() {
    currentWordIndex = (currentWordIndex + 1) % palabras.length;
    document.getElementById("word-title").innerText = palabras[currentWordIndex].word;
    document.getElementById("word-type").innerHTML = `<i>${palabras[currentWordIndex].type}</i>`;
    document.getElementById("word-def").innerText = palabras[currentWordIndex].def;
    document.getElementById("word-example").innerText = palabras[currentWordIndex].example;
}

function getRandomFact() {
    currentFactIndex = (currentFactIndex + 1) % datosMundo.length;
    document.getElementById("fact-topic").innerHTML = `<i>${datosMundo[currentFactIndex].topic}</i>`;
    document.getElementById("fact-body").innerText = datosMundo[currentFactIndex].body;
    document.getElementById("fact-extra").innerHTML = `<strong>Dato extra:</strong> ${datosMundo[currentFactIndex].extra}`;
}

function switchGame(gameType) {
    activeGame = gameType;
    const tabs = document.querySelectorAll('.tab-btn');
    tabs[0].classList.toggle('active', gameType === 'quiz');
    tabs[1].classList.toggle('active', gameType === 'complete');

    document.getElementById('game-quiz').classList.toggle('hidden', gameType !== 'quiz');
    document.getElementById('game-complete').classList.toggle('hidden', gameType !== 'complete');
    clearFeedback();
}

function checkQuizAnswer(selectedIndex) {
    const feedback = document.getElementById('game-feedback');
    const correctIndex = juegoQuizData[quizIndex].correcta;
    resetOptionStyles('#game-quiz .option-btn');

    if (selectedIndex === correctIndex) {
        document.getElementById(`opt${selectedIndex}`).classList.add('correct');
        feedback.className = "feedback-text correct";
        feedback.innerText = "¡Correcto! Excelente dominio del léxico. 🎉";
    } else {
        document.getElementById(`opt${selectedIndex}`).classList.add('incorrect');
        document.getElementById(`opt${correctIndex}`).classList.add('correct');
        feedback.className = "feedback-text incorrect";
        feedback.innerText = "Incorrecto. ¡Sigue practicando! ❌";
    }
}

function checkCompleteAnswer(selectedWord, element) {
    const feedback = document.getElementById('game-feedback');
    const correctWord = juegoCompleteData[completeIndex].correcta;
    resetOptionStyles('#game-complete .option-btn');

    if (selectedWord === correctWord) {
        element.classList.add('correct');
        feedback.className = "feedback-text correct";
        feedback.innerText = "¡Completado con éxito! Encaja perfectamente. ✨";
    } else {
        element.classList.add('incorrect');
        feedback.className = "feedback-text incorrect";
        feedback.innerText = `Incorrecto. La respuesta era: ${correctWord}. ❌`;
    }
}

function resetGames() {
    clearFeedback();
    if (activeGame === 'quiz') {
        quizIndex = (quizIndex + 1) % juegoQuizData.length;
        document.getElementById('quiz-word').innerText = juegoQuizData[quizIndex].word;
        document.getElementById('opt0').innerText = juegoQuizData[quizIndex].opciones[0];
        document.getElementById('opt1').innerText = juegoQuizData[quizIndex].opciones[1];
        document.getElementById('opt2').innerText = juegoQuizData[quizIndex].opciones[2];
        resetOptionStyles('#game-quiz .option-btn');
    } else {
        completeIndex = (completeIndex + 1) % juegoCompleteData.length;
        document.getElementById('complete-sentence').innerText = juegoCompleteData[completeIndex].sentence;
        resetOptionStyles('#game-complete .option-btn');
    }
}

function resetOptionStyles(selector) {
    document.querySelectorAll(selector).forEach(btn => {
        btn.classList.remove('correct', 'incorrect');
    });
}

function clearFeedback() {
    const feedback = document.getElementById('game-feedback');
    feedback.innerText = "";
    feedback.className = "feedback-text";
}

function setTodayDate() {
    const opciones = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const hoy = new Date().toLocaleDateString('es-ES', opciones);
    document.getElementById("current-date").innerText = hoy.charAt(0).toUpperCase() + hoy.slice(1);
}

setTodayDate();