const progressFill = document.getElementById('progress-fill');
const progressText = document.getElementById('progress-text');
const timeElement = document.getElementById('time');

const completedHabits = 3;
const totalHabits = 5;

function updateProgress() {
    const percentage = Math.round((completedHabits / totalHabits) * 100);
    progressFill.style.width = `${percentage}%`;
    progressText.textContent = `${percentage}% выполнено`;
}

function updateTime() {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    timeElement.textContent = `${hours}:${minutes}`;
}

updateProgress();
updateTime();
setInterval(updateTime, 60000);
