//variable dan tipe data
let nama = "gorgom";
let usia = 1000;
const kota = "Bekasi";

console.log(nama, usia, kota);

//operator
console.log(5 + 3);
console.log(5 === "5");

//kondisi
document.getElementById("btn-cek").addEventListener("click", function(){

    let nilai = Number(document.getElementById("input-nilai").value);
    let hasil;

    if(nilai >=80){
        hasil = "nilai A";
    } else if(nilai >= 70){
        hasil = "nilai B";
    }else{
        hasil = "tidak lulus";
    }

    document.getElementById("hasil-kondisi").innerHTML = hasil;
});

//perulangan
document.getElementById("btn-loop").addEventListener("click", function(){
    let text = "";

    for(let i = 1; i<=5; i++){
        text += "angka" + i + "<br>";
    }

    document.getElementById("hasil-loop").innerHTML = text;
});

//fungsi & output
function sapa(nama){
    return "halo, " + nama + "!"
}

document.getElementById("btn-alert").addEventListener("click", function(){
    alert("ini adalah alert");
});

document.getElementById("btn-tulis").addEventListener("click", function(){
    document.getElementById("hasil-output").innerHTML = sapa ("gorgom");
});

//DOM & event
document.getElementById("btn-sapa").addEventListener("click", function(){
    let nama = document.getElementById("input-username").value;
    document.getElementById("hasil-dom").innerHTML = "Halo, " + nama + "!";
});

//locale storage
localStorage.setItem("pengguna", "gorgom");
console.log("localstorage: ", localStorage.getItem("pengguna"));