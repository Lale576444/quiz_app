// Quiz Database
const quizDatabase = {
    Mathematics: {
        category: 'science',
        Easy: [
            { q: "What is 5 + 7?", a: ["10", "12", "13", "15"], c: 1, h: "Add the two numbers together", exp: "5 + 7 = 12" },
            { q: "What is 15 - 8?", a: ["6", "7", "8", "9"], c: 1, h: "Subtract 8 from 15", exp: "15 - 8 = 7" },
            { q: "What is 6 × 4?", a: ["20", "22", "24", "26"], c: 2, h: "Multiply 6 by 4", exp: "6 × 4 = 24" },
            { q: "What is 36 ÷ 6?", a: ["5", "6", "7", "8"], c: 1, h: "Divide 36 by 6", exp: "36 ÷ 6 = 6" },
            { q: "What is 9 + 6?", a: ["13", "14", "15", "16"], c: 2, h: "Add 9 and 6", exp: "9 + 6 = 15" }
        ],
        Medium: [
            { q: "What is √64?", a: ["6", "7", "8", "9"], c: 2, h: "What number squared equals 64?", exp: "√64 = 8 because 8² = 64" },
            { q: "What is 7²?", a: ["42", "45", "49", "52"], c: 2, h: "Multiply 7 by itself", exp: "7² = 7 × 7 = 49" },
            { q: "What is 25% of 80?", a: ["15", "20", "25", "30"], c: 1, h: "Divide 80 by 4", exp: "25% of 80 = 80 × 0.25 = 20" },
            { q: "Solve: 3x + 6 = 15. What is x?", a: ["2", "3", "4", "5"], c: 1, h: "Subtract 6 from both sides first", exp: "3x = 9, so x = 3" },
            { q: "What is 180° ÷ 3?", a: ["50°", "60°", "70°", "80°"], c: 1, h: "Divide 180 by 3", exp: "180° ÷ 3 = 60°" }
        ],
        Hard: [
            { q: "What is the derivative of x²?", a: ["x", "2x", "x²/2", "2"], c: 1, h: "Power rule: bring down exponent", exp: "d/dx(x²) = 2x" },
            { q: "What is sin²θ + cos²θ?", a: ["0", "1", "2", "θ"], c: 1, h: "This is a fundamental trig identity", exp: "Pythagorean identity: sin²θ + cos²θ = 1" },
            { q: "What is e^(ln 5)?", a: ["1", "5", "e", "ln 5"], c: 1, h: "e and ln are inverse functions", exp: "e^(ln 5) = 5 by definition of logarithm" },
            { q: "What is lim(x→0) sin(x)/x?", a: ["0", "1", "∞", "undefined"], c: 1, h: "Famous limit in calculus", exp: "This standard limit equals 1" },
            { q: "What is ∫x dx?", a: ["x", "x²/2 + C", "2x + C", "ln x + C"], c: 1, h: "Reverse of derivative", exp: "∫x dx = x²/2 + C" }
        ]
    },
    Physics: {
        category: 'science',
        Easy: [
            { q: "What is the speed of light?", a: ["300,000 km/s", "150,000 km/s", "450,000 km/s", "600,000 km/s"], c: 0, h: "About 300 thousand km/s", exp: "Speed of light is approximately 300,000 km/s in vacuum" },
            { q: "At what temperature does water boil?", a: ["90°C", "100°C", "110°C", "120°C"], c: 1, h: "Standard boiling point", exp: "Water boils at 100°C at sea level" },
            { q: "What is Earth's gravitational acceleration?", a: ["8.8 m/s²", "9.8 m/s²", "10.8 m/s²", "11.8 m/s²"], c: 1, h: "Close to 10 m/s²", exp: "Earth's gravity is 9.8 m/s²" },
            { q: "What does sound need to travel?", a: ["Medium", "Vacuum", "Light", "Electricity"], c: 0, h: "Sound needs matter", exp: "Sound requires a medium (solid, liquid, or gas)" },
            { q: "What is the unit of force?", a: ["Joule", "Watt", "Newton", "Pascal"], c: 2, h: "Named after Isaac Newton", exp: "Force is measured in Newtons (N)" }
        ],
        Medium: [
            { q: "Who formulated E=mc²?", a: ["Newton", "Einstein", "Tesla", "Bohr"], c: 1, h: "Theory of relativity", exp: "Albert Einstein's mass-energy equivalence" },
            { q: "What is Ohm's Law?", a: ["V=IR", "F=ma", "E=mc²", "P=IV"], c: 0, h: "Relates voltage, current, resistance", exp: "Voltage = Current × Resistance" },
            { q: "What particles are in an atom's nucleus?", a: ["Protons & neutrons", "Electrons", "Photons", "Quarks"], c: 0, h: "Heavy particles in center", exp: "Nucleus contains protons and neutrons" },
            { q: "What is the formula for kinetic energy?", a: ["mgh", "½mv²", "Fd", "Pt"], c: 1, h: "Involves mass and velocity", exp: "KE = ½ × mass × velocity²" },
            { q: "What type of waves are sound waves?", a: ["Electromagnetic", "Mechanical", "Light", "Radio"], c: 1, h: "Requires medium to travel", exp: "Sound waves are mechanical waves" }
        ],
        Hard: [
            { q: "What does Heisenberg's principle state?", a: ["Uncertainty in position-momentum", "E=mc²", "Wave-particle duality", "Atomic structure"], c: 0, h: "Quantum mechanics fundamental", exp: "Cannot precisely know both position and momentum simultaneously" },
            { q: "What is quantum entanglement?", a: ["Correlated particles", "Particle collision", "Wave interference", "Energy transfer"], c: 0, h: "Spooky action at distance", exp: "Quantum state correlation between particles" },
            { q: "What is a black hole's event horizon?", a: ["Point of no return", "Center of black hole", "Edge of universe", "Wormhole entrance"], c: 0, h: "Boundary around black hole", exp: "Event horizon is the boundary where escape velocity equals speed of light" },
            { q: "What does the Higgs boson give particles?", a: ["Mass", "Charge", "Spin", "Color"], c: 0, h: "God particle", exp: "Higgs field interaction gives particles mass" },
            { q: "What is dark matter?", a: ["Invisible matter with gravity", "Black holes", "Dark energy", "Antimatter"], c: 0, h: "Most of universe's matter", exp: "Dark matter is invisible matter that exerts gravitational force" }
        ]
    },
    Chemistry: {
        category: 'science',
        Easy: [
            { q: "What is water's chemical formula?", a: ["H2O", "CO2", "O2", "H2O2"], c: 0, h: "Two hydrogen, one oxygen", exp: "Water is H2O - 2 hydrogen atoms and 1 oxygen atom" },
            { q: "What is table salt's formula?", a: ["NaCl", "KCl", "CaCl2", "MgCl"], c: 0, h: "Sodium chloride", exp: "Table salt is sodium chloride (NaCl)" },
            { q: "What is oxygen's symbol?", a: ["O", "H", "C", "N"], c: 0, h: "First letter of oxygen", exp: "Oxygen's chemical symbol is O" },
            { q: "What does pH 7 indicate?", a: ["Neutral", "Acidic", "Basic", "Toxic"], c: 0, h: "Neither acid nor base", exp: "pH 7 is neutral (like pure water)" },
            { q: "What is CO2?", a: ["Carbon monoxide", "Carbon dioxide", "Calcium oxide", "Cobalt"], c: 1, h: "Breathing produces this", exp: "CO2 is carbon dioxide - 1 carbon, 2 oxygen" }
        ],
        Medium: [
            { q: "What is Avogadro's number?", a: ["6.02×10²³", "3.14×10²³", "9.8×10²³", "1.6×10²³"], c: 0, h: "Number of particles in a mole", exp: "Avogadro's number is 6.02×10²³ particles per mole" },
            { q: "What is a covalent bond?", a: ["Electron sharing", "Electron transfer", "Proton sharing", "Nuclear fusion"], c: 0, h: "Atoms share electrons", exp: "Covalent bonds involve sharing electron pairs between atoms" },
            { q: "What is oxidation?", a: ["Electron loss", "Electron gain", "Proton loss", "Neutron gain"], c: 0, h: "OIL: Oxidation Is Loss", exp: "Oxidation is the loss of electrons" },
            { q: "What does a catalyst do?", a: ["Speeds reaction", "Slows reaction", "Stops reaction", "Creates energy"], c: 0, h: "Helps reaction go faster", exp: "Catalyst increases reaction rate without being consumed" },
            { q: "What is an isotope?", a: ["Same element, different neutrons", "Different element", "Same mass number", "Charged atom"], c: 0, h: "Same protons, different neutrons", exp: "Isotopes have same atomic number but different mass numbers" }
        ],
        Hard: [
            { q: "What does Gibbs free energy predict?", a: ["Spontaneity", "Temperature", "Pressure", "Volume"], c: 0, h: "Will reaction occur naturally?", exp: "ΔG determines if reaction is spontaneous" },
            { q: "What is Le Chatelier's principle?", a: ["Equilibrium shift", "Reaction rate", "Bond energy", "Atomic structure"], c: 0, h: "System responds to stress", exp: "System shifts to counteract changes in conditions" },
            { q: "What is sp³ hybridization?", a: ["Tetrahedral geometry", "Linear", "Trigonal planar", "Octahedral"], c: 0, h: "4 electron domains", exp: "sp³ creates tetrahedral structure (109.5° angles)" },
            { q: "What is entropy?", a: ["Disorder measure", "Energy", "Temperature", "Pressure"], c: 0, h: "Randomness in system", exp: "Entropy measures disorder/randomness in a system" },
            { q: "What is electronegativity?", a: ["Electron attraction", "Proton count", "Atomic size", "Ion charge"], c: 0, h: "Ability to attract electrons", exp: "Electronegativity is an atom's ability to attract bonding electrons" }
        ]
    },
    Biology: {
        category: 'Humanities',
        Easy: [
            { q: "Where does photosynthesis occur?", a: ["Chloroplasts", "Mitochondria", "Nucleus", "Ribosomes"], c: 0, h: "Green organelles in plants", exp: "Photosynthesis occurs in chloroplasts" },
            { q: "What does DNA stand for?", a: ["Deoxyribonucleic acid", "Diribonucleic acid", "Deoxyribose acid", "Dinitrogenous acid"], c: 0, h: "Genetic material", exp: "DNA = Deoxyribonucleic acid" },
            { q: "How many chromosomes do humans have?", a: ["42", "44", "46", "48"], c: 2, h: "23 pairs", exp: "Humans have 46 chromosomes (23 pairs)" },
            { q: "Which organ pumps blood?", a: ["Heart", "Lungs", "Liver", "Brain"], c: 0, h: "Beats continuously", exp: "The heart pumps blood throughout the body" },
            { q: "What do plant cells have that animal cells don't?", a: ["Cell wall", "Nucleus", "Mitochondria", "Ribosomes"], c: 0, h: "Rigid outer structure", exp: "Plant cells have a rigid cell wall" }
        ],
        Medium: [
            { q: "How many cells form during mitosis?", a: ["1", "2", "3", "4"], c: 1, h: "Cell division for growth", exp: "Mitosis produces 2 identical daughter cells" },
            { q: "What is ATP?", a: ["Adenosine triphosphate", "Amino acid", "Protein", "Carbohydrate"], c: 0, h: "Energy currency of cells", exp: "ATP (Adenosine triphosphate) stores and transfers energy" },
            { q: "What do ribosomes make?", a: ["Proteins", "Lipids", "DNA", "Carbohydrates"], c: 0, h: "Site of protein synthesis", exp: "Ribosomes synthesize proteins" },
            { q: "What element is in hemoglobin?", a: ["Iron", "Calcium", "Sodium", "Potassium"], c: 0, h: "Makes blood red", exp: "Hemoglobin contains iron which binds oxygen" },
            { q: "What is the basic unit of life?", a: ["Cell", "Atom", "Molecule", "Organ"], c: 0, h: "Smallest living unit", exp: "The cell is the basic unit of life" }
        ],
        Hard: [
            { q: "What is CRISPR?", a: ["Gene editing tool", "Protein", "Virus", "Organelle"], c: 0, h: "Revolutionary genetic technology", exp: "CRISPR-Cas9 is a gene editing system" },
            { q: "Where does the Krebs cycle occur?", a: ["Mitochondrial matrix", "Cytoplasm", "Nucleus", "Chloroplast"], c: 0, h: "Inside mitochondria", exp: "Krebs cycle occurs in the mitochondrial matrix" },
            { q: "What is epigenetics?", a: ["Gene expression changes", "DNA mutations", "Evolution", "Cell division"], c: 0, h: "Changes without DNA sequence change", exp: "Epigenetics studies heritable changes in gene expression" },
            { q: "What are telomeres?", a: ["Chromosome protectors", "Enzymes", "Proteins", "Lipids"], c: 0, h: "End caps of chromosomes", exp: "Telomeres protect chromosome ends from degradation" },
            { q: "What is apoptosis?", a: ["Programmed cell death", "Cell growth", "Cell mutation", "Cell division"], c: 0, h: "Controlled cell suicide", exp: "Apoptosis is programmed cell death for development and health" }
        ]
    },
    History: {
        category: 'Humanities',
        Easy: [
            { q: "When was America discovered?", a: ["1492", "1500", "1600", "1700"], c: 0, h: "Christopher Columbus", exp: "Columbus reached the Americas in 1492" },
            { q: "Who was the first US President?", a: ["Jefferson", "Washington", "Lincoln", "Adams"], c: 1, h: "Father of the nation", exp: "George Washington was the first US President" },
            { q: "When did World War II end?", a: ["1943", "1944", "1945", "1946"], c: 2, h: "Mid-1940s", exp: "WWII ended in 1945" },
            { q: "What year did man land on the moon?", a: ["1965", "1967", "1969", "1971"], c: 2, h: "Apollo 11 mission", exp: "Moon landing was in 1969" },
            { q: "When did the Berlin Wall fall?", a: ["1987", "1988", "1989", "1990"], c: 2, h: "End of Cold War symbol", exp: "Berlin Wall fell in November 1989" }
        ],
        Medium: [
            { q: "When was the Magna Carta signed?", a: ["1115", "1215", "1315", "1415"], c: 1, h: "Early 13th century", exp: "Magna Carta was signed in 1215" },
            { q: "Who was Napoleon?", a: ["French Emperor", "English King", "German Kaiser", "Russian Czar"], c: 0, h: "French military leader", exp: "Napoleon Bonaparte was Emperor of France" },
            { q: "When did the Renaissance begin?", a: ["12th century", "14th century", "16th century", "18th century"], c: 1, h: "Cultural rebirth in Italy", exp: "Renaissance began in 14th century Italy" },
            { q: "Who wrote the Communist Manifesto?", a: ["Lenin", "Marx and Engels", "Stalin", "Mao"], c: 1, h: "Two German philosophers", exp: "Karl Marx and Friedrich Engels (1848)" },
            { q: "When did the Roman Empire fall?", a: ["376 AD", "476 AD", "576 AD", "676 AD"], c: 1, h: "5th century AD", exp: "Western Roman Empire fell in 476 AD" }
        ],
        Hard: [
            { q: "What was the Treaty of Westphalia?", a: ["End of Thirty Years War", "End of WWI", "End of WWII", "Start of Renaissance"], c: 0, h: "1648 European peace", exp: "Treaty of Westphalia (1648) ended the Thirty Years War" },
            { q: "Who was Genghis Khan?", a: ["Mongol Emperor", "Chinese Emperor", "Japanese Shogun", "Persian King"], c: 0, h: "Greatest conqueror", exp: "Genghis Khan founded the Mongol Empire" },
            { q: "What was the Silk Road?", a: ["Trade route network", "River", "Wall", "Dynasty"], c: 0, h: "Connected East and West", exp: "Silk Road was ancient trade route connecting Asia and Europe" },
            { q: "When did the Industrial Revolution begin?", a: ["1660s", "1760s", "1860s", "1960s"], c: 1, h: "18th century Britain", exp: "Industrial Revolution began around 1760 in Britain" },
            { q: "What was the Black Death?", a: ["Bubonic plague pandemic", "War", "Famine", "Revolution"], c: 0, h: "14th century pandemic", exp: "Black Death was bubonic plague that killed millions in 1300s" }
        ]
    }
};

// Global State
let currentUser = null;
let currentSubject = null;
let currentDifficulty = null;
let currentQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = [];
let quizStartTime = null;
let timerInterval = null;
let isPaused = false;
let pauseStartTime = null;
let totalPausedTime = 0;
let usedLifelines = { fiftyFifty: false, skip: false, hint: false };

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    setupEventListeners();
});

function initializeApp() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showDashboard();
    } else {
        showScreen('loginScreen');
       
    }
    //  document.getElementById('navMenu').style.display = 'none';
    // document.getElementById('userProfile').style.display = 'none';
}

function setupEventListeners() {
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('registerForm').addEventListener('submit', handleRegister);
}

// Screen Management
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

// Authentication
function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    const users = JSON.parse(localStorage.getItem('quizUsers') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        showAlert('loginAlert', 'Login successful!', 'success');
        setTimeout(() => showDashboard(), 1000);
    } else {
        showAlert('loginAlert', 'Invalid email or password', 'error');
    }
}

function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;
    
    if (password !== confirmPassword) {
        showAlert('registerAlert', 'Passwords do not match', 'error');
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('quizUsers') || '[]');
    
    if (users.some(u => u.email === email)) {
        showAlert('registerAlert', 'Email already registered', 'error');
        return;
    }
    
    const newUser = {
        name,
        email,
        password,
        history: [],
        starredSubjects: [],
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('quizUsers', JSON.stringify(users));
    
    showAlert('registerAlert', 'Registration successful! Please login.', 'success');
    setTimeout(() => showLogin(), 2000);
}

function socialLogin(provider) {
    showAlert('loginAlert', `${provider} login will be implemented soon!`, 'success');
}

function guestLogin() {
    currentUser = {
        name: 'Guest User',
        email: 'guest@quiz.com',
        isGuest: true,
        history: [],
        starredSubjects: []
    };
    showDashboard();
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    
    // Nav menyu düymələrini yenidən sıfırla
    document.getElementById('navMenu').style.display = 'none';
    document.getElementById('userProfile').style.display = 'none';
    
    showLogin();
}

function showLogin() {
    // Nav mənyunu tam gizlət
    document.getElementById('navMenu').style.display = 'none';
    document.getElementById('userProfile').style.display = 'none';
    
    showScreen('loginScreen');
    document.getElementById('loginForm').reset();
    clearAlert('loginAlert');
}

function showRegister() {
    showScreen('registerScreen');
    document.getElementById('registerForm').reset();
    clearAlert('registerAlert');
}

// Dashboard
function showDashboard() {
    // Nav menyu düymələrini göstər və login düyməsini gizlət
    document.getElementById('navMenu').style.display = 'flex';
    document.getElementById('historyBtn').style.display = 'flex';
    document.getElementById('starredBtn').style.display = 'flex';
    document.getElementById('loginBtn').style.display = 'none';
    
    // User profilini göstər
    document.getElementById('userProfile').style.display = 'flex';
    document.getElementById('displayUserName').textContent = currentUser.name;
    
    showScreen('dashboardScreen');
    renderStarredSubjects();
}

// Subject Selection
function selectSubject(subject) {
    currentSubject = subject;
    document.getElementById('selectedSubjectTitle').textContent = subject.toUpperCase();
    showScreen('difficultyScreen');
}

function filterSubjects() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const categoryFilter = document.getElementById('categoryFilter').value;
    const difficultyFilter = document.getElementById('difficultyFilter').value;
    
    const cards = document.querySelectorAll('.subject-card');
    
    cards.forEach(card => {
        const subject = card.getAttribute('data-subject').toLowerCase();
        const category = card.getAttribute('data-category');
        
        const matchesSearch = subject.includes(searchTerm);
        const matchesCategory = categoryFilter === 'all' || category === categoryFilter;
        
        if (matchesSearch && matchesCategory) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function toggleStar(event, subject) {
    event.stopPropagation();
    
    if (!currentUser.starredSubjects) {
        currentUser.starredSubjects = [];
    }
    
    const index = currentUser.starredSubjects.indexOf(subject);
    if (index > -1) {
        currentUser.starredSubjects.splice(index, 1);
    } else {
        currentUser.starredSubjects.push(subject);
    }
    
    if (!currentUser.isGuest) {
        const users = JSON.parse(localStorage.getItem('quizUsers') || '[]');
        const userIndex = users.findIndex(u => u.email === currentUser.email);
        if (userIndex > -1) {
            users[userIndex] = currentUser;
            localStorage.setItem('quizUsers', JSON.stringify(users));
        }
    }
    
    renderStarredSubjects();
}

function renderStarredSubjects() {
    const cards = document.querySelectorAll('.subject-card');
    cards.forEach(card => {
        const subject = card.getAttribute('data-subject');
        const starBtn = card.querySelector('.star-btn');
        
        if (currentUser.starredSubjects && currentUser.starredSubjects.includes(subject)) {
            starBtn.classList.add('starred');
            starBtn.querySelector('i').classList.remove('far');
            starBtn.querySelector('i').classList.add('fas');
        } else {
            starBtn.classList.remove('starred');
            starBtn.querySelector('i').classList.remove('fas');
            starBtn.querySelector('i').classList.add('far');
        }
    });
}

// Quiz Management
function startQuiz(difficulty) {
    currentDifficulty = difficulty;
    currentQuestions = [...quizDatabase[currentSubject][difficulty]];
    currentQuestionIndex = 0;
    userAnswers = new Array(currentQuestions.length).fill(null);
    quizStartTime = Date.now();
    totalPausedTime = 0;
    isPaused = false;
    usedLifelines = { fiftyFifty: false, skip: false, hint: false };
    
    showScreen('quizScreen');
    updateQuizHeader();
    displayQuestion();
    startTimer();
}

function updateQuizHeader() {
    document.getElementById('quizSubjectTag').textContent = currentSubject;
    document.getElementById('quizDifficultyTag').textContent = currentDifficulty;
    document.getElementById('totalQuestions').textContent = currentQuestions.length;
}

function displayQuestion() {
    const question = currentQuestions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / currentQuestions.length) * 100;
    
    document.getElementById('progressFill').style.width = progress + '%';
    document.getElementById('currentQuestionNum').textContent = currentQuestionIndex + 1;
    document.getElementById('questionText').textContent = question.q;
    document.getElementById('hintBox').classList.add('hidden');
    
    const answersContainer = document.getElementById('answersContainer');
    answersContainer.innerHTML = '';
    
    question.a.forEach((answer, index) => {
        const answerDiv = document.createElement('div');
        answerDiv.className = 'answer-option';
        answerDiv.textContent = answer;
        answerDiv.onclick = () => selectAnswer(index);
        
        if (userAnswers[currentQuestionIndex] === index) {
            answerDiv.classList.add('selected');
        }
        
        answersContainer.appendChild(answerDiv);
    });
    
    updateNavButtons();
    updateLifelineButtons();
}

function selectAnswer(answerIndex) {
    userAnswers[currentQuestionIndex] = answerIndex;
    
    const answerOptions = document.querySelectorAll('.answer-option');
    answerOptions.forEach((option, index) => {
        if (index === answerIndex) {
            option.classList.add('selected');
        } else {
            option.classList.remove('selected');
        }
    });
    
    document.getElementById('nextBtn').disabled = false;
}

function nextQuestion() {
    if (currentQuestionIndex < currentQuestions.length - 1) {
        currentQuestionIndex++;
        displayQuestion();
    } else {
        showScreen('reviewScreen');
        renderReview();
    }
}

function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        displayQuestion();
    }
}

function updateNavButtons() {
    document.getElementById('prevBtn').disabled = currentQuestionIndex === 0;
    
    if (currentQuestionIndex === currentQuestions.length - 1) {
        document.getElementById('nextBtn').innerHTML = 'REVIEW <i class="fas fa-check"></i>';
    } else {
        document.getElementById('nextBtn').innerHTML = 'NEXT <i class="fas fa-arrow-right"></i>';
    }
}

// Timer
function startTimer() {
    timerInterval = setInterval(() => {
        if (!isPaused) {
            const elapsed = Math.floor((Date.now() - quizStartTime - totalPausedTime) / 1000);
            const minutes = Math.floor(elapsed / 60);
            const seconds = elapsed % 60;
            document.getElementById('timeRemaining').textContent = 
                `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        }
    }, 1000);
}

function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

// Pause/Resume
function pauseQuiz() {
    isPaused = true;
    pauseStartTime = Date.now();
    
    const elapsed = Math.floor((Date.now() - quizStartTime - totalPausedTime) / 1000);
    const minutes = Math.floor(elapsed / 60);
    const seconds = elapsed % 60;
    document.getElementById('pauseTimeElapsed').textContent = 
        `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    
    const answered = userAnswers.filter(a => a !== null).length;
    document.getElementById('pauseAnswered').textContent = `${answered}/${currentQuestions.length}`;
    
    document.getElementById('pauseModal').classList.add('active');
}

function resumeQuiz() {
    if (pauseStartTime) {
        totalPausedTime += Date.now() - pauseStartTime;
        pauseStartTime = null;
    }
    isPaused = false;
    document.getElementById('pauseModal').classList.remove('active');
}

function exitQuiz() {
    if (confirm('Are you sure you want to exit? Your progress will be lost.')) {
        stopTimer();
        showDashboard();
    }
}

// Lifelines
function useFiftyFifty() {
    if (usedLifelines.fiftyFifty) return;
    
    usedLifelines.fiftyFifty = true;
    document.getElementById('fiftyFiftyBtn').disabled = true;
    
    const question = currentQuestions[currentQuestionIndex];
    const correctIndex = question.c;
    const answerOptions = document.querySelectorAll('.answer-option');
    
    let removed = 0;
    answerOptions.forEach((option, index) => {
        if (index !== correctIndex && removed < 2) {
            option.style.opacity = '0.3';
            option.style.pointerEvents = 'none';
            removed++;
        }
    });
}

function skipQuestion() {
    if (usedLifelines.skip) return;
    
    usedLifelines.skip = true;
    document.getElementById('skipBtn').disabled = true;
    
    if (currentQuestionIndex < currentQuestions.length - 1) {
        nextQuestion();
    }
}

function showHint() {
    if (usedLifelines.hint) return;
    
    usedLifelines.hint = true;
    document.getElementById('hintBtn').disabled = true;
    
    const question = currentQuestions[currentQuestionIndex];
    const hintBox = document.getElementById('hintBox');
    hintBox.textContent = `💡 Hint: ${question.h}`;
    hintBox.classList.remove('hidden');
}

function updateLifelineButtons() {
    document.getElementById('fiftyFiftyBtn').disabled = usedLifelines.fiftyFifty;
    document.getElementById('skipBtn').disabled = usedLifelines.skip;
    document.getElementById('hintBtn').disabled = usedLifelines.hint;
}

// Review Screen
function renderReview() {
    const reviewGrid = document.getElementById('reviewGrid');
    reviewGrid.innerHTML = '';
    
    currentQuestions.forEach((question, index) => {
        const reviewItem = document.createElement('div');
        reviewItem.className = 'review-item';
        
        if (userAnswers[index] !== null) {
            reviewItem.classList.add('answered');
        } else {
            reviewItem.classList.add('unanswered');
        }
        
        reviewItem.innerHTML = `
            <div class="review-question">
                <span class="question-num">Q${index + 1}</span>
                <p>${question.q}</p>
            </div>
            <div class="review-answer">
                ${userAnswers[index] !== null 
                    ? `<span class="answer-text">Your answer: ${question.a[userAnswers[index]]}</span>`
                    : `<span class="no-answer">No answer selected</span>`
                }
            </div>
            <button class="edit-btn" onclick="editAnswer(${index})">
                <i class="fas fa-edit"></i> EDIT
            </button>
        `;
        
        reviewGrid.appendChild(reviewItem);
    });
}

function editAnswer(questionIndex) {
    currentQuestionIndex = questionIndex;
    showScreen('quizScreen');
    displayQuestion();
}

function backToQuiz() {
    showScreen('quizScreen');
    displayQuestion();
}

function submitQuiz() {
    stopTimer();
    calculateResults();
    saveQuizHistory();
    showScreen('resultsScreen');
}

// Results
function calculateResults() {
    let correct = 0;
    let wrong = 0;
    
    currentQuestions.forEach((question, index) => {
        if (userAnswers[index] === question.c) {
            correct++;
        } else if (userAnswers[index] !== null) {
            wrong++;
        }
    });
    
    const totalTime = Math.floor((Date.now() - quizStartTime - totalPausedTime) / 1000);
    const minutes = Math.floor(totalTime / 60);
    const seconds = totalTime % 60;
    const timeString = `${minutes}:${String(seconds).padStart(2, '0')}`;
    
    const percentage = Math.round((correct / currentQuestions.length) * 100);
    
    document.getElementById('scoreNumber').textContent = correct;
    document.getElementById('correctAnswers').textContent = correct;
    document.getElementById('wrongAnswers').textContent = wrong;
    document.getElementById('timeTaken').textContent = timeString;
    document.getElementById('percentage').textContent = `${percentage}%`;
    
    // Animate score circle
    const circumference = 2 * Math.PI * 90;
    const offset = circumference - (percentage / 100) * circumference;
    document.getElementById('scoreCircle').style.strokeDasharray = circumference;
    document.getElementById('scoreCircle').style.strokeDashoffset = offset;
    
    // Performance message
    let message = '';
    if (percentage >= 90) {
        message = 'Outstanding! You are a master of this subject!';
    } else if (percentage >= 70) {
        message = 'Great job! You have a solid understanding!';
    } else if (percentage >= 50) {
        message = 'Good effort! Keep practicing to improve!';
    } else {
        message = 'Don\'t give up! Review the material and try again!';
    }
    document.getElementById('performanceMessage').textContent = message;
}

function saveQuizHistory() {
    if (currentUser.isGuest) return;
    
    const historyItem = {
        subject: currentSubject,
        difficulty: currentDifficulty,
        score: userAnswers.filter((a, i) => a === currentQuestions[i].c).length,
        total: currentQuestions.length,
        date: new Date().toISOString(),
        time: document.getElementById('timeTaken').textContent
    };
    
    currentUser.history.push(historyItem);
    
    const users = JSON.parse(localStorage.getItem('quizUsers') || '[]');
    const userIndex = users.findIndex(u => u.email === currentUser.email);
    if (userIndex > -1) {
        users[userIndex] = currentUser;
        localStorage.setItem('quizUsers', JSON.stringify(users));
    }
}

function viewDetailedAnswers() {
    showScreen('answersScreen');
    renderDetailedAnswers();
}

function renderDetailedAnswers() {
    const answersList = document.getElementById('answersList');
    answersList.innerHTML = '';
    
    currentQuestions.forEach((question, index) => {
        const isCorrect = userAnswers[index] === question.c;
        
        const answerItem = document.createElement('div');
        answerItem.className = `answer-detail ${isCorrect ? 'correct' : 'wrong'}`;
        
        answerItem.innerHTML = `
            <div class="answer-header">
                <span class="question-number">QUESTION ${index + 1}</span>
                <span class="answer-status ${isCorrect ? 'correct' : 'wrong'}">
                    <i class="fas fa-${isCorrect ? 'check' : 'times'}-circle"></i>
                    ${isCorrect ? 'CORRECT' : 'INCORRECT'}
                </span>
            </div>
            <div class="answer-question">${question.q}</div>
            <div class="answer-options">
                <div class="user-answer">
                    <strong>Your Answer:</strong>
                    ${userAnswers[index] !== null ? question.a[userAnswers[index]] : 'No answer'}
                </div>
                <div class="correct-answer">
                    <strong>Correct Answer:</strong>
                    ${question.a[question.c]}
                </div>
            </div>
            <div class="answer-explanation">
                <i class="fas fa-lightbulb"></i>
                <strong>Explanation:</strong> ${question.exp}
            </div>
        `;
        
        answersList.appendChild(answerItem);
    });
}

function backToResults() {
    showScreen('resultsScreen');
}

function backToDashboard() {
    showScreen('dashboardScreen');
}

function retryQuiz() {
    startQuiz(currentDifficulty);
}

// Share Results
function shareResults() {
    const score = document.getElementById('scoreNumber').textContent;
    const total = currentQuestions.length;
    const percentage = document.getElementById('percentage').textContent;
    
    const shareText = `I scored ${score}/${total} (${percentage}) on ${currentSubject} - ${currentDifficulty} level quiz! 🎓✨`;
    
    document.getElementById('sharePreview').textContent = shareText;
    document.getElementById('shareModal').classList.add('active');
}

function shareViaEmail() {
    const shareText = document.getElementById('sharePreview').textContent;
    const subject = 'My Quiz Results';
    const body = encodeURIComponent(shareText + '\n\nTake the quiz at QuizMaster!');
    
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
}

function copyShareLink() {
    const shareText = document.getElementById('sharePreview').textContent;
    navigator.clipboard.writeText(shareText).then(() => {
        alert('Results copied to clipboard!');
        closeShareModal();
    });
}

function closeShareModal() {
    document.getElementById('shareModal').classList.remove('active');
}

// History
function showHistory() {
    if (!currentUser) {
        alert('Please login first!');
        showLogin();
        return;
    }
    showScreen('historyScreen');
    renderHistory('all');
}
function filterHistory(subject) {
    document.querySelectorAll('.filter-tab').forEach(tab => {
        if (tab.getAttribute('data-filter') === subject) {
            tab.classList.add('active');
        } else {
            tab.classList.remove('active');
        }
    });
    
    renderHistory(subject);
}

function renderHistory(filterSubject) {
    const historyList = document.getElementById('historyList');
    historyList.innerHTML = '';
    
    if (!currentUser.history || currentUser.history.length === 0) {
        historyList.innerHTML = '<p class="no-history">No quiz history yet. Start taking quizzes!</p>';
        return;
    }
    
    const filteredHistory = filterSubject === 'all' 
        ? currentUser.history 
        : currentUser.history.filter(h => h.subject === filterSubject);
    
    filteredHistory.reverse().forEach(item => {
        const percentage = Math.round((item.score / item.total) * 100);
        const date = new Date(item.date).toLocaleDateString();
        
        const historyItem = document.createElement('div');
        historyItem.className = 'history-item';
        
        historyItem.innerHTML = `
            <div class="history-icon ${item.subject.toLowerCase()}">
                <i class="fas fa-${getSubjectIcon(item.subject)}"></i>
            </div>
            <div class="history-details">
                <h3>${item.subject}</h3>
                <p>${item.difficulty} Level</p>
                <span class="history-date">${date}</span>
            </div>
            <div class="history-score">
                <div class="score-badge ${getScoreClass(percentage)}">
                    ${item.score}/${item.total}
                </div>
                <div class="history-percentage">${percentage}%</div>
                <div class="history-time"><i class="fas fa-clock"></i> ${item.time}</div>
            </div>
        `;
        
        historyList.appendChild(historyItem);
    });
}

function getSubjectIcon(subject) {
    const icons = {
        Mathematics: 'calculator',
        Physics: 'atom',
        Chemistry: 'flask',
        Biology: 'dna',
        History: 'landmark'
    };
    return icons[subject] || 'book';
}

function getScoreClass(percentage) {
    if (percentage >= 80) return 'excellent';
    if (percentage >= 60) return 'good';
    return 'needs-improvement';
}

// Starred Subjects
function showStarred() {
    if (!currentUser) {
        alert('Please login first!');
        showLogin();
        return;
    }
    showScreen('starredScreen');
    renderStarredGrid();
}


function renderStarredGrid() {
    const starredGrid = document.getElementById('starredGrid');
    starredGrid.innerHTML = '';
    
    if (!currentUser.starredSubjects || currentUser.starredSubjects.length === 0) {
        starredGrid.innerHTML = '<p class="no-starred">No starred subjects yet. Star your favorites!</p>';
        return;
    }
    
    currentUser.starredSubjects.forEach(subject => {
        const subjectCard = createSubjectCard(subject);
        starredGrid.appendChild(subjectCard);
    });
}

function createSubjectCard(subject) {
    const card = document.createElement('div');
    card.className = 'subject-card';
    card.setAttribute('data-subject', subject);
    card.onclick = () => selectSubject(subject);
    
    const icons = {
        Mathematics: 'calculator',
        Physics: 'atom',
        Chemistry: 'flask',
        Biology: 'dna',
        History: 'landmark'
    };
    
    card.innerHTML = `
        <div class="card-header">
            <div class="subject-icon ${subject.toLowerCase()}">
                <i class="fas fa-${icons[subject]}"></i>
            </div>
            <button class="star-btn starred" onclick="toggleStar(event, '${subject}')">
                <i class="fas fa-star"></i>
            </button>
        </div>
        <h3>${subject.toUpperCase()}</h3>
        <p>Test your knowledge in ${subject}</p>
        <div class="card-stats">
            <span><i class="fas fa-question-circle"></i> 5 Questions</span>
            <span><i class="fas fa-layer-group"></i> 3 Levels</span>
        </div>
    `;
    
    return card;
}

// Utility Functions
function showAlert(elementId, message, type) {
    const alert = document.getElementById(elementId);
    alert.textContent = message;
    alert.classList.remove('hidden', 'error', 'success');
    alert.classList.add(type);
}

function clearAlert(elementId) {
    const alert = document.getElementById(elementId);
    alert.classList.add('hidden');
}

// Modal Management
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('active');
    }
});
    