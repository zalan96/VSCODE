import './style.css'
import javascriptLogo from './assets/javascript.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import { setupCounter } from './counter.js'

import './style.css'
import { LoginAttempt } from './LoginAttempt.js';

const attempts = [
    new LoginAttempt("admin", new Date("2024-01-01 10:00"), true),
    new LoginAttempt("user1", new Date("2025-02-03 10:15"), false),
    new LoginAttempt("guest", new Date("2025-11-10 15:10"), false),
    new LoginAttempt("admin", new Date("2026-02-04 18:15"), true),
    new LoginAttempt("hacker", new Date("2026-04-12 08:20"), false)
];

// 2. Megjelenítő függvény
function displayLoginAttempts() {
    const container = document.getElementById('log-container');
    container.innerHTML = ''; // Kiürítjük a konténert

    attempts.forEach(attempt => {
        const entryDiv = document.createElement('div');
        entryDiv.className = `log-entry ${attempt.success ? 'success' : 'failed'}`;
        entryDiv.textContent = attempt.toString();
        container.appendChild(entryDiv);
    });

    // Automatikusan az aljára görgetünk az új bejegyzésnél
    container.scrollTop = container.scrollHeight;
}

// 3. Eseménykezelés (Űrlap beküldése)
document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault(); // Megakadályozzuk az oldal újratöltését

    const userIn = document.getElementById('username').value;
    const passIn = document.getElementById('password').value;

    // "Hardkódolt" ellenőrzés (Prototípus szint)
    const isSuccess = (userIn === "admin" && passIn === "admin123");

    try {
        // Új példány létrehozása (itt fut le a validáció is!)
        const newAttempt = new LoginAttempt(userIn, new Date(), isSuccess);
        
        // Hozzáadás a listához és frissítés
        attempts.push(newAttempt);
        displayLoginAttempts();

        // Mezők ürítése
        e.target.reset();
        
    } catch (error) {
        alert("Hiba: " + error.message);
    }
});

// 4. Kezdő hívás az oldal betöltésekor
displayLoginAttempts();

