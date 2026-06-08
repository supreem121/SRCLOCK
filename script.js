// =====================
// LIVE CLOCK
// =====================
function updateLiveClock() {
    const now = new Date();

    // Time
    const h = String(now.getHours()).padStart(2, "0");
    const m = String(now.getMinutes()).padStart(2, "0");
    const s = String(now.getSeconds()).padStart(2, "0");
    document.getElementById("live-clock").textContent = h + ":" + m + ":" + s;

    // Date
    const days   = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
    const months = ["January","February","March","April","May","June",
                    "July","August","September","October","November","December"];
    const dayName   = days[now.getDay()];
    const monthName = months[now.getMonth()];
    const date      = now.getDate();
    const year      = now.getFullYear();
    document.getElementById("live-date").textContent =
        dayName + ", " + monthName + " " + date + ", " + year;
}
updateLiveClock();
setInterval(updateLiveClock, 1000);


// =====================
// TAB SWITCHING
// =====================
const btnStopwatch = document.getElementById("stopwatch");
const btnTimer     = document.getElementById("timer");
const swSection    = document.querySelector(".stopwatch");
const tmSection    = document.querySelector(".timer");

btnStopwatch.addEventListener("click", function () {
    swSection.style.display = "block";
    tmSection.style.display = "none";
    btnStopwatch.classList.add("active");
    btnTimer.classList.remove("active");
});

btnTimer.addEventListener("click", function () {
    tmSection.style.display = "block";
    swSection.style.display = "none";
    btnTimer.classList.add("active");
    btnStopwatch.classList.remove("active");
});


// =====================
// FORMAT TIME
// =====================
function formatTime(seconds, ms = 0) {
    const hrs  = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    const mil  = Math.floor(ms / 10);

    return String(hrs).padStart(2, "0")  + ":" +
           String(mins).padStart(2, "0") + ":" +
           String(secs).padStart(2, "0") + "." +
           String(mil).padStart(2, "0");
}


// =====================
// STOPWATCH
// =====================
let swInterval = null;
let swTime     = 0;
let swMs       = 0;
let lapCount   = 0;

const swDisplay = document.getElementById("sw-display");

document.getElementById("sw-start").addEventListener("click", function () {
    clearInterval(swInterval);
    swDisplay.classList.add("running");
    swInterval = setInterval(function () {
        swMs += 10;
        if (swMs >= 1000) { swMs = 0; swTime++; }
        swDisplay.textContent = formatTime(swTime, swMs);
    }, 10);
});

document.getElementById("sw-stop").addEventListener("click", function () {
    clearInterval(swInterval);
    swDisplay.classList.remove("running");
});

document.getElementById("sw-reset").addEventListener("click", function () {
    clearInterval(swInterval);
    swTime = 0;
    swMs   = 0;
    lapCount = 0;
    swDisplay.classList.remove("running");
    swDisplay.textContent = formatTime(0, 0);
    document.getElementById("lap-list").innerHTML = "";
});

document.getElementById("sw-lap").addEventListener("click", function () {
    if (swTime === 0 && swMs === 0) return;
    lapCount++;
    const item = document.createElement("div");
    item.className = "lap-item";
    item.innerHTML =
        `<span class="lap-num">LAP ${String(lapCount).padStart(2, "0")}</span>` +
        `<span class="lap-time">${formatTime(swTime, swMs)}</span>`;
    document.getElementById("lap-list").prepend(item);
});


// =====================
// TIMER
// =====================
let tmInterval = null;
let tmTime     = 0;
let tmMs       = 0;

const tmDisplay = document.getElementById("tm-display");

document.getElementById("tm-start").addEventListener("click", function () {
    clearInterval(tmInterval);
    const val = parseInt(document.getElementById("number").value);
    if (!val || val <= 0) {
        document.getElementById("number").focus();
        return;
    }
    tmTime = val;
    tmMs   = 0;
    tmDisplay.classList.remove("urgent");
    tmDisplay.classList.add("running");

    tmInterval = setInterval(function () {
        tmMs -= 10;
        if (tmMs < 0) { tmMs = 990; tmTime--; }

        if (tmTime < 0) {
            tmTime = 0; tmMs = 0;
            tmDisplay.textContent = formatTime(0, 0);
            tmDisplay.classList.remove("running", "urgent");
            clearInterval(tmInterval);
            alert("⏰ Time's up!");
            return;
        }

        // urgent warning under 10 seconds
        if (tmTime < 10 && tmMs <= 990) {
            tmDisplay.classList.remove("running");
            tmDisplay.classList.add("urgent");
        }

        tmDisplay.textContent = formatTime(tmTime, tmMs);
    }, 10);
});

document.getElementById("tm-stop").addEventListener("click", function () {
    clearInterval(tmInterval);
    tmDisplay.classList.remove("running", "urgent");
});

document.getElementById("tm-reset").addEventListener("click", function () {
    clearInterval(tmInterval);
    tmTime = 0;
    tmMs   = 0;
    tmDisplay.classList.remove("running", "urgent");
    tmDisplay.textContent = formatTime(0, 0);
});