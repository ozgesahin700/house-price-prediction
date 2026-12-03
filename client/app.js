
// FastAPI sunucumuzun adresi
const url = "http://127.0.0.1:8899";


// 1. Sayfa açıldığında çalışır
function onPageLoad() {

    console.log("Sayfa yüklendi.");

    loadLocations();

}


// 2. Backend üzerinden lokasyonları getirir
function loadLocations() {

    const locationSelect = document.getElementById("uiLocations");

    console.log("Lokasyonlar getiriliyor...");

    fetch(url + "/get_location_names")

        .then(function (response) {

            if (!response.ok) {
                throw new Error("API bağlantı hatası: " + response.status);
            }

            return response.json();

        })

        .then(function (data) {

            console.log("Gelen lokasyonlar:", data.locations);

            // Önce eski lokasyonları temizle
            locationSelect.innerHTML =
                '<option value="" disabled selected>Konum seçiniz</option>';

            // Gelen lokasyonları select içine ekle
            data.locations.forEach(function (location) {

                const option = document.createElement("option");

                option.value = location;
                option.textContent = location;

                locationSelect.appendChild(option);

            });

            console.log("Lokasyonlar başarıyla yüklendi.");

        })

        .catch(function (error) {

            console.error("Lokasyon yükleme hatası:", error);

            document.getElementById("errorMessage").textContent =
                "Lokasyonlar yüklenemedi. Backend sunucusunu kontrol edin.";

        });

}



// 3. Seçilen banyo sayısını getirir
function getBathValue() {

    const uiBathrooms = document.getElementsByName("uiBathrooms");

    for (let i = 0; i < uiBathrooms.length; i++) {

        if (uiBathrooms[i].checked) {

            return parseInt(uiBathrooms[i].value);

        }

    }

    return -1;

}



// 4. Seçilen oda sayısını getirir
function getBHKValue() {

    const uiBHK = document.getElementsByName("uiBHK");

    for (let i = 0; i < uiBHK.length; i++) {

        if (uiBHK[i].checked) {

            return parseInt(uiBHK[i].value);

        }

    }

    return -1;

}



// 5. Tahmini fiyatı hesaplar
function onClickedEstimatePrice() {

    console.log("Tahmin butonuna tıklandı.");

    const sqft = document.getElementById("uiSqft").value;

    const bhk = getBHKValue();

    const bath = getBathValue();

    const location = document.getElementById("uiLocations").value;

    const result = document.getElementById("uiEstimatedPrice");

    const errorMessage = document.getElementById("errorMessage");


    // Önceki hata mesajlarını temizle
    errorMessage.textContent = "";


    // Alan kontrolü
    if (sqft === "" || Number(sqft) <= 0) {

        errorMessage.textContent = "Lütfen geçerli bir alan giriniz.";

        return;

    }


    // Oda sayısı kontrolü
    if (bhk === -1) {

        errorMessage.textContent = "Lütfen oda sayısını seçiniz.";

        return;

    }


    // Banyo sayısı kontrolü
    if (bath === -1) {

        errorMessage.textContent = "Lütfen banyo sayısını seçiniz.";

        return;

    }


    // Lokasyon kontrolü
    if (location === "") {

        errorMessage.textContent = "Lütfen bir konum seçiniz.";

        return;

    }


    // Hesaplama sırasında gösterilecek yazı
    result.querySelector("h2").textContent = "Hesaplanıyor...";


    // Backend'e gönderilecek parametreler
    const parameters = new URLSearchParams({

        location: location,

        sqft: sqft,

        bhk: bhk,

        bath: bath

    });


    // FastAPI'ye istek gönder
    fetch(url + "/predict_home_price?" + parameters.toString())

        .then(function (response) {

            if (!response.ok) {

                throw new Error("Fiyat tahmini alınamadı.");

            }

            return response.json();

        })

        .then(function (data) {

            // Tahmin sonucunu al
            const price = data.estimated_price;

            // Sonucu ekranda göster
            result.querySelector("h2").textContent =
                price.toFixed(2) + " Lakh";

            console.log("Tahmini fiyat:", price);

        })

        .catch(function (error) {

            console.error("Tahmin hatası:", error);

            result.querySelector("h2").textContent =
                "Tahmin yapılamadı.";

            errorMessage.textContent =
                "Bir hata oluştu. Backend sunucusunu kontrol edin.";

        });

}



// 6. HTML sayfası yüklendiğinde onPageLoad çalışır
window.addEventListener("DOMContentLoaded", onPageLoad);
