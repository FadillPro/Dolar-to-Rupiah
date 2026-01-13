document.getElementById("convert-btn").addEventListener("click", function(){
    const jumlahUsd = document.getElementById("usd-input").value;
    const kurs = 16884;
    const resultText = document.getElementById("result-text");

    //Ini adalah logika jika pengguna memasukkan angka 0 pada inputan

    if (jumlahUsd === "" || jumlahUsd <= 0) {
        resultText.innerText = "Masukkan yang bener, ga boleh 0 atau -1 dst";
        resultText.style.color = "red";
    } else {
        const idrResult = jumlahUsd * kurs;
        let label = "";

    //Untuk mengecek 0 nya itu ada berapa, yang nantinya akan diberikan label pada dibelakang hasilnya
    if (idrResult >= 1000000000) {
        label = " (Miliar)";
    } else if (idrResult >= 1000000) {
        label = " (Juta)";
    } else if (idrResult >= 100000) {
        label = " (Ratusan Ribu)";
    } else if (idrResult >= 1000) {
        label = " (Ribuan)";
    }

        const formatRp = new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: "IDR",
            minimumFractionDigits: 0
        });

        resultText.innerText = jumlahUsd + " USD = " + formatRp.format(idrResult) + label;
        resultText.style.color = "#333";
        resultText.style.fontWeight = "bold";
    }
})