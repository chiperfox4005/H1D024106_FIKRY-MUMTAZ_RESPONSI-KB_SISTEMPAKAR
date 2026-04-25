function diagnosa(){
    let gejala = [];
    document.querySelectorAll("input:checked").forEach(el => {
        gejala.push(el.value);
    });

    let hasil = "";

    // RULE 1
    if(gejala.includes("kuning") && gejala.includes("kering")){
        hasil = "Tanaman kekurangan air 💧<br><small>Siram tanaman secara rutin.</small>";
    }

    // RULE 2
    else if(gejala.includes("layu") && gejala.includes("lemah")){
        hasil = "Akar tanaman bermasalah 🌱<br><small>Cek kondisi tanah dan akar.</small>";
    }

    // RULE 3
    else if(gejala.includes("bercak")){
        hasil = "Terkena penyakit jamur 🍄<br><small>Gunakan fungisida.</small>";
    }

    // DEFAULT
    else {
        hasil = "Kondisi belum jelas 🤔<br><small>Perlu pengecekan lebih lanjut.</small>";
    }

    document.getElementById("hasil").style.display = "block";
    document.getElementById("output").innerHTML = hasil;
}