document.addEventListener("DOMContentLoaded", function () {

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    let streak = parseInt(localStorage.getItem("streak")) || 0;

    const streakEl = document.getElementById("streak");
    const taskList = document.getElementById("taskList");

    streakEl.innerText = streak;

    window.addTask = function () {
        const subject = document.getElementById("subject").value;
        const hours = document.getElementById("hours").value;
        const deadline = document.getElementById("deadline").value;

        if (!subject || !hours || !deadline) {
            alert("Please fill all fields!");
            return;
        }

        const task = {
            subject,
            hours,
            deadline,
            completed: false
        };

        tasks.push(task);
        saveTasks();
        renderTasks();

        document.getElementById("subject").value = "";
        document.getElementById("hours").value = "";
        document.getElementById("deadline").value = "";
    };

    window.toggleTask = function (index) {
        tasks[index].completed = !tasks[index].completed;

        if (tasks[index].completed) {
            streak++;
            localStorage.setItem("streak", streak);
            streakEl.innerText = streak;
        }

        saveTasks();
        renderTasks();
    };

    window.deleteTask = function (index) {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
    };

    function renderTasks() {
        taskList.innerHTML = "";

        tasks.forEach((task, index) => {
            const div = document.createElement("div");
            div.className = "task";

            if (task.completed) div.classList.add("completed");

            div.innerHTML = `
                <strong>${task.subject}</strong> - ${task.hours} hrs <br>
                Deadline: ${task.deadline} <br>
                <input type="checkbox" ${task.completed ? "checked" : ""} onchange="toggleTask(${index})">
                <button onclick="deleteTask(${index})">Delete</button>
            `;

            taskList.appendChild(div);
        });

        updateProgress();
    }

    function updateProgress() {
        const completed = tasks.filter(task => task.completed).length;
        const total = tasks.length;
        const percent = total === 0 ? 0 : (completed / total) * 100;

        document.getElementById("progressFill").style.width = percent + "%";
        document.getElementById("progressText").innerText =
            percent.toFixed(0) + "% Completed";
    }

    function saveTasks() {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }

    /* ========== QUOTES ========== */

    const quotes = [
        "Stay consistent.",
        "Success is built daily.",
        "Focus beats talent.",
        "Small progress is still progress."
    ];

    window.generateQuote = function () {
        const random = Math.floor(Math.random() * quotes.length);
        document.getElementById("quote").innerText = quotes[random];
    };

    /* ========== TIMER ========== */

    let timer;
    let timeLeft = 60;

    window.startTimer = function () {
        if (timer) return;

        timer = setInterval(() => {
            if (timeLeft <= 0) {
                clearInterval(timer);
                timer = null;
                alert("Time's up! Take a break!");
            } else {
                timeLeft--;
                updateTimer();
            }
        }, 1000);
    };

    window.pauseTimer = function () {
        clearInterval(timer);
        timer = null;
    };

    window.resetTimer = function () {
        clearInterval(timer);
        timer = null;
        timeLeft = 60;
        updateTimer();
    };

    function updateTimer() {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;

        document.getElementById("time").innerText =
            `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
    }

    renderTasks();
});
document.addEventListener("DOMContentLoaded", function () {

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    let streak = parseInt(localStorage.getItem("streak")) || 0;

    const downloadBtn = document.getElementById("downloadBtn");

    downloadBtn.addEventListener("click", function () {

        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        let y = 20;

        // Title
        doc.setFontSize(18);
        doc.text("Smart Study Planner Report", 20, y);
        y += 10;

        // Date
        doc.setFontSize(12);
        const today = new Date().toLocaleDateString();
        doc.text("Generated on: " + today, 20, y);
        y += 15;

        // Summary
        const total = tasks.length;
        const completed = tasks.filter(t => t.completed).length;
        const pending = total - completed;

        doc.text("Total Tasks: " + total, 20, y);
        y += 8;
        doc.text("Completed Tasks: " + completed, 20, y);
        y += 8;
        doc.text("Pending Tasks: " + pending, 20, y);
        y += 8;
        doc.text("Study Streak: " + streak + " days", 20, y);
        y += 15;

        doc.setFontSize(14);
        doc.text("Task Details:", 20, y);
        y += 10;

        doc.setFontSize(11);

        tasks.forEach((task, index) => {

            const line =
                `${index + 1}. ${task.subject} | ${task.hours} hrs | Deadline: ${task.deadline} | ${task.completed ? "Completed" : "Pending"}`;

            doc.text(line, 20, y);
            y += 8;

            // Add new page if overflow
            if (y > 280) {
                doc.addPage();
                y = 20;
            }
        });

        doc.save("Smart_Study_Report.pdf");

    });

});
function showPopup(title, message, imageUrl) {

    document.getElementById("popupTitle").innerText = title;
    document.getElementById("popupMessage").innerText = message;
    document.getElementById("popupImage").src = imageUrl;

    document.getElementById("popupOverlay").classList.add("show");
}

function closePopup() {
    document.getElementById("popupOverlay").classList.remove("show");
}
if (timeLeft <= 0) {
    clearInterval(timer);
    timer = null;

    timerSound.play();

    showPopup(
        "⏰ Time's Up!",
        "Great job! Take a short break.",
        "https://cdn-icons-png.flaticon.com/512/1827/1827392.png"
    );
}
