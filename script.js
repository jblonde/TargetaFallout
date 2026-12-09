const progress = document.getElementById("boot-progress");
const percent = document.getElementById("boot-percent");
const bootLog = document.getElementById("boot-log");

const bootMessages = [

    "VAULT-TEC INDUSTRIES",
    "",
    "BOOTING SYSTEM...",
    "CHECKING REACTOR STATUS...",
    "VERIFYING OXYGEN SUPPLY...",
    "ESTABLISHING RADIO NETWORK...",
    "LOADING COMMUNICATION DATABASE...",
    "SCANNING FOR EXTERNAL THREATS...",
    "SECURITY SYSTEM ONLINE...",
    "",
    "WELCOME CITIZEN"

];

let messageIndex = 0;

function typeNextLine() {

    if (messageIndex < bootMessages.length) {

        bootLog.innerHTML += bootMessages[messageIndex] + "\n";

        messageIndex++;

        setTimeout(typeNextLine, 350);

    }
}

typeNextLine();

let current = 0;

const boot = setInterval(() => {

    current++;

    progress.style.width = current + "%";
    percent.textContent = current + "%";

    if (current >= 100) {

        clearInterval(boot);

        setTimeout(() => {

            document.getElementById("boot-screen").style.display = "none";

            const terminal = document.getElementById("main-content");

terminal.style.display = "block";

terminal.style.opacity = "0";

setTimeout(() => {

    terminal.style.transition = "2s";

    terminal.style.opacity = "1";

}, 100);

        }, 1000);

    }

}, 70);

const form = document.querySelector("form");
const door = document.querySelector(".vault-door");
const status = document.getElementById("vault-status");

form.addEventListener("submit", function(e){

    e.preventDefault();

    status.innerHTML = "AUTHENTICATING...";

    setTimeout(() => {

        status.innerHTML = "ACCESS GRANTED";

        door.classList.add("open");

    }, 1500);

});

function typeWriter(element, text, speed = 50) {

    element.innerHTML = "";

    let i = 0;

    const timer = setInterval(() => {

        element.innerHTML += text.charAt(i);

        i++;

        if(i >= text.length){

            clearInterval(timer);

        }

    }, speed);

}
const alerts = [

    "WATER PURIFICATION ACTIVE",
    "NO EXTERNAL THREATS DETECTED",
    "REACTOR OPERATING NORMALLY",
    "RADIO NETWORK ONLINE",
    "VAULT DOOR SECURED"

];

let alertIndex = 0;

setInterval(() => {

    document.getElementById('vault-alert').textContent =
        alerts[alertIndex];

    alertIndex++;

    if(alertIndex >= alerts.length){

        alertIndex = 0;

    }

}, 3000);

const reactorBar = document.getElementById("reactor-bar");
const oxygenBar = document.getElementById("oxygen-bar");
const waterBar = document.getElementById("water-bar");
const securityBar = document.getElementById("security-bar");

const reactorValue = document.getElementById("reactor-value");
const oxygenValue = document.getElementById("oxygen-value");
const waterValue = document.getElementById("water-value");
const securityValue = document.getElementById("security-value");

function randomizeVaultStats() {

    const reactor = Math.floor(75 + Math.random() * 20);
    const oxygen = Math.floor(70 + Math.random() * 25);
    const water = Math.floor(55 + Math.random() * 35);
    const security = Math.floor(85 + Math.random() * 15);

    reactorBar.style.width = reactor + "%";
    oxygenBar.style.width = oxygen + "%";
    waterBar.style.width = water + "%";
    securityBar.style.width = security + "%";

    reactorValue.textContent = reactor + "%";
    oxygenValue.textContent = oxygen + "%";
    waterValue.textContent = water + "%";
    securityValue.textContent = security + "%";
}

randomizeVaultStats();

setInterval(randomizeVaultStats, 3000);