const notInput = document.querySelector("#notInput");
const kaydetBtn = document.querySelector("#kaydetBtn");
const silBtn = document.querySelector("#silBtn");
const mesajDiv = document.querySelector("#mesaj");
const notlarListesi = document.querySelector("#notlarListesi");

//laod: yüklendiği zaman fonksiyon çalışsın demek
window.addEventListener("load",()=>{
    notlariGoster();
});

// yardımcı fonksiyonlar
function notlariAl(){
    const notlarJSON = localStorage.getItem("notlar-listesi");
    if(notlarJSON){
        return JSON.parse(notlarJSON);
    }
    else{
        return []
    }
}
// Test İçin
// console.log(notlariAl());

// todo local Storageye notları kaydet
function notlariKaydet(notlar){
    localStorage.setItem("notlar-listesi",JSON.stringify(notlar));
    // console.log("Notlar kaydedildi",notlar);
}
// Test İçin
// notlariKaydet([20,30,40]);

// todo Mesaj fonksiyonu
function mesajGoster(metin , tip){
        mesajDiv.textContent = metin;
        mesajDiv.className = `mesaj ${tip}`;

    setTimeout(()=>{
        mesajDiv.textContent = "";
        mesajDiv.className = "mesaj";
    },3000);   
}
// Test için
// mesajGoster("deneme","basarili");

// ! Ana fonksiyonlar
// notları ekranda gösteren yapıyı kullanın
function notlariGoster(){
    const notlar = notlariAl();

    notlarListesi.innerHTML = "";

    if(notlar.length == 0){
        notlarListesi.innerHTML = `<div class = "bos-mesaj">Henüz not eklemediniz. Yukarıdan ilk notunuzu ekleyiniz</div>`;
        return;
    }

    notlar.forEach((not)=>{
        const notKarti = document.createElement("div");
        notKarti.className = "not-karti";
        notKarti.innerHTML = `
        <div class="not-icerik">${not.metin}</div>
        <div class="not-bilgi">
            <span class="not-tarih">${not.tarih}</span>
            <button class="not-sil-btn" onclick="notSil(${not.id})">Sil</button>
        </div>
        `;

        notlarListesi.append(notKarti);
    });
}

kaydetBtn.addEventListener("click",()=>{
    const notMetni = notInput.value.trim();

    if(notMetni != ""){
        notlar = notlariAl();


        const yeniNot= {
            id: Date.now(),
            metin : notMetni,
            tarih : new Date().toLocaleString("tr-TR"),
        };

        notlar.push(yeniNot);
        notlariKaydet(notlar);

        notInput.value = "";

        notlariGoster();
        mesajGoster("Not Başarıyla Eklendi!","basarili");
    }else{
        mesajGoster("bir not ekleyiniz","uyari");
    }
});

function notSil(id){
    const notlar = notlariAl();
    const yeniNotlar = notlar.filter((not)=>{
        return not.id !== id;  // seçtiğimi getirme diğerlerini getir(idsi eşleşmeyenleri getir)

    })
    notlariKaydet(yeniNotlar);
    notlariGoster();
    mesajGoster("Not silindi","uyari");
}

silBtn.addEventListener("click",()=>{
    let onay = confirm("Tüm notları silmek istediğine emin misin?");
    if(onay){
        localStorage.removeItem("notlar-listesi");

        notlariGoster();
        mesajGoster("Tüm notlar silindi","basarili");
    }
})


