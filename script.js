function hesapla() {
    const yilIci = parseFloat(document.getElementById("yilIci").value);
    const final = parseFloat(document.getElementById("final").value);
    const butunleme = parseFloat(document.getElementById("butunleme").value);
    const devamsiz = document.getElementById("devamsiz").checked;
    const sinavaGirdi = document.getElementById("sinavaGirdi").value;

    const sonucCard = document.getElementById("sonucCard");
    sonucCard.classList.remove("hidden");

    // Devamsız → F1
    if (devamsiz) {
        goster("—", "F1", "Kaldı", "Devamsız olduğunuz için F1.");
        return;
    }

    // Sınav yok → F2
    if (sinavaGirdi === "hayir") {
        goster("—", "F2", "Kaldı", "Sınava girmediğiniz için F2.");
        return;
    }

    // Zorunlu alan kontrolü
    if (isNaN(yilIci)) return uyari("Yıl içi gerekli!");
    if (isNaN(final) && isNaN(butunleme)) return uyari("Final veya bütünleme gereklidir!");

    // Hangi sınav kullanılacak?
    const sinav = !isNaN(butunleme) ? butunleme : final;

    // Aralık kontrolü
    if (yilIci < 0 || yilIci > 100) return uyari("Yıl içi 0–100 olmalı!");
    if (sinav < 0 || sinav > 100) return uyari("Sınav notu 0–100 olmalı!");

    // Başarı notu
    const basari = (yilIci * 0.4) + (sinav * 0.6);

    // Geçme koşulları
    if (sinav < 50) return goster(basari.toFixed(2), "F3", "Kaldı", "Sınav notu < 50 olduğu için F3.");
    if (basari < 60) return goster(basari.toFixed(2), "F3", "Kaldı", "Başarı notu < 60 olduğu için F3.");

    // Harf notu
    let harf = "";
    if (basari >= 90) harf = "A1";
    else if (basari >= 80) harf = "A2";
    else if (basari >= 70) harf = "B1";
    else if (basari >= 65) harf = "B2";
    else harf = "C";

    goster(basari.toFixed(2), harf, "Geçti", "Geçme koşullarını sağladınız.");
}

function uyari(mesaj) {
    alert(mesaj);
}

function goster(bn, harf, durum, aciklama) {
    document.getElementById("basariNotu").textContent = bn;
    document.getElementById("harfNotu").textContent = harf;
    document.getElementById("durum").textContent = durum;
    document.getElementById("aciklama").textContent = aciklama;
}

function sifirla() {
    document.getElementById("yilIci").value = "";
    document.getElementById("final").value = "";
    document.getElementById("butunleme").value = "";
    document.getElementById("devamsiz").checked = false;
    document.getElementById("sinavaGirdi").value = "evet";

    document.getElementById("sonucCard").classList.add("hidden");
}
