const clockResult = document.querySelector("#clock");

function updateClock() {
    const date = new Date();
    clockResult.textContent = date.toLocaleTimeString();
}

updateClock();
setInterval(updateClock, 1000);