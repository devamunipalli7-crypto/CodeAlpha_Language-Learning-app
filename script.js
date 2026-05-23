// Sample vocabulary data (Spanish by default)
const vocabularyData = {
  es: [
    { word: "hola", translation: "hello", pronunciation: "oh‑lah" },
    { word: "gracias", translation: "thank you", pronunciation: "grah‑thee‑ahs" },
    { word: "adiós", translation: "goodbye", pronunciation: "ah‑dee‑ohs" },
    { word: "por favor", translation: "please", pronunciation: "pore fah‑vor" },
  ],
  fr: [
    { word: "bonjour", translation: "hello", pronunciation: "bohn‑zhoor" },
    { word: "merci", translation: "thank you", pronunciation: "mehr‑see" },
    { word: "au revoir", translation: "goodbye", pronunciation: "oh ruh‑vwar" },
    { word: "s’il vous plaît", translation: "please", pronunciation: "see voo play" },
  ],
  de: [
    { word: "Hallo", translation: "hello", pronunciation: "HAH‑loh" },
    { word: "danke", translation: "thank you", pronunciation: "DAHN‑keh" },
    { word: "Tschüss", translation: "goodbye", pronunciation: "chooss" },
    { word: "bitte", translation: "please", pronunciation: "BIT‑theh" },
  ],
};

// Quiz data (simple matching)
const quizData = {
  es: [
    {
      question: "What is the Spanish word for 'hello'?",
      options: ["adiós", "hola", "gracias", "por favor"],
      answer: "hola",
    },
    {
      question: "How do you say 'thank you' in Spanish?",
      options: ["gracias", "adiós", "por favor", "hola"],
      answer: "gracias",
    },
  ],
  fr: [
    {
      question: "What is the French word for 'hello'?",
      options: ["bonjour", "merci", "au revoir", "s’il vous plaît"],
      answer: "bonjour",
    },
  ],
  de: [
    {
      question: "How do you say 'hello' in German?",
      options: ["Hallo", "danke", "Tschüss", "bitte"],
      answer: "Hallo",
    },
  ],
};

// State
let currentLang = "es";
let currentCardIndex = 0;
let currentQuizIndex = 0;

// Helpers
function setText(id, text) {
  document.getElementById(id).textContent = text;
}

function speakText(text) {
  if ("speechSynthesis" in window) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang =
      currentLang === "es"
        ? "es-ES"
        : currentLang === "fr"
        ? "fr-FR"
        : "de-DE";
    speechSynthesis.speak(utterance);
  } else {
    alert("Speech synthesis not supported in your browser.");
  }
}

// Initialize app
document.addEventListener("DOMContentLoaded", () => {
  // Tabs
  const tabs = document.querySelectorAll(".tab-button");
  tabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabs.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const tabId = btn.dataset.tab;
      document.querySelectorAll(".tab-content").forEach((el) => {
        el.classList.remove("active");
      });
      document.getElementById(tabId).classList.add("active");
    });
  });

  // Language selector
  const langSelect = document.getElementById("languageSelect");
  langSelect.addEventListener("change", () => {
    currentLang = langSelect.value;
    currentCardIndex = 0;
    currentQuizIndex = 0;
    updateFlashcard();
    loadQuiz();
  });

  // Flashcard controls
  const speakBtn = document.getElementById("speakBtn");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  updateFlashcard();

  speakBtn.addEventListener("click", () => {
    const word = vocabularyData[currentLang][currentCardIndex].word;
    speakText(word);
  });

  prevBtn.addEventListener("click", () => {
    if (currentCardIndex > 0) currentCardIndex--;
    else currentCardIndex = vocabularyData[currentLang].length - 1;
    updateFlashcard();
  });

  nextBtn.addEventListener("click", () => {
    if (currentCardIndex < vocabularyData[currentLang].length - 1) currentCardIndex++;
    else currentCardIndex = 0;
    updateFlashcard();
  });

  // Quiz
  const quizQuestion = document.getElementById("quizQuestion");
  const quizOptions = document.getElementById("quizOptions");
  const quizResult = document.getElementById("quizResult");
  const nextQuizBtn = document.getElementById("nextQuizBtn");

  function updateQuiz() {
    const data = quizData[currentLang];
    if (!data || !data.length) {
      quizQuestion.textContent = "No quiz available for this language.";
      quizOptions.innerHTML = "";
      quizResult.textContent = "";
      return;
    }
    const q = data[currentQuizIndex];
    quizQuestion.textContent = q.question;
    quizOptions.innerHTML = "";

    q.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.textContent = opt;
      btn.addEventListener("click", () => {
        const correct = opt === q.answer;
        quizResult.textContent = correct
          ? "Correct! 🎉"
          : `Wrong! Correct answer: ${q.answer}.`;
        btn.style.backgroundColor = correct ? "#4CAF50" : "#f44336";
        btn.style.color = "white";
      });
      quizOptions.appendChild(btn);
    });

    quizResult.textContent = "";
  }

  function loadQuiz() {
    currentQuizIndex = 0;
    updateQuiz();
  }

  nextQuizBtn.addEventListener("click", () => {
    const data = quizData[currentLang];
    if (!data) return;
    currentQuizIndex = (currentQuizIndex + 1) % data.length;
    updateQuiz();
  });

  // Initial quiz load
  loadQuiz();
});

// Update flashcard word + translation
function updateFlashcard() {
  const data = vocabularyData[currentLang];
  if (!data || !data.length) return;
  const card = data[currentCardIndex];
  setText("word", card.word);
  setText("translation", card.translation);
  document.getElementById("speakBtn").textContent =
    "🔊 Pronounce: " + card.pronunciation;
}