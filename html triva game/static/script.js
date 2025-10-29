console.log("Script loaded");
async function loadQuestion() {
    try {
        const res = await fetch("http://127.0.0.1:5000/get_question");
        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);

        const data = await res.json();

        const questionEl = document.getElementById("question");
        const optionsEl = document.getElementById("options");

        questionEl.textContent = data.question;
        optionsEl.innerHTML = "";

        data.options.forEach(opt => {
            const btn = document.createElement("button");
            btn.textContent = opt;
            btn.classList.add("option-btn");
            btn.addEventListener("click", () => checkAnswer(opt, data.answer));
            optionsEl.appendChild(btn);
        });

        console.log("Loaded question:", data.question);
    } catch (err) {
        console.error("Error loading question:", err);
        document.getElementById("question").textContent = "⚠️ Failed to load question.";
    }
}

function checkAnswer(selected, correct) {
    console.log("Clicked:", selected, "Correct:", correct);
    if (selected === correct) {
        alert("✅ Correct!");
    } else {
        alert(`❌ Wrong! The correct answer was ${correct}.`);
    }
}

window.onload = loadQuestion;