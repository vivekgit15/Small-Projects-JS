const setTimeBtn = document.querySelector(".set-time");
const popup = document.getElementById("pop-up");
const startBtn = document.querySelector(".start-timer");

let countdownInterval;

setTimeBtn.addEventListener("click", () => {
    popup.style.display = "flex";
});

const closeBtn = document.querySelector(".close-btn");

closeBtn.addEventListener("click", () => {
    popup.style.display = "none";
});


startBtn.addEventListener("click", () => {
    popup.style.display = "none";
    setTitle();
    startCountdown();

    setTimeBtn.style.display = "none";

    const endBtn = document.createElement("button");
    endBtn.innerText = "End";
    endBtn.className = "set-time";
    endBtn.addEventListener("click", stopCountdown);
    document.getElementById("container").appendChild(endBtn);
});

function setTitle() {
    const titles = document.getElementById("event-name").value;
    document.getElementById("title").innerText = titles;

    formatDate();
}

function formatDate() {
    const input = document.getElementById("event-time").value;
    const date = new Date(input);

    const day = date.getDate();
   
    
    const months = ["January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"];
    const monthName = months[date.getMonth()];
    const year = date.getFullYear();

    let hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    hours = hours ? hours : 12;

    const formatted = `${day} ${monthName} ${year} ${hours}:${minutes} ${ampm}`;
    document.getElementById("date-time").innerText = formatted;
}

function startCountdown() {
    const eventInput = document.getElementById("event-time").value;
    if (!eventInput) {
        alert("Please select a valid date and time.");
        return;
    }

    const countdownTime = new Date(eventInput).getTime();

    countdownInterval = setInterval(() => {
        const currentTime = new Date().getTime();
        const difference = countdownTime - currentTime;

        if (difference <= 0) {
            clearInterval(countdownInterval);
            updateTimerDisplay(0, 0, 0, 0);
            alert("Time's up!");
            return;
        }

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / (1000 * 60)) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        updateTimerDisplay(days, hours, minutes, seconds);
    }, 1000);
}


function updateTimerDisplay(days, hours, minutes, seconds) {
    document.querySelector(".day").innerText = days.toString().padStart(2, '0');
    document.querySelector(".hour").innerText = hours.toString().padStart(2, '0');
    document.querySelector(".minute").innerText = minutes.toString().padStart(2, '0');
    document.querySelector(".second").innerText = seconds.toString().padStart(2, '0');
}

function stopCountdown() {
    clearInterval(countdownInterval);
    updateTimerDisplay(0, 0, 0, 0);

    document.getElementById("title").innerText = "We Are Coming Soon ?";
    document.getElementById("date-time").innerText = "00 June 0000 00:00 AM";
    // document.getElementById("date-time").style.visibility = "visible";


    this.remove(); // Remove "End" button
    setTimeBtn.style.display = "block"; // Show "Set Time" button again
}
