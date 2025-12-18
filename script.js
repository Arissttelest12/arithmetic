// Game State
let gameState = {
    playerName: '',
    currentLevel: '',
    currentQuestionIndex: 0,
    totalScore: 0,
    levelScores: {
        easy: 0,
        medium: 0,
        hard: 0
    },
    questions: [],
    answers: [],
    isPlaying: false
};

// Level Configuration
const levelConfig = {
    easy: {
        questions: easyQuestions,
        correctPoints: 100,
        wrongPoints: -100,
        label: 'EASY'
    },
    medium: {
        questions: mediumQuestions,
        correctPoints: 150,
        wrongPoints: -150,
        label: 'MEDIUM'
    },
    hard: {
        questions: hardQuestions,
        correctPoints: 300,
        wrongPoints: -300,
        label: 'HARD'
    }
};

// Audio Elements
let bgmAudio, correctAudio, wrongAudio;
let audioEnabled = false;

// Initialize Audio
document.addEventListener('DOMContentLoaded', function() {
    bgmAudio = document.getElementById('bgm');
    correctAudio = document.getElementById('correctSound');
    wrongAudio = document.getElementById('wrongSound');
    
    // Set volume
    if (bgmAudio) bgmAudio.volume = 0.3;
    if (correctAudio) correctAudio.volume = 0.5;
    if (wrongAudio) wrongAudio.volume = 0.5;
    
    // Enable audio on first user interaction
    document.addEventListener('click', enableAudio, { once: true });
});

function enableAudio() {
    audioEnabled = true;
    playBGM();
}

function playBGM() {
    if (bgmAudio && audioEnabled) {
        bgmAudio.play().catch(e => console.log('BGM play failed:', e));
    }
}

function playCorrectSound() {
    if (correctAudio && audioEnabled) {
        correctAudio.currentTime = 0;
        correctAudio.play().catch(e => console.log('Correct sound play failed:', e));
    }
}

function playWrongSound() {
    if (wrongAudio && audioEnabled) {
        wrongAudio.currentTime = 0;
        wrongAudio.play().catch(e => console.log('Wrong sound play failed:', e));
    }
}

// SweetAlert2 Custom Theme
const swalTheme = {
    background: 'rgba(11, 52, 82, 0.95)',
    backdrop: 'rgba(0, 0, 0, 0.7)',
    color: '#ffffff',
    confirmButtonColor: '#9927B5',
    confirmButtonText: 'OK',
    customClass: {
        popup: 'swal2-popup-scifi',
        title: 'swal2-title-scifi',
        htmlContainer: 'swal2-html-scifi'
    },
    didOpen: () => {
        // Add sci-fi styling
        const popup = document.querySelector('.swal2-popup');
        if (popup) {
            popup.style.border = '2px solid rgba(153, 39, 181, 0.5)';
            popup.style.borderRadius = '15px';
            popup.style.boxShadow = '0 0 30px rgba(153, 39, 181, 0.3)';
        }
    }
};

// Show Input Name Dialog
function showInputNameDialog(level) {
    Swal.fire({
        ...swalTheme,
        title: 'MULAI PERMAINAN',
        html: `
            <div style="text-align: left; margin-bottom: 1rem;">
                <label for="playerNameInput" style="display: block; margin-bottom: 0.5rem; color: #ffffff;">Masukkan Nama:</label>
                <input type="text" id="playerNameInput" class="swal2-input" 
                       placeholder="Nama pemain..." 
                       style="width: 100%; padding: 0.8rem; font-size: 1rem; border-radius: 8px; border: 2px solid rgba(255,255,255,0.3); background: rgba(255,255,255,0.1); color: #ffffff;">
            </div>
            <div style="margin-top: 1rem; font-size: 0.9rem; opacity: 0.8;">
                Level: <strong>${levelConfig[level].label}</strong><br>
                ${levelConfig[level].questions.length} soal menantang!
            </div>
        `,
        confirmButtonText: 'MULAI',
        confirmButtonColor: '#9927B5',
        preConfirm: () => {
            const name = document.getElementById('playerNameInput').value.trim();
            if (!name) {
                Swal.showValidationMessage('Nama tidak boleh kosong!');
                return false;
            }
            if (name.length < 2) {
                Swal.showValidationMessage('Nama minimal 2 karakter!');
                return false;
            }
            return name;
        },
        allowOutsideClick: false,
        allowEscapeKey: false
    }).then((result) => {
        if (result.isConfirmed && result.value) {
            gameState.playerName = result.value;
            initializeGame(level);
        }
    });
}

// Start Game
function startGame(level) {
    showInputNameDialog(level);
}

// Initialize Game
function initializeGame(level) {
    gameState.currentLevel = level;
    gameState.currentQuestionIndex = 0;
    gameState.questions = [...levelConfig[level].questions];
    gameState.answers = [];
    gameState.isPlaying = true;
    
    // Reset level score if starting new level
    if (!gameState.levelScores.hasOwnProperty(level)) {
        gameState.levelScores[level] = 0;
    }
    
    // Hide welcome screen and show game screen
    document.getElementById('welcomeScreen').style.display = 'none';
    document.getElementById('rankingScreen').style.display = 'none';
    document.getElementById('resultScreen').style.display = 'none';
    document.getElementById('gameScreen').style.display = 'block';
    
    // Update UI
    updateGameUI();
    displayQuestion();
    
    // Focus on input
    setTimeout(() => {
        document.getElementById('answerInput').focus();
    }, 300);
}

// Update Game UI
function updateGameUI() {
    document.getElementById('playerName').textContent = gameState.playerName;
    document.getElementById('currentLevel').textContent = levelConfig[gameState.currentLevel].label;
    document.getElementById('questionNumber').textContent = gameState.currentQuestionIndex + 1;
    document.getElementById('currentScore').textContent = gameState.totalScore.toLocaleString();
    
    const config = levelConfig[gameState.currentLevel];
    document.getElementById('questionPoints').textContent = 
        `${gameState.currentQuestionIndex < config.questions.length ? '+' : ''}${config.correctPoints} poin`;
}

// Display Question
function displayQuestion() {
    const config = levelConfig[gameState.currentLevel];
    const question = config.questions[gameState.currentQuestionIndex];
    
    if (!question) {
        endGame();
        return;
    }
    
    document.getElementById('questionTitle').textContent = `SOAL ${gameState.currentQuestionIndex + 1}`;
    document.getElementById('questionText').innerHTML = question.question;
    document.getElementById('answerInput').value = '';
    
    updateGameUI();
}

// Submit Answer
function submitAnswer() {
    const answerInput = document.getElementById('answerInput');
    const userAnswer = answerInput.value.trim();
    
    if (!userAnswer) {
        Swal.fire({
            ...swalTheme,
            icon: 'warning',
            title: 'Jawaban Kosong',
            text: 'Silakan masukkan jawaban terlebih dahulu!'
        });
        return;
    }
    
    const config = levelConfig[gameState.currentLevel];
    const question = config.questions[gameState.currentQuestionIndex];
    const correctAnswer = question.answer;
    
    // Check answer (case insensitive for text answers)
    const isCorrect = userAnswer.toLowerCase() === correctAnswer.toString().toLowerCase();
    
    // Calculate score
    const points = isCorrect ? config.correctPoints : config.wrongPoints;
    gameState.totalScore += points;
    gameState.levelScores[gameState.currentLevel] += points;
    
    // Save answer
    gameState.answers.push({
        questionIndex: gameState.currentQuestionIndex,
        userAnswer: userAnswer,
        correctAnswer: correctAnswer,
        isCorrect: isCorrect,
        points: points
    });
    
    // Play sound
    if (isCorrect) {
        playCorrectSound();
    } else {
        playWrongSound();
    }
    
    // Show result
    showAnswerResult(isCorrect, points, correctAnswer);
}

// Show Answer Result
function showAnswerResult(isCorrect, points, correctAnswer) {
    const config = levelConfig[gameState.currentLevel];
    const questionNumber = gameState.currentQuestionIndex + 1;
    
    Swal.fire({
        ...swalTheme,
        icon: isCorrect ? 'success' : 'error',
        title: isCorrect ? 'BENAR!' : 'SALAH!',
        html: `
            <div style="font-size: 1.2rem; margin: 1rem 0;">
                ${isCorrect ? 
                    `<div style="color: #00ff88; font-weight: bold;">+${points} poin</div>` : 
                    `<div style="color: #ff4444; font-weight: bold;">${points} poin</div>`
                }
            </div>
            ${!isCorrect ? 
                `<div style="margin-top: 1rem; font-size: 1rem; opacity: 0.8;">
                    Jawaban yang benar: <strong style="color: #00ff88;">${correctAnswer}</strong>
                </div>` : 
                ''
            }
        `,
        confirmButtonText: 'LANJUT',
        confirmButtonColor: isCorrect ? '#00ff88' : '#ff4444',
        timer: 3000,
        timerProgressBar: true,
        allowOutsideClick: false,
        allowEscapeKey: false
    }).then(() => {
        nextQuestion();
    });
}

// Next Question
function nextQuestion() {
    gameState.currentQuestionIndex++;
    
    const config = levelConfig[gameState.currentLevel];
    if (gameState.currentQuestionIndex >= config.questions.length) {
        endGame();
    } else {
        displayQuestion();
        // Focus on input
        setTimeout(() => {
            document.getElementById('answerInput').focus();
        }, 100);
    }
}

// End Game
function endGame() {
    gameState.isPlaying = false;
    
    // Update result screen
    document.getElementById('finalScore').textContent = gameState.totalScore.toLocaleString();
    document.getElementById('resultPlayerName').textContent = gameState.playerName;
    document.getElementById('easyScore').textContent = (gameState.levelScores.easy || 0).toLocaleString();
    document.getElementById('mediumScore').textContent = (gameState.levelScores.medium || 0).toLocaleString();
    document.getElementById('hardScore').textContent = (gameState.levelScores.hard || 0).toLocaleString();
    
    // Hide game screen and show result screen
    document.getElementById('gameScreen').style.display = 'none';
    document.getElementById('resultScreen').style.display = 'block';
    
    // Show completion message
    Swal.fire({
        ...swalTheme,
        icon: 'success',
        title: 'SELAMAT!',
        html: `
            <div style="margin: 1rem 0;">
                <h3 style="color: #ffffff; margin-bottom: 1rem;">Level ${levelConfig[gameState.currentLevel].label} Selesai!</h3>
                <div style="font-size: 2rem; font-weight: bold; color: #9927B5;">
                    ${gameState.totalScore.toLocaleString()} poin
                </div>
            </div>
        `,
        confirmButtonText: 'LIHAT HASIL',
        confirmButtonColor: '#9927B5'
    });
}

// Save Score to Firebase
function saveScore() {
    if (!window.firebaseDB) {
        Swal.fire({
            ...swalTheme,
            icon: 'error',
            title: 'Firebase Belum Terhubung',
            text: 'Silakan konfigurasi Firebase terlebih dahulu untuk menyimpan score!'
        });
        return;
    }
    
    const scoreData = {
        name: gameState.playerName,
        score: gameState.totalScore,
        level: gameState.currentLevel,
        levelScores: gameState.levelScores,
        timestamp: new Date().toISOString(),
        date: new Date().toLocaleDateString('id-ID', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        })
    };
    
    // Show loading
    Swal.fire({
        ...swalTheme,
        title: 'Menyimpan Score...',
        html: '<div class="loading"></div>',
        showConfirmButton: false,
        allowOutsideClick: false
    });
    
    // Save to Firebase
    window.firebasePush(window.firebaseRef(window.firebaseDB, 'scores'), scoreData)
        .then(() => {
            Swal.fire({
                ...swalTheme,
                icon: 'success',
                title: 'Score Tersimpan!',
                text: 'Score kamu berhasil disimpan ke leaderboard.',
                confirmButtonText: 'LIHAT RANKING',
                confirmButtonColor: '#9927B5'
            }).then(() => {
                showRanking();
            });
        })
        .catch((error) => {
            console.error('Save error:', error);
            Swal.fire({
                ...swalTheme,
                icon: 'error',
                title: 'Gagal Menyimpan',
                text: 'Terjadi kesalahan saat menyimpan score. Silakan coba lagi.'
            });
        });
}

// Show Ranking
function showRanking() {
    // Hide other screens
    document.getElementById('welcomeScreen').style.display = 'none';
    document.getElementById('gameScreen').style.display = 'none';
    document.getElementById('resultScreen').style.display = 'none';
    document.getElementById('rankingScreen').style.display = 'block';
    
    // Load ranking data
    loadRankingData();
}

// Load Ranking Data
function loadRankingData() {
    const tbody = document.getElementById('rankingTableBody');
    
    if (!window.firebaseDB) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5" style="text-align: center; padding: 2rem;">
                    Firebase belum terkonfigurasi
                </td>
            </tr>
        `;
        return;
    }
    
    // Show loading
    tbody.innerHTML = `
        <tr>
            <td colspan="5" style="text-align: center; padding: 2rem;">
                <div class="loading"></div> Loading...
            </td>
        </tr>
    `;
    
    // Get data from Firebase
    const scoresRef = window.firebaseRef(window.firebaseDB, 'scores');
    window.firebaseOnValue(scoresRef, (snapshot) => {
        const data = snapshot.val();
        
        if (!data) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="5" style="text-align: center; padding: 2rem;">
                        Belum ada data ranking
                    </td>
                </tr>
            `;
            return;
        }
        
        // Convert to array and sort by score
        const scores = Object.values(data)
            .sort((a, b) => b.score - a.score)
            .slice(0, 50); // Top 50
        
        // Render table
        tbody.innerHTML = scores.map((score, index) => `
            <tr>
                <td>
                    <span class="rank-number">
                        ${index + 1 <= 3 ? ['🥇', '🥈', '🥉'][index] : `${index + 1}.`}
                    </span>
                </td>
                <td>${score.name}</td>
                <td style="font-weight: bold; color: #9927B5;">
                    ${score.score.toLocaleString()}
                </td>
                <td>${levelConfig[score.level]?.label || score.level?.toUpperCase()}</td>
                <td>${score.date || '-'}</td>
            </tr>
        `).join('');
    }, {
        onlyOnce: true
    });
}

// Back to Menu
function backToMenu() {
    // Reset game state if needed
    if (gameState.isPlaying) {
        Swal.fire({
            ...swalTheme,
            icon: 'warning',
            title: 'Keluar dari Game?',
            text: 'Progress saat ini akan hilang. Yakin ingin keluar?',
            showCancelButton: true,
            confirmButtonText: 'YA',
            cancelButtonText: 'TIDAK',
            confirmButtonColor: '#ff4444',
            cancelButtonColor: '#666666'
        }).then((result) => {
            if (result.isConfirmed) {
                resetGame();
                showWelcomeScreen();
            }
        });
    } else {
        showWelcomeScreen();
    }
}

// Show Welcome Screen
function showWelcomeScreen() {
    document.getElementById('gameScreen').style.display = 'none';
    document.getElementById('resultScreen').style.display = 'none';
    document.getElementById('rankingScreen').style.display = 'none';
    document.getElementById('welcomeScreen').style.display = 'block';
}

// Reset Game
function resetGame() {
    gameState = {
        playerName: '',
        currentLevel: '',
        currentQuestionIndex: 0,
        totalScore: 0,
        levelScores: {
            easy: gameState.levelScores.easy || 0,
            medium: gameState.levelScores.medium || 0,
            hard: gameState.levelScores.hard || 0
        },
        questions: [],
        answers: [],
        isPlaying: false
    };
}

// Handle Enter Key in Answer Input
document.addEventListener('DOMContentLoaded', function() {
    const answerInput = document.getElementById('answerInput');
    if (answerInput) {
        answerInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                submitAnswer();
            }
        });
    }
});

// Prevent form submission on Enter
document.addEventListener('submit', function(e) {
    e.preventDefault();
});

// Handle page visibility change (pause BGM when tab not active)
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        if (bgmAudio && !bgmAudio.paused) {
            bgmAudio.pause();
        }
    } else {
        playBGM();
    }
});
