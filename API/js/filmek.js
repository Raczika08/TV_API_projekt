var mufajok=[]
async function kiirfilm() {
    var db = 0
    var i = 0
    try {
        while (db <= 119) {
        i++
        var response = await fetch("https://api.tvmaze.com/shows/" + i)
        var data = await response.json()
        if (data.name != "Not Found") {
            db++
            var mufaj = data.genres; 
            for (let j = 0; j < mufaj.length; j++) {
                if (!mufajok.includes(mufaj[j])) {
                    mufajok.push(mufaj[j])
                }
            }
            document.querySelector(".filmek").innerHTML +=   `
            <div class="card my-3" style="width: 16rem;">
                <p><img src="${data.image.medium}" class="card-img-top" alt="${data.name}" title="${data.name}"></img> <span class="csillag"> ${data.rating.average} <i class="bi bi-star-fill"></i><span></p>
                <div class="card-body pt-0">  
                    <div>
                        <h3 class="filmCim">${data.name}</h3>
                        <h2 class="card-title">Megjelenés dátuma: ${data.premiered}</h2>
                    </div>
                    <div class="d-flex justify-content-between">
                            <button type="button" class="moreInfo" onclick="megnyitas(${data.id})">Több infó</button>
                            <form>
                                <div class="mb-3 form-check">
                                    <input type="checkbox" class="form-check-input mt-1 pipa" id="exampleCheck1">
                                </div>
                            </form>
                    </div>
                </div>
            </div>`
        }
        mufajokKiIr()
    }
    } catch (error) {
        alert(error)
    }
    
}

function mufajokKiIr(){
    document.querySelector(".mufajok").innerHTML=`<option selected> <span class="fw-bold"></span>Válaszd ki a műfajt</option>`
    for (let i = 0; i < mufajok.length; i++) {
        document.querySelector(".mufajok").innerHTML+=`<option value="${mufajok[i]}">${mufajok[i]}</option>`
    }
}

kiirfilm()

document.querySelector(".form-check-input").addEventListener('click', ()=> {
    var profil = document.querySelector(".profil").innerHTML
    if (checkbox.checked && profil == "Bejelentkezés") {
        myModal.show()
    } else {
        console.log("Nincs bejelölve");
    }
});

function megnyitas(i) {
    window.location.href = "film.html?id=" + i;
};