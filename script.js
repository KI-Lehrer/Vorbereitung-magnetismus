// ==========================================================================
// Global State & Configurations
// ==========================================================================
let userName = "";
let userAvatar = "🧲";
let quizLength = 15;
let shuffledQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let wrongCategories = new Set();

// Category Definitions & German labels
const CATEGORIES = {
  metal: { label: "Was ist magnetisch? 🔍", class: "cat-metal" },
  pole: { label: "Pole & Polgesetz 🔴🟢", class: "cat-pole" },
  inside: { label: "Elementarmagnete 🧩", class: "cat-inside" },
  field: { label: "Magnetfeld 🌊", class: "cat-field" },
  earth: { label: "Erde & Kompass 🌍", class: "cat-earth" }
};

// Rank Definitions based on score percentage
const RANKS = [
  { min: 1.0, title: "Magnetismus-Legende 👑", desc: "Absolut fehlerfrei! Du hast das Thema perfekt gemeistert und bist bereit, anderen Kindern Magnetismus zu erklären." },
  { min: 0.8, title: "Magnet-Meister/in 🥇", desc: "Grossartige Leistung! Du verstehst fast alles über Magnete, Pole und das Erdmagnetfeld. Der Test kann kommen!" },
  { min: 0.5, title: "Magnet-Forscher/in 🔍", desc: "Gute Arbeit! Du hast schon eine Menge gelernt. Schau dir die Tipps unten an, um noch letzte Lücken zu schliessen." },
  { min: 0.0, title: "Magnet-Lehrling 🔨", desc: "Du bist auf dem Weg! Magnetismus hat viele Geheimnisse. Lies dir das Dossier noch einmal durch und versuche es erneut!" }
];

// Study advice tips mapped by category code
const CATEGORY_TIPS = {
  metal: {
    title: "Was ist magnetisch?",
    emoji: "🔍",
    text: "Denke an die <strong>«magischen Drei»</strong>: Nur <strong>Eisen, Nickel und Cobalt</strong> sind magnetisch. Stoffe wie Holz, Plastik, Gold, Silber, Kupfer und Aluminium werden nicht angezogen! Die Kraft wirkt auch durch Papier oder Holz hindurch."
  },
  pole: {
    title: "Pole & Polgesetz",
    emoji: "🔴🟢",
    text: "Das Polgesetz lautet: <strong>Ungleiche Pole (Nord + Süd) ziehen sich an</strong>, gleiche Pole stossen sich ab. Die Pole sind unteilbar – zerbrichst du einen Magneten, entstehen zwei neue Magnete mit je zwei Polen."
  },
  inside: {
    title: "Modell der Elementarmagnete",
    emoji: "🧩",
    text: "Im unmagnetischen Zustand herrscht im Eisen <strong>Chaos</strong> (Elementarmagnete zeigen kreuz und quer). Durch Streichen entsteht <strong>Ordnung</strong> (magnetisiert). Erhitzen oder Erschüttern zerstört die Ordnung wieder (entmagnetisiert)."
  },
  field: {
    title: "Das Magnetfeld",
    emoji: "🌊",
    text: "Das Magnetfeld ist der unsichtbare Kraftraum. Die Feldlinien verlaufen ausserhalb des Magneten im Bogen vom <strong>Nordpol zum Südpol</strong>, kreuzen sich nie, und sind an den Polen am dichtesten (stärkste Kraft)."
  },
  earth: {
    title: "Erde & Kompass",
    emoji: "🌍",
    text: "Achtung, <strong>verkehrte Welt</strong>! Am geografischen Nordpol (Arktis) liegt der magnetische <strong>Südpol</strong> der Erde. Deshalb zieht er den Nordpol der Kompassnadel an. Die Pole wandern und liegen nicht exakt am geografischen Pol (Missweisung)."
  }
};

// ==========================================================================
// Initialization & Background Effects
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  generateFieldLines();
  setupAvatarSelectors();
  setupModeButtons();
});

/**
 * Generates decorative SVG magnetic field lines for the background.
 */
function generateFieldLines() {
  const container = document.getElementById("bgFieldLines");
  if (!container) return;

  const width = window.innerWidth;
  const height = window.innerHeight;

  let svgHtml = `
    <svg viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="var(--color-nordpol)" stop-opacity="0.25" />
          <stop offset="50%" stop-color="var(--color-primary)" stop-opacity="0.1" />
          <stop offset="100%" stop-color="var(--color-suedpol)" stop-opacity="0.25" />
        </linearGradient>
      </defs>
  `;

  // Draw simulated dipole magnetic field lines
  const centerX = width / 2;
  const centerY = height / 2;

  // Let's draw arcs around the center to simulate magnetic loops
  for (let i = 1; i <= 6; i++) {
    const rx = i * 110;
    const ry = i * 75;
    
    // Left side loop
    svgHtml += `<path class="field-line" d="M ${centerX - 80} ${centerY} C ${centerX - 80 - rx} ${centerY - ry}, ${centerX - 80 - rx} ${centerY + ry}, ${centerX - 80} ${centerY}" />`;
    // Right side loop
    svgHtml += `<path class="field-line" d="M ${centerX + 80} ${centerY} C ${centerX + 80 + rx} ${centerY - ry}, ${centerX + 80 + rx} ${centerY + ry}, ${centerX + 80} ${centerY}" />`;
    
    // Big outer arcs connecting north to south
    svgHtml += `<path class="field-line" d="M ${centerX - 60} ${centerY} C ${centerX} ${centerY - ry * 1.5}, ${centerX} ${centerY - ry * 1.5}, ${centerX + 60} ${centerY}" />`;
    svgHtml += `<path class="field-line" d="M ${centerX - 60} ${centerY} C ${centerX} ${centerY + ry * 1.5}, ${centerX} ${centerY + ry * 1.5}, ${centerX + 60} ${centerY}" />`;
  }

  svgHtml += `</svg>`;
  container.innerHTML = svgHtml;
}

// Regenerate lines on window resize
window.addEventListener("resize", () => {
  generateFieldLines();
});

/**
 * Attaches event listeners to Avatar choice buttons.
 */
function setupAvatarSelectors() {
  const options = document.querySelectorAll(".avatar-option");
  options.forEach(option => {
    option.addEventListener("click", () => {
      options.forEach(opt => opt.classList.remove("selected"));
      option.classList.add("selected");
      userAvatar = option.getAttribute("data-avatar");
    });
  });
}

/**
 * Attaches event listeners to game length/mode selector buttons.
 */
function setupModeButtons() {
  const buttons = document.querySelectorAll(".mode-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      quizLength = parseInt(btn.getAttribute("data-length"), 10);
    });
  });
}

// ==========================================================================
// Quiz Gameplay Functions
// ==========================================================================

/**
 * Shuffles arrays using Fisher-Yates algorithm.
 */
function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Starts the quiz gameplay loop.
 */
function startQuiz() {
  const nameInput = document.getElementById("username");
  userName = nameInput.value.trim() || "Forscher";
  
  // Prepare questions: Shuffle and slice to selected length
  shuffledQuestions = shuffleArray(QUESTIONS).slice(0, quizLength);
  
  // Reset quiz state
  currentQuestionIndex = 0;
  score = 0;
  wrongCategories.clear();
  
  // Transition screens
  document.getElementById("start-screen").classList.remove("active");
  document.getElementById("quiz-screen").classList.add("active");
  
  // Reset progress target clip animation
  const targetClip = document.getElementById("progress-target");
  if (targetClip) targetClip.classList.remove("attracted");

  loadQuestion();
}

/**
 * Renders the current question and answers.
 */
function loadQuestion() {
  const question = shuffledQuestions[currentQuestionIndex];
  
  // Update progress bar
  const progressPercent = (currentQuestionIndex / quizLength) * 100;
  document.getElementById("progress-bar-fill").style.width = `${progressPercent}%`;
  document.getElementById("progress-magnet").style.left = `${progressPercent}%`;
  
  // Reset magnet rotation logic: let it look normal
  document.getElementById("progress-magnet").style.transform = `translateX(-50%) rotate(${(45 + (progressPercent * 0.9))}deg)`;

  // Update question counts
  document.getElementById("question-counter").innerText = `Frage ${currentQuestionIndex + 1} von ${quizLength}`;
  
  // Configure Category Badge
  const badge = document.getElementById("category-badge");
  const catInfo = CATEGORIES[question.category] || { label: "Magnetismus", class: "cat-metal" };
  badge.innerText = catInfo.label;
  
  // Clear classes and apply proper category class
  badge.className = "badge";
  badge.classList.add(catInfo.class);
  
  // Question text
  document.getElementById("question-text").innerText = question.question;
  
  // Options container mapping
  const container = document.getElementById("options-container");
  container.innerHTML = "";
  
  question.options.forEach((optionText, index) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.innerText = optionText;
    btn.onclick = () => selectOption(index);
    container.appendChild(btn);
  });
  
  // Hide feedback area
  document.getElementById("feedback-area").classList.add("hidden");
}

/**
 * Handles the selection of an option.
 */
function selectOption(selectedIdx) {
  const question = shuffledQuestions[currentQuestionIndex];
  const buttons = document.querySelectorAll(".option-btn");
  const feedbackArea = document.getElementById("feedback-area");
  
  // Disable all options to prevent double-answering
  buttons.forEach(btn => btn.disabled = true);
  
  const isCorrect = (selectedIdx === question.correct);
  
  if (isCorrect) {
    score++;
    buttons[selectedIdx].classList.add("correct-choice", "pop");
    
    // Configure positive feedback
    feedbackArea.className = "feedback-card correct-feedback";
    document.getElementById("feedback-icon").innerText = "🎉";
    document.getElementById("feedback-title").innerText = "Richtig! Gut gemacht!";
  } else {
    buttons[selectedIdx].classList.add("wrong-choice", "shake");
    buttons[question.correct].classList.add("correct-sibling");
    
    // Fade out other wrong choices
    buttons.forEach((btn, idx) => {
      if (idx !== selectedIdx && idx !== question.correct) {
        btn.classList.add("faded");
      }
    });
    
    // Log wrong category to customize advice
    wrongCategories.add(question.category);
    
    // Configure hints/correct feedback
    feedbackArea.className = "feedback-card wrong-feedback";
    document.getElementById("feedback-icon").innerText = "💡";
    document.getElementById("feedback-title").innerText = "Knapp daneben!";
  }
  
  // Set response text (explanation tip)
  document.getElementById("feedback-text").innerHTML = question.tip;
  feedbackArea.classList.remove("hidden");
  
  // Auto scroll down to feedback card if on mobile
  feedbackArea.scrollIntoView({ behavior: "smooth", block: "nearest" });

  // On the final question, trigger the clip attraction animation
  if (currentQuestionIndex === quizLength - 1) {
    document.getElementById("progress-bar-fill").style.width = "100%";
    document.getElementById("progress-magnet").style.left = "100%";
    
    setTimeout(() => {
      document.getElementById("progress-target").classList.add("attracted");
    }, 400);
  }
}

/**
 * Navigates to the next question or finishes the quiz.
 */
function nextQuestion() {
  currentQuestionIndex++;
  
  if (currentQuestionIndex < quizLength) {
    loadQuestion();
  } else {
    showResults();
  }
}

// ==========================================================================
// Results & Recommendations Logic
// ==========================================================================

/**
 * Builds and presents the final statistics and tips card.
 */
function showResults() {
  document.getElementById("quiz-screen").classList.remove("active");
  document.getElementById("result-screen").classList.add("active");
  
  // Profile settings
  document.getElementById("result-avatar").innerText = userAvatar;
  document.getElementById("result-user-greeting").innerText = `Super gemacht, ${userName}!`;
  
  // Core Statistics calculations
  const percent = Math.round((score / quizLength) * 100);
  document.getElementById("stat-score").innerText = `${score} / ${quizLength}`;
  document.getElementById("stat-percent").innerText = `${percent}%`;
  
  // Determine rank card values
  let currentRank = RANKS[RANKS.length - 1];
  for (const rank of RANKS) {
    if ((score / quizLength) >= rank.min) {
      currentRank = rank;
      break;
    }
  }
  
  document.getElementById("stat-rank-title").innerText = currentRank.title.split(" ")[0]; // remove emoji from stat block
  
  // Recommendation Box composition
  const recContent = document.getElementById("recommendation-content");
  
  let recHtml = `<p class="section-desc" style="text-align: left; margin-bottom: 15px;"><strong>Dein Rang: ${currentRank.title}</strong><br>${currentRank.desc}</p>`;
  
  if (wrongCategories.size === 0) {
    // Perfect score!
    recHtml += `
      <div class="recommendation-list">
        <div class="rec-item">
          <span class="rec-icon">🥳</span>
          <div class="rec-text">Du bist bestens vorbereitet! Du hast im gesamten Quiz keinen einzigen Fehler gemacht. Weiter so!</div>
        </div>
      </div>
    `;
  } else {
    // Provide custom recommendations based on what categories they got wrong
    recHtml += `<p style="font-size: 0.95rem; margin-bottom: 12px; font-weight: 500; color: var(--color-text-dark);">Hier sind deine persönlichen Lerntipps zum Dossier. Schau dir diese Bereiche noch einmal an:</p>`;
    recHtml += `<div class="recommendation-list">`;
    
    wrongCategories.forEach(catKey => {
      const tipData = CATEGORY_TIPS[catKey];
      if (tipData) {
        recHtml += `
          <div class="rec-item">
            <span class="rec-icon">${tipData.emoji}</span>
            <div class="rec-text">
              <strong>${tipData.title}:</strong> ${tipData.text}
            </div>
          </div>
        `;
      }
    });
    
    recHtml += `</div>`;
  }
  
  recContent.innerHTML = recHtml;
}

/**
 * Resets states and returns to the welcome screen.
 */
function restartQuiz() {
  document.getElementById("result-screen").classList.remove("active");
  document.getElementById("start-screen").classList.add("active");
}
