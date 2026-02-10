const clockResult = document.querySelector("#clock");
    
setInterval(function() {
    let date = new Date();
    clockResult.innerHTML = date.toLocaleTimeString();
}, 1000);


