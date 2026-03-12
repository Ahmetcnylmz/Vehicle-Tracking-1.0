function arizaEkle() {
    const arizaIsmi = document.getElementById("arizaIsmi");
    const arizaTarihi = document.getElementById("arizaTarihi");
    const liste = document.querySelector(".list");

    const ariza = arizaIsmi.value.trim();
    const tarih = arizaTarihi.value;

    if (ariza === "" || tarih === "") {
        alert("Arıza ve tarih boş olamaz");
        return;
    }

    const yeniDiv = document.createElement("div");
    yeniDiv.classList.add("ariza-item");

    yeniDiv.innerHTML = `
    <p><strong>Arıza : </strong>${ariza}</p>
    <p><strong>Tarih : </strong>${tarih}</p>
    <button onclick="arizaSil(this)">Sil</button>`;

    liste.appendChild(yeniDiv);

    arizaIsmi.value = "";
    arizaTarihi.value = "";
}
function arizaSil(button) {
    if (confirm("Arızayı Silmek İstediğinize Eminmisiniz?")) {
        button.parentElement.remove()
    }
}