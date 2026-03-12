const select = document.getElementById("lastikSec");
const psiInput = document.getElementById("psiInput");
const disInput = document.getElementById("disInput");
const button = document.getElementById("kaydetBtn");
const tireCards = document.querySelectorAll(".tire-card");

function kaydetBtn(){

    const index = select.value;
    const psi = psiInput.value;
    const dis = disInput.value;

    if (psi === "" || dis === "") {
        alert("Basınç ve diş derinliği boş olamaz");
        return;
    }

    const card = tireCards[index];

    card.querySelector(".value").innerHTML = `${psi} <span>PSI</span>`;
    card.querySelector(".teet").textContent = `Diş: ${dis} mm`;

    card.classList.remove("good", "warning", "critical");

    if (psi >= 30 && psi <= 35 && dis >= 3) {
        card.classList.add("good");
    } else if ((psi >= 28 && psi < 30) || (psi > 35 && psi <= 37) || (dis >= 2 && dis < 3)) {
        card.classList.add("warning");
    } else {
        card.classList.add("critical");
    }

    psiInput.value = "";
    disInput.value = "";
}