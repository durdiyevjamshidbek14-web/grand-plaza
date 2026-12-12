let BOT_TOKEN = "9297866232:AAENI5z94TpUNjgGuZZ-Cb2o_Sme_usDZJU";
let CHAT_ID = "8381678875";

function bronTanla(nomi){
    document.getElementById('bron').scrollIntoView({behavior: 'smooth'});
}

function bronYubor(){
let ism = document.getElementById('ism').value;
let tel = document.getElementById('tel').value;
let xona = document.getElementById('xona').value;
let sana = document.getElementById('sana').value;
}

if(ism == "" || tel == ""){
alert("Iltimos, ism va telefoningizni yozing!");    
} else {
 let matn  = "YANGI BRON - GRAND PLAZA!%0A Ism: + ism + %0A Tel: "    + tel + "%0A Xona: " + xona + "%0A Sana: " + sana;

fetch("https://api.telegram.org/bot" + BOT_TOKEN + "/sendMessage?chat_id=" + CHAT_ID + "&text=" + matn)
.then(() => alert("Rahmat! Bron Telegramga yuborildi!"));
}