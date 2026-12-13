var mufajok = []
var filmek = []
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
                var f = new FilmO(data.id, data.name, data.rating.average, data.image.medium, data.premiered, data.genres, data.type, data.language, data.averageRuntime, data.summary)
                filmek.push(f)
                document.querySelector(".filmek").innerHTML += `
            <div class="card my-3 d-flex flex-column" style="width: 16rem; height: 560px;">
                <p><img src="${data.image.medium}" class="card-img-top" alt="${data.name}" title="${data.name}"></img> <span class="csillag"> ${data.rating.average} <i class="bi bi-star-fill"></i><span></p>
                <div class="card-body pt-0 d-flex flex-column">  
                    <div>
                        <h3 class="filmCim">${data.name}</h3>
                        <h2 class="card-title">Megjelenés dátuma: ${data.premiered}</h2>
                    </div>
                    <div class="d-flex justify-content-between mt-auto">
                            <button type="button" class="moreInfo" onclick="megnyitas(${data.id})">Több infó</button>
                            <form>
                                <div class="mb-3 form-check">
                                    <input type="checkbox" class="form-check-input mt-1 pipa" id="exampleCheck${data.id}" ${megnezendo.includes(data.id) ? "checked" : ""}>
                                </div>
                            </form>
                    </div>
                </div>
            </div>`
            }
            mufajokKiIr()
        }
        kereses()
    } catch (error) {
        alert(error)
    }
}
function kereses() {
    var megfelel = []
    var szoveg = document.querySelector(".filmKereso").value.toLowerCase().trim()
    var mufaj = document.querySelector(".mufajok").value
    if (document.querySelector(".mufajok").selectedIndex == 0) {
        mufaj = ""
    }
    var minCsillag = document.querySelector(".minCsillag").value
    var maxCsillag = document.querySelector(".maxCsillag").value
    var minEv = document.querySelector(".minEvszam").value
    var maxEv = document.querySelector(".maxEvszam").value
    if (minCsillag == "") {
        minCsillag = 0
    }
    if (maxCsillag == "") {
        maxCsillag = 10
    }
    if (minEv == "") {
        minEv = 0
    }
    if (maxEv == "") {
        maxEv = 2026
    }
    for (let i = 0; i < filmek.length; i++) {
        if (filmek[i].getCim().toLowerCase().includes(szoveg) && filmek[i].getMufaj().includes(mufaj) && filmek[i].getErtekeles() >= minCsillag && filmek[i].getErtekeles() <= maxCsillag && parseInt(filmek[i].getPremier()) >= minEv && parseInt(filmek[i].getPremier()) <= maxEv) {
            megfelel.push(filmek[i])
        }
    }
    kiIrKeresett(megfelel)
}
function kiIrKeresett(lista) {
    if (lista < 1) {
        document.querySelector(".filmek").innerHTML = `<p class="fs-2"><strong>Nincs</strong> a szűrésnek megfelelő adat!</p>`
    } else {
        document.querySelector(".filmek").innerHTML = ""
        for (let i = 0; i < lista.length; i++) {
            document.querySelector(".filmek").innerHTML += `
            <div class="card my-3" style="width: 16rem;">
                <p><img src="${lista[i].getKep()}" class="card-img-top" alt="${lista[i].getCim()}" title="${lista[i].getCim()}"></img> <span class="csillag"> ${lista[i].getErtekeles()} <i class="bi bi-star-fill"></i><span></p>
                <div class="card-body pt-0">  
                    <div>
                        <h3 class="filmCim">${lista[i].getCim()}</h3>
                        <h2 class="card-title">Megjelenés dátuma: ${lista[i].getPremier()}</h2>
                    </div>
                    <div class="d-flex justify-content-between">
                            <button type="button" class="moreInfo" onclick="megnyitas(${lista[i].getId()})">Több infó</button>
                            <form>
                                <div class="mb-3 form-check">
                                    <input type="checkbox" class="form-check-input mt-1 pipa" id="exampleCheck${lista[i].getId()}" ${megnezendo.includes(lista[i].getId()) ? "checked" : ""}>
                                </div>
                            </form>
                    </div>
                </div>
            </div>`
        }
    }
}

function mufajokKiIr() {
    document.querySelector(".mufajok").innerHTML = `<option selected> <span class="fw-bold"></span>Válaszd ki a műfajt</option>`
    for (let i = 0; i < mufajok.length; i++) {
        document.querySelector(".mufajok").innerHTML += `<option value="${mufajok[i]}">${mufajok[i]}</option>`
    }
}

document.querySelector(".filmKereso").addEventListener('input', () => {
    kereses()
})
document.querySelector(".mufajok").addEventListener('input', () => {
    kereses()
})
document.querySelector(".minCsillag").addEventListener('input', () => {
    kereses()
})
document.querySelector(".maxCsillag").addEventListener('input', () => {
    kereses()
})
document.querySelector(".minEvszam").addEventListener('input', () => {
    kereses()
})
document.querySelector(".maxEvszam").addEventListener('input', () => {
    kereses()
})
kiirfilm()

document.querySelector(".form-check-input").addEventListener('click', () => {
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