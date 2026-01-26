// Interior Angles of Regular Polygons - Part 3
// Complex Problems and Real-World Applications
// Standards: MA.8.GR.1.6, MA.K12.MTR.7.1

// State management
let currentPhase = 1;
let exercisesCompleted = 0;
let independentScore = 0;
let independentAnswered = 0;
const totalIndependent = 20;

// Correct answers for independent practice
const independentAnswers = {
    1: 44,    // Pentagon (108°): 2x + 20 = 108, x = 44
    2: 135,   // Octagon: each angle = 135°
    3: 20,    // Interior 162° → exterior 18° → n = 20
    4: 14,    // Sum 2160° → n = 14
    5: 30,    // Interior 168° → exterior 12° → n = 30
    6: 156,   // 15-sided: (15-2)×180/15 = 156°
    7: 25,    // Hexagon (120°): 5x - 5 = 120, x = 25
    8: 15,    // Exterior 24° → n = 15
    9: 162,   // Sum 3240° → n = 20, each = 162°
    10: 108,  // Pentagon: 108°
    11: 22,   // Decagon (144°): 6x + 12 = 144, x = 22
    12: 120,  // Hexagon (honeycomb): 120°
    13: 10,   // Interior 144° → exterior 36° → n = 10
    14: 10,   // Sum 1440° → n = 10
    15: 12,   // Interior 150° → exterior 30° → n = 12
    16: 160,  // 18-sided: (18-2)×180/18 = 160°
    17: 19,   // Nonagon (140°): 7x + 7 = 140, x = 19
    18: 18,   // Exterior 20° → n = 18
    19: 160,  // Sum 2880° → n = 18, each = 160°
    20: 150   // Dodecagon: 150°
};

// Problem descriptions for print results
const problemDescriptions = {
    1: "Pentagon: (2x + 20)° - find x",
    2: "Stop sign (octagon) - each angle",
    3: "Each angle 162° - find sides",
    4: "Sum 2160° - find sides",
    5: "Each angle 168° - find sides",
    6: "15-sided polygon - each angle",
    7: "Hexagon: (5x - 5)° - find x",
    8: "Exterior 24° - find sides",
    9: "Sum 3240° - each angle",
    10: "Soccer ball pentagon - each angle",
    11: "Decagon: (6x + 12)° - find x",
    12: "Honeycomb hexagon - each angle",
    13: "Each angle 144° - find sides",
    14: "Sum 1440° - find sides",
    15: "Each angle 150° - find sides",
    16: "18-sided polygon - each angle",
    17: "Nonagon: (7x + 7)° - find x",
    18: "Exterior 20° - find sides",
    19: "Sum 2880° - each angle",
    20: "Dodecagon (12 sides) - each angle"
};

// Track student answers for printing
let studentAnswers = {};

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    updateProgress();
    setupEnterKeyListeners();
});

// Setup Enter key listeners for all input fields
function setupEnterKeyListeners() {
    // Guided Practice - Exercise 1
    document.getElementById('ex1-angle').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') checkStep1Ex1();
    });
    document.getElementById('ex1-x').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') checkStep2Ex1();
    });

    // Guided Practice - Exercise 2
    document.getElementById('ex2-sum').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') checkStep1Ex2();
    });
    document.getElementById('ex2-each').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') checkStep2Ex2();
    });

    // Guided Practice - Exercise 3
    document.getElementById('ex3-ext').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') checkStep1Ex3();
    });
    document.getElementById('ex3-n').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') checkStep2Ex3();
    });

    // Guided Practice - Exercise 4
    document.getElementById('ex4-n').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') checkStep1Ex4();
    });
    document.getElementById('ex4-each').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') checkStep2Ex4();
    });

    // Independent Practice
    for (let i = 1; i <= 20; i++) {
        document.getElementById(`ind${i}-input`).addEventListener('keypress', function(e) {
            if (e.key === 'Enter') checkIndependent(i);
        });
    }
}

// Navigation functions
function nextPhase() {
    if (currentPhase < 5) {
        document.getElementById(`phase${currentPhase}`).classList.remove('active');
        document.querySelector(`.phase-dot[data-phase="${currentPhase}"]`).classList.remove('active');
        document.querySelector(`.phase-dot[data-phase="${currentPhase}"]`).classList.add('completed');

        currentPhase++;

        document.getElementById(`phase${currentPhase}`).classList.add('active');
        document.querySelector(`.phase-dot[data-phase="${currentPhase}"]`).classList.add('active');

        updateProgress();
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Update final scores when entering phase 5
        if (currentPhase === 5) {
            updateFinalScores();
        }
    }
}

function prevPhase() {
    if (currentPhase > 1) {
        document.getElementById(`phase${currentPhase}`).classList.remove('active');
        document.querySelector(`.phase-dot[data-phase="${currentPhase}"]`).classList.remove('active');

        currentPhase--;

        document.getElementById(`phase${currentPhase}`).classList.add('active');
        document.querySelector(`.phase-dot[data-phase="${currentPhase}"]`).classList.add('active');

        updateProgress();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function updateProgress() {
    const progress = ((currentPhase - 1) / 4) * 100;
    document.getElementById('progressFill').style.width = `${progress}%`;
    document.getElementById('progressText').textContent = `${Math.round(progress)}%`;
}

// ========== Exercise 1: Algebraic Expression (Hexagon) ==========
function checkStep1Ex1() {
    const input = document.getElementById('ex1-angle');
    const result = document.getElementById('ex1-result1');
    const step1 = document.getElementById('ex1-step1');
    const step2 = document.getElementById('ex1-step2');

    if (parseInt(input.value) === 120) {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step1.classList.add('completed');
        step1.classList.remove('active');
        step2.classList.remove('hidden');
        step2.classList.add('visible', 'active');
        input.disabled = true;
        document.getElementById('ex1-x').focus();
    } else {
        result.textContent = 'Try again';
        result.className = 'result-badge incorrect';
        input.focus();
    }
}

function checkStep2Ex1() {
    const input = document.getElementById('ex1-x');
    const result = document.getElementById('ex1-result2');
    const step2 = document.getElementById('ex1-step2');
    const step3 = document.getElementById('ex1-step3');

    if (parseInt(input.value) === 36) {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step2.classList.add('completed');
        step2.classList.remove('active');
        step3.classList.remove('hidden');
        step3.classList.add('visible', 'active');
        input.disabled = true;
    } else {
        result.textContent = 'Try again';
        result.className = 'result-badge incorrect';
        input.focus();
    }
}

// ========== Exercise 2: Stop Sign (Octagon) ==========
function checkStep1Ex2() {
    const input = document.getElementById('ex2-sum');
    const result = document.getElementById('ex2-result1');
    const step1 = document.getElementById('ex2-step1');
    const step2 = document.getElementById('ex2-step2');

    if (parseInt(input.value) === 1080) {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step1.classList.add('completed');
        step1.classList.remove('active');
        step2.classList.remove('hidden');
        step2.classList.add('visible', 'active');
        input.disabled = true;
        document.getElementById('ex2-each').focus();
    } else {
        result.textContent = 'Try again';
        result.className = 'result-badge incorrect';
        input.focus();
    }
}

function checkStep2Ex2() {
    const input = document.getElementById('ex2-each');
    const result = document.getElementById('ex2-result2');
    const step2 = document.getElementById('ex2-step2');
    const step3 = document.getElementById('ex2-step3');

    if (parseInt(input.value) === 135) {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step2.classList.add('completed');
        step2.classList.remove('active');
        step3.classList.remove('hidden');
        step3.classList.add('visible', 'active');
        input.disabled = true;
    } else {
        result.textContent = 'Try again';
        result.className = 'result-badge incorrect';
        input.focus();
    }
}

// ========== Exercise 3: Finding Number of Sides ==========
function checkStep1Ex3() {
    const input = document.getElementById('ex3-ext');
    const result = document.getElementById('ex3-result1');
    const step1 = document.getElementById('ex3-step1');
    const step2 = document.getElementById('ex3-step2');

    if (parseInt(input.value) === 40) {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step1.classList.add('completed');
        step1.classList.remove('active');
        step2.classList.remove('hidden');
        step2.classList.add('visible', 'active');
        input.disabled = true;
        document.getElementById('ex3-n').focus();
    } else {
        result.textContent = 'Try again';
        result.className = 'result-badge incorrect';
        input.focus();
    }
}

function checkStep2Ex3() {
    const input = document.getElementById('ex3-n');
    const result = document.getElementById('ex3-result2');
    const step2 = document.getElementById('ex3-step2');
    const step3 = document.getElementById('ex3-step3');

    if (parseInt(input.value) === 9) {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step2.classList.add('completed');
        step2.classList.remove('active');
        step3.classList.remove('hidden');
        step3.classList.add('visible', 'active');
        input.disabled = true;
    } else {
        result.textContent = 'Try again';
        result.className = 'result-badge incorrect';
        input.focus();
    }
}

// ========== Exercise 4: Working from Sum ==========
function checkStep1Ex4() {
    const input = document.getElementById('ex4-n');
    const result = document.getElementById('ex4-result1');
    const step1 = document.getElementById('ex4-step1');
    const step2 = document.getElementById('ex4-step2');

    if (parseInt(input.value) === 12) {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step1.classList.add('completed');
        step1.classList.remove('active');
        step2.classList.remove('hidden');
        step2.classList.add('visible', 'active');
        input.disabled = true;
        document.getElementById('ex4-each').focus();
    } else {
        result.textContent = 'Try again';
        result.className = 'result-badge incorrect';
        input.focus();
    }
}

function checkStep2Ex4() {
    const input = document.getElementById('ex4-each');
    const result = document.getElementById('ex4-result2');
    const step2 = document.getElementById('ex4-step2');
    const step3 = document.getElementById('ex4-step3');

    if (parseInt(input.value) === 150) {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step2.classList.add('completed');
        step2.classList.remove('active');
        step3.classList.remove('hidden');
        step3.classList.add('visible', 'active');
        input.disabled = true;
    } else {
        result.textContent = 'Try again';
        result.className = 'result-badge incorrect';
        input.focus();
    }
}

// Complete exercise and move to next
function completeExercise(exerciseNum) {
    exercisesCompleted++;

    if (exerciseNum < 4) {
        document.getElementById(`exercise${exerciseNum}`).style.display = 'none';
        document.getElementById(`exercise${exerciseNum + 1}`).style.display = 'block';
    } else {
        // All exercises completed - enable continue button
        document.getElementById('phase3Next').disabled = false;
    }
}

// ========== Independent Practice ==========
function checkIndependent(problemNum) {
    const input = document.getElementById(`ind${problemNum}-input`);
    const result = document.getElementById(`ind${problemNum}-result`);
    const submitBtn = input.parentElement.querySelector('.submit-btn');

    if (input.disabled) return;

    const userAnswer = parseInt(input.value);
    const correctAnswer = independentAnswers[problemNum];

    studentAnswers[problemNum] = {
        answer: userAnswer,
        correct: userAnswer === correctAnswer,
        correctAnswer: correctAnswer
    };

    if (userAnswer === correctAnswer) {
        result.textContent = '✓';
        result.style.color = '#10b981';
        independentScore++;
    } else {
        result.textContent = '✗';
        result.style.color = '#ef4444';
    }

    input.disabled = true;
    submitBtn.disabled = true;
    independentAnswered++;

    // Update score display
    document.getElementById('independentScore').textContent = independentScore;

    // Check if all problems are completed
    if (independentAnswered === totalIndependent) {
        showFinalScore();
    }
}

function showFinalScore() {
    const finalScoreDiv = document.getElementById('finalScore');
    const finalScoreNumber = document.getElementById('finalScoreNumber');

    finalScoreNumber.textContent = `${independentScore}/${totalIndependent}`;
    finalScoreDiv.style.display = 'block';
    document.getElementById('phase4Next').disabled = false;
}

function updateFinalScores() {
    document.getElementById('finalIndScore').textContent = `${independentScore}/${totalIndependent}`;
    const percentage = Math.round((independentScore / totalIndependent) * 100);
    document.getElementById('overallScore').textContent = `${independentScore}/${totalIndependent} (${percentage}%)`;
}

// ========== Print Functions ==========
function printWorksheet() {
    document.body.classList.add('printing-worksheet');
    window.print();
    document.body.classList.remove('printing-worksheet');
}

function printResults() {
    // Populate print results
    const resultsContainer = document.getElementById('printIndependentResults');
    resultsContainer.innerHTML = '';

    for (let i = 1; i <= totalIndependent; i++) {
        const answer = studentAnswers[i];
        const div = document.createElement('div');
        div.className = `result-item ${answer && answer.correct ? 'correct' : 'incorrect'}`;

        if (answer) {
            div.innerHTML = `
                <span>${i}. ${problemDescriptions[i]}</span>
                <span>Your answer: ${answer.answer} ${answer.correct ? '✓' : '✗ (Correct: ' + answer.correctAnswer + ')'}</span>
            `;
        } else {
            div.innerHTML = `
                <span>${i}. ${problemDescriptions[i]}</span>
                <span>Not answered</span>
            `;
        }

        resultsContainer.appendChild(div);
    }

    const percentage = Math.round((independentScore / totalIndependent) * 100);

    document.getElementById('printFinalScore').textContent = `${independentScore}/${totalIndependent}`;
    document.getElementById('printPercentage').textContent = `${percentage}%`;

    document.body.classList.remove('printing-worksheet');
    window.print();
}

function restartLesson() {
    // Reset state
    currentPhase = 1;
    exercisesCompleted = 0;
    independentScore = 0;
    independentAnswered = 0;
    studentAnswers = {};

    // Reset UI - phases
    document.querySelectorAll('.content-card').forEach(card => card.classList.remove('active'));
    document.getElementById('phase1').classList.add('active');

    // Reset phase dots
    document.querySelectorAll('.phase-dot').forEach((dot, index) => {
        dot.classList.remove('active', 'completed');
        if (index === 0) dot.classList.add('active');
    });

    // Reset exercises
    for (let i = 1; i <= 4; i++) {
        const exercise = document.getElementById(`exercise${i}`);
        exercise.style.display = i === 1 ? 'block' : 'none';

        // Reset steps
        for (let j = 1; j <= 3; j++) {
            const step = document.getElementById(`ex${i}-step${j}`);
            if (step) {
                step.classList.remove('completed', 'active');
                if (j === 1) {
                    step.classList.remove('hidden');
                    step.classList.add('visible', 'active');
                } else {
                    step.classList.add('hidden');
                    step.classList.remove('visible');
                }
            }
        }
    }

    // Reset Exercise 1 inputs
    const ex1Angle = document.getElementById('ex1-angle');
    const ex1X = document.getElementById('ex1-x');
    if (ex1Angle) { ex1Angle.value = ''; ex1Angle.disabled = false; }
    if (ex1X) { ex1X.value = ''; ex1X.disabled = false; }

    // Reset Exercise 2 inputs
    const ex2Sum = document.getElementById('ex2-sum');
    const ex2Each = document.getElementById('ex2-each');
    if (ex2Sum) { ex2Sum.value = ''; ex2Sum.disabled = false; }
    if (ex2Each) { ex2Each.value = ''; ex2Each.disabled = false; }

    // Reset Exercise 3 inputs
    const ex3Ext = document.getElementById('ex3-ext');
    const ex3N = document.getElementById('ex3-n');
    if (ex3Ext) { ex3Ext.value = ''; ex3Ext.disabled = false; }
    if (ex3N) { ex3N.value = ''; ex3N.disabled = false; }

    // Reset Exercise 4 inputs
    const ex4N = document.getElementById('ex4-n');
    const ex4Each = document.getElementById('ex4-each');
    if (ex4N) { ex4N.value = ''; ex4N.disabled = false; }
    if (ex4Each) { ex4Each.value = ''; ex4Each.disabled = false; }

    // Reset result badges
    for (let i = 1; i <= 4; i++) {
        const result1 = document.getElementById(`ex${i}-result1`);
        const result2 = document.getElementById(`ex${i}-result2`);
        if (result1) { result1.textContent = ''; result1.className = 'result-badge'; }
        if (result2) { result2.textContent = ''; result2.className = 'result-badge'; }
    }

    // Reset independent practice
    for (let i = 1; i <= totalIndependent; i++) {
        const input = document.getElementById(`ind${i}-input`);
        const result = document.getElementById(`ind${i}-result`);
        const submitBtn = input.parentElement.querySelector('.submit-btn');

        input.value = '';
        input.disabled = false;
        result.textContent = '';
        submitBtn.disabled = false;
    }

    // Reset scores and buttons
    document.getElementById('independentScore').textContent = '0';
    document.getElementById('finalScore').style.display = 'none';
    document.getElementById('phase3Next').disabled = true;
    document.getElementById('phase4Next').disabled = true;

    // Reset progress
    updateProgress();

    window.scrollTo({ top: 0, behavior: 'smooth' });
}
