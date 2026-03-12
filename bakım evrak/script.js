function evrakEkle() {
    const tur = document.getElementById("evrakTuru").value;
    const tarih = document.getElementById("tarih").value;

    if (!tur || !tarih) {
        alert("Lütfen Boş Alan Bırakmayınız");
        return;
    }

    const bugun = new Date();
    const girilenTarih = new Date(tarih);
    const kalanGun = Math.floor((girilenTarih - bugun) / (1000 * 60 * 60 * 24));

    let durumClass = "gecerli";
    let durumText = "Geçerli";

    if (kalanGun < 30 && kalanGun > 0) {
        durumClass = "yaklasiyor";
        durumText = "Yaklaşıyor";
    }
    else if (kalanGun <= 0) {
        durumClass = "gecti";
        durumText = "Süresi Doldu";
    }
    const liste = document.getElementById("evrakListesi");
    const yeniSatir = document.createElement("tr");
    yeniSatir.innerHTML = `
    <td>${tur}</td>
    <td>${tarih}</td>
    <td class="${durumClass}">${durumText}</td>
    <td><button class="sil-btn" onclick="evrakSilme(this)">Sil</button></td>
    `;
    liste.appendChild(yeniSatir);

}
function evrakSilme(button) {
    if (confirm("Bu Evrağı Silmek İstediğinizden Eminmisiniz?")) {
        const satir = button.closest("tr");
        satir.remove();
    }
}